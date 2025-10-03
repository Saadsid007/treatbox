"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";

export default function HeroCarousel() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="w-full">
      <div className="relative h-[38vh] md:h-screen">
        <Swiper
          modules={[Autoplay, Navigation]}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          grabCursor={true}
          className="h-full"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="relative w-full h-full">
              <Image
                src="/Shawarma.png"
                alt="Delicious Food 1"
                className="w-full h-full object-center select-none pointer-events-none"
                width={1920}
                height={1080}
                priority
              />
              <div className="absolute inset-0 bg-black/50"></div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="relative w-full h-full">
              <Image
                src="/Chilli_potato.png"
                alt="Delicious Food 2"
                className="w-full h-full object-center select-none pointer-events-none"
                width={1920}
                height={1080}
              />
              <div className="absolute inset-0 bg-black/50"></div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="relative w-full h-full">
              <Image
                src="/Banana_Shake.png"
                alt="Delicious Food 3"
                className="w-full h-full object-center select-none pointer-events-none"
                width={1920}
                height={1080}
              />
              <div className="absolute inset-0 bg-black/50"></div>
            </div>
          </SwiperSlide>

          {/* Navigation Buttons */}
          <button
            ref={prevRef}
            aria-label="Previous slide"
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white/60 hover:bg-white shadow-md transition text-stone-800"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            ref={nextRef}
            aria-label="Next slide"
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white/60 hover:bg-white shadow-md transition text-stone-800"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </Swiper>
      </div>

      {/* Action Buttons */}
      <div className="bg-white md:bg-transparent py-6 md:py-0 md:absolute md:bottom-20 md:left-1/2 md:-translate-x-1/2 md:z-30">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 px-4">
            <a
              href="/menu"
              className="w-full sm:w-auto text-center group relative flex items-center justify-center space-x-3 rounded-full border-2 border-white bg-auto px-8 py-4 text-black font-bold shadow-lg transition-all duration-300 hover:bg-green-600 hover:text-white"
            >
              <span>View Menu</span>
            </a>
            <a
              href="https://instagram.com/treatbox.noida"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center group relative flex items-center justify-center space-x-3 rounded-full border-2 border-white bg-auto px-8 py-4 text-black font-bold shadow-lg transition-all duration-300 hover:bg-green-600 hover:text-white"
            >
              <span>Follow on Instagram</span>
            </a>
        </div>
      </div>
    </div>
  );
}
