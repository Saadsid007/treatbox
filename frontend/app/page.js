import FoodSection from "@/components/FoodSection";
import HeroCarousel from "@/components/HeroCarousel";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import TeamSection from "@/components/TeamSection";
import VisionSection from "@/components/VisionSection";

export const metadata = {
  title: "Delicious Food Delivered to Your Doorstep in Greater Noida | TreatBox",
  description: "Welcome to TreatBox! Order delicious, freshly prepared meals online and get them delivered straight to your doorstep in Noida. Explore our menu of heartwarming treats.",
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <HeroCarousel />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-20 w-full bg-gradient-to-br from-green-50 via-stone-50 to-amber-50 pt-6 py-6 ring-1 ring-gray-200/50 overflow-hidden ">
        <FoodSection />
        <TeamSection />
        <ReviewsCarousel />
        <VisionSection />
      </div>
    </main>
  );
}
