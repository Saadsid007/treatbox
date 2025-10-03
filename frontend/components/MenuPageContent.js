'use client';

import { useState, useEffect, useCallback, useRef } from "react";
import { useDebounce } from "use-debounce";
import ProductCard from "@/components/ProductCard";
import FilterBar from "@/components/FilterBar";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/firebase.config";
import InfiniteScroll from "react-infinite-scroll-component";
import Image from "next/image";
import MenuSkeleton from "@/components/MenuSkeleton";
import { useRouter, useSearchParams } from "next/navigation";

export default function MenuPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [foods, setFoods] = useState([]); // All fetched food items
  const [page, setPage] = useState(1); // Current page for pagination
  const [hasMore, setHasMore] = useState(true); // Infinite scroll flag
  const [loading, setLoading] = useState(true); // Loading state, true on initial load
  const [error, setError] = useState(null); // Error state

  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [foodType, setFoodType] = useState(searchParams.get("foodType") || "");

  const [showAddModal, setShowAddModal] = useState(false); // Add Product Modal
  const [categories, setCategories] = useState([]);
  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);
  const searchGenerationRef = useRef(0);

  const [addForm, setAddForm] = useState({
    name: "",
    price: "",
    category: "",
    foodType: "veg",
    image: "",
    description: "",
  });

  const ITEMS_PER_LOAD = 12; // Backend limit
  const { isAdmin } = useAuth();

  // Effect to update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearchQuery) params.set("search", debouncedSearchQuery);
    if (selectedCategory) params.set("category", selectedCategory);
    if (foodType) params.set("foodType", foodType);

    const pathname = "/menu";
    router.push(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }, [debouncedSearchQuery, selectedCategory, foodType, router]);

  const fetchFoods = useCallback(async (pageNum, isNewSearch = false, requestGeneration) => {
    setLoading(true);
    if (isNewSearch) {
      setError(null);
    }

    try {
      const params = new URLSearchParams({
        page: String(pageNum),
        limit: String(ITEMS_PER_LOAD),
      });
      if (debouncedSearchQuery) params.append("search", debouncedSearchQuery);
      if (selectedCategory) params.append("category", selectedCategory);
      if (foodType) params.append("foodType", foodType);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/foods?${params.toString()}`
      );
      if (!res.ok) throw new Error("Failed to fetch food items");

      const data = await res.json();

      if (requestGeneration !== searchGenerationRef.current) {
        return;
      }

      if (isNewSearch) {
        setFoods(data.foodItems);
      } else {
        setFoods(prev => {
          const combined = [...prev, ...data.foodItems];
          const uniqueItems = [];
          const seenIds = new Set();

          for (const item of combined) {
            const key = item._id;
            if (key) {
              if (!seenIds.has(key)) {
                seenIds.add(key);
                uniqueItems.push(item);
              }
            } else {
              uniqueItems.push(item);
            }
          }
          return uniqueItems;
        });
      }

      setPage(pageNum);
      setHasMore(pageNum < data.totalPages);
    } catch (err) {
      setError(err.message);
    } finally {
      if (requestGeneration === searchGenerationRef.current) {
        setLoading(false);
      }
    }
  }, [debouncedSearchQuery, selectedCategory, foodType]);

  useEffect(() => {
    searchGenerationRef.current += 1;
    const currentGeneration = searchGenerationRef.current;

    setFoods([]);
    setPage(1);
    fetchFoods(1, true, currentGeneration);
  }, [debouncedSearchQuery, selectedCategory, foodType, fetchFoods]);

  const fetchMoreData = () => {
    if (loading || !hasMore) return;
    fetchFoods(page + 1, false, searchGenerationRef.current);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAddForm((f) => ({ ...f, image: reader.result }));
        }
      };
      reader.readAsDataURL(file);
    } else {
      setAddForm((f) => ({ ...f, image: "" }));
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/foods/categories`);
      if (!res.ok) throw new Error("Failed to fetch categories");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddFood = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return alert("Please login to add items.");

    try {
      const token = await auth.currentUser.getIdToken();
      const foodTypeObj =
        addForm.foodType === "veg"
          ? { isVeg: true, isNonVeg: false }
          : { isVeg: false, isNonVeg: true };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/foods`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...addForm,
          price: Number(addForm.price),
          foodType: foodTypeObj,
        }),
      });

      if (!res.ok) {
        const errorBody = await res.json().catch(() => ({ message: `Request failed: ${res.statusText}` }));
        throw new Error(errorBody.message || "Failed to add food item");
      }

      setShowAddModal(false);
      searchGenerationRef.current += 1;
      fetchFoods(1, true, searchGenerationRef.current);
      fetchCategories();
      setAddForm({
        name: "",
        price: "",
        category: "",
        foodType: "veg",
        image: "",
        description: "",
      });
    } catch (err) {
      console.error("Error adding food item:", err);
      alert("Error: " + err.message);
    }
  };

  const handleDeleteFood = async (id) => {
    if (!auth.currentUser) return alert("Please login to delete items.");
    if (!window.confirm("Delete this food item?")) return;

    try {
      const token = await auth.currentUser.getIdToken();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/foods/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Failed to delete");

      searchGenerationRef.current += 1;
      fetchFoods(1, true, searchGenerationRef.current);
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <main className="max-w-7xl mx-auto px-4 pt-28 pb-16">
        <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
          Our Menu
        </h1>

        <FilterBar
          isAdmin={isAdmin}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          foodType={foodType}
          setFoodType={setFoodType}
          onAddProduct={() => setShowAddModal(true)}
        />

        {loading && foods.length === 0 && <MenuSkeleton />}
        {error && (
          <p className="text-center text-red-600 mt-10">Error: {error}</p>
        )}

        {!error && foods.length > 0 && (
          <InfiniteScroll
            dataLength={foods.length}
            next={fetchMoreData}
            hasMore={hasMore}
            loader={<MenuSkeleton count={4} />}
            endMessage={
              <p className="text-center py-4 text-gray-400">
                <b>Yay! You have seen it all 🎉</b>
              </p>
            }
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
              {foods.map((food, index) => (
                <div key={`${food._id ?? food.name}-${index}`} className="relative">
                  <ProductCard food={food} />
                  {isAdmin && (
                    <button
                      className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded"
                      onClick={() => handleDeleteFood(food._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </InfiniteScroll>
        )}

        {!loading && !error && foods.length === 0 && (
          <p className="text-center text-gray-600 mt-10">
            No food items found.
          </p>
        )}

        {isAdmin && showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <form onSubmit={handleAddFood} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Add New Food Item</h2>
              <input type="text" placeholder="Name" className="w-full mb-2 px-3 py-2 border rounded" value={addForm.name} onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))} required />
              <input type="number" placeholder="Price" className="w-full mb-2 px-3 py-2 border rounded" value={addForm.price} onChange={(e) => setAddForm((f) => ({ ...f, price: e.target.value }))} required />
              <input type="text" placeholder="Category" className="w-full mb-2 px-3 py-2 border rounded" value={addForm.category} onChange={(e) => setAddForm((f) => ({ ...f, category: e.target.value }))} required />
              <select className="w-full mb-2 px-3 py-2 border rounded" value={addForm.foodType} onChange={(e) => setAddForm((f) => ({ ...f, foodType: e.target.value }))}>
                <option value="veg">Veg</option>
                <option value="nonveg">Non-Veg</option>
              </select>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
              <input type="file" accept="image/*" className="w-full mb-2 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" onChange={handleImageChange} required />
              {addForm.image && <Image src={addForm.image} alt="Preview" width={100} height={100} className="mb-2 rounded" />}
              <textarea placeholder="Description" className="w-full mb-2 px-3 py-2 border rounded" value={addForm.description} onChange={(e) => setAddForm((f) => ({ ...f, description: e.target.value }))} required />
              <div className="flex gap-2 mt-4">
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">Add</button>
                <button type="button" className="bg-gray-400 text-white px-4 py-2 rounded" onClick={() => setShowAddModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}