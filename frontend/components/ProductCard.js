import Image from "next/image";
import { FaPhone, FaWhatsapp } from "react-icons/fa";

export default function ProductCard({ food }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl bg-white ring-1 ring-stone-200 shadow-sm transition-shadow duration-300 hover:shadow-xl">
      {/* Image */}
      <div className="relative bg-stone-100">
        <div className="aspect-[4/3] w-full overflow-hidden">
          <Image
          priority
            src={food.image || "/food-images/default.png"}
            alt={food.name}
            width={500}
            height={500}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-grow flex-col p-3 sm:p-4">
        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2">
  <h3 className="text-base font-semibold text-stone-800 text-wrap break-words sm:text-lg">
    {food.name}
  </h3>
  <span className="text-base font-bold text-green-700 sm:text-lg">
    ₹{food.price}
  </span>
</div>


          <p className="mt-1 text-sm text-stone-600 line-clamp-2 sm:mt-2">
            {food.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">

          <a
            href="tel:+917303634502"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 shadow-sm transition hover:border-stone-400 hover:bg-stone-50 sm:flex-none"
          >
            <FaPhone className="text-stone-600" />
            Call
          </a>
          <a
            href="https://wa.me/917303634502"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-transparent bg-green-600 px-3 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-green-700 sm:flex-none"
          >
            <FaWhatsapp />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
