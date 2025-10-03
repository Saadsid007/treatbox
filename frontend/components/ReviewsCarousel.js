"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { FaUserCircle } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Ravi",
    text: "Best food ever! Loved the taste and freshness.",
  },
  {
    id: 2,
    name: "Anjali",
    text: "Quick service and great hygiene standards. Highly recommended!",
  },
  {
    id: 3,
    name: "Karan",
    text: "Every dish was delicious and perfectly cooked.",
  },
];

export default function ReviewsCarousel() {
  return (
    <>
    <section className=" 0">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 md:mb-16 text-stone-900 tracking-tight">
        <span className="text-green-600">What Our </span>Customers Say
      </h2>

      <div className="max-w-3xl mx-auto">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          autoplay={{ delay: 4000 }}
          slidesPerView={1}
          className="px-6"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="bg-white/80 shadow-lg border border-stone-200/80 rounded-2xl p-6 md:p-8 text-center flex flex-col items-center backdrop-blur-sm mx-4">
                <FaUserCircle className="text-green-500 mb-4" size={56} />
                <p className="italic text-stone-700 text-lg md:text-xl leading-relaxed mb-4">
                  &quot;{review.text}&quot;
                </p>
                <h3 className="mt-2 font-bold text-stone-900 text-lg tracking-wide">
                  - {review.name}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
    </>
  );
}
