import { Suspense } from "react";
import MenuSkeleton from "@/components/MenuSkeleton";
import MenuPageContent from "@/components/MenuPageContent";

export const metadata = {
  title: 'Menu',
  description: 'Explore the delicious menu at TreatBox. From savory starters to sweet desserts, find your next favorite dish. All items are prepared with the freshest ingredients.',
  alternates: {
    canonical: '/menu',
  },
  keywords: ['TreatBox menu', 'food menu', 'order food online', 'Noida restaurant menu', 'starters', 'main course', 'desserts'],
};

export default function MenuPage() {
  return (
    <Suspense fallback={<MenuSkeleton />}>
      <MenuPageContent />
    </Suspense>
  );
}
