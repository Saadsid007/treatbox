"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { FiArrowRight } from "react-icons/fi";

export default function FoodSection() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedFoods = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/foods/featured`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setFoods(data);
      } catch (error) {
        console.error("Error fetching featured foods:", error);
        // You could set an error state here to show a message to the user
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedFoods();
  }, []);

  return (
    <>
    <section className="mt-3">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center tracking-tight text-stone-900">
            <span className="text-green-600">Popular </span>Dishes
          </h2>
        </div>

        <div className="mt-10 md:mt-16">
          {/* Horizontal Scrolling Container */}
          <div
            className="flex gap-6 overflow-x-auto pb-8 px-4 sm:px-6 lg:px-8 no-scrollbar"
          >
            {loading ? (
              // You can replace this with skeleton loaders for better UX
              <div className="flex-shrink-0 w-full text-center">
                <p className="py-10 text-stone-500">Loading popular dishes...</p>
              </div>
            ) : foods.length === 0 ? (
              <div className="flex-shrink-0 w-full text-center">
                <p className="py-10 text-stone-500">No popular dishes found.</p>
              </div>
            ) : (
              <>
                {foods.map((food) => (
                  <div key={food._id} className="w-72 sm:w-80 flex-shrink-0">
                    <ProductCard food={food} />
                  </div>
                ))}

                {/* "Explore More" Card */}
                <div className="w-72 sm:w-80 flex-shrink-0">
                  <Link href="/menu" className="h-full">
                    <div className="h-full group flex flex-col items-center justify-center bg-white rounded-xl ring-1 ring-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 text-center p-6 cursor-pointer">
                      <div className="bg-green-100 text-green-600 rounded-full p-4 transition-transform duration-300 group-hover:scale-110">
                        <FiArrowRight size={32} />
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-stone-800">
                        Explore Full Menu
                      </h3>
                      <p className="mt-1 text-sm text-stone-600">
                        Click to see all our delicious offerings
                      </p>
                    </div>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
    </section>
    </>
    );
}
