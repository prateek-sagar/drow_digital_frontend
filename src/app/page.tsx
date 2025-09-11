"use client";
import Header from "@/components/header";
import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { BsArrowUpRightCircleFill } from "react-icons/bs";

export default function Home() {
  const imageElement = useRef<HTMLImageElement | null>(null);
  const floatingLightI = useRef<HTMLImageElement | null>(null);
  const floatingLightII = useRef<HTMLImageElement | null>(null);
  useEffect(() => {
    import("../functions/infinite-scroll").then((module) => {
      module.infiniteScroll();
    });

    if (imageElement.current) {
      gsap.to(imageElement.current, {
        y: -30,
        duration: 2,
        ease: "power1.inOut",
        repeat: -1, // infinite
        yoyo: true, // go back and forth
      });
    }

    if (floatingLightI.current) {
      gsap.to(floatingLightI.current, {
        y: -120,
        x: 100,
        duration: 1,
        ease: "power1.inOut",
      });
    }
    if (floatingLightII.current) {
      gsap.to(floatingLightII.current, {
        y: -80,
        x: -100,
        duration: 1,
        ease: "power1.inOut",
      });
    }
  }, []);
  return (
    <>
    <Header />
    <div
      className="relative flex bg-blue-800 h-screen w-full overflow-x-hidden flex-col items-center justify-end"
      aria-label="Hero Section"
      >
      <h1 className="flex w-full flex-col items-center text-white text-[140px] font-primary font-bold mb-8 leading-[130px]">
        <span className="scale-x-150">DROW</span>
        <span className="scale-x-140">DIGITAL</span>
      </h1>

      <button className="absolute right-20 bottom-32 cursor-pointer flex font-primary items-center gap-2 text-text-primary bg-brand px-4 py-3 rounded-full">
        START PROJECT <BsArrowUpRightCircleFill size={22} />
      </button>

      <Image
        ref={floatingLightI}
        className="absolute top-1/2 -translate-y-1/2 right-1/4 rotate-30"
        src="/assets/lightning.png"
        alt=""
        width={500}
        height={600}
      />
      <Image
        ref={floatingLightII}
        className="absolute top-1/2 -translate-y-1/2 left-1/4 -rotate-30"
        src="/assets/lightning.png"
        alt=""
        width={500}
        height={600}
      />

      <div className="absolute -bottom-15 infinite-scroll-container rotate-2 bg-brand w-full py-2 mt-12">
        <div className="infinite-scroll-track">
          <span className="infinite-scroll-text text-text-primary text-2xl font-black font-primary">
            {" "}
            CREATIVE AGENCY • CREATIVE AGENCY • CREATIVE AGENCY • CREATIVE
            AGENCY • CREATIVE AGENCY • CREATIVE AGENCY •
          </span>
        </div>
      </div>
      <Image
        ref={imageElement}
        className="absolute -bottom-5/6 hero-banner-image-animate"
        src="/assets/man.png"
        alt=""
        width={600}
        height={600}
      />
      <div className="infinite-scroll-container absolute -bottom-4 scale-x-105 scroll-right -rotate-4 bg-brand w-full py-2 mb-8">
        <div className="infinite-scroll-track">
          <span className="infinite-scroll-text text-text-primary text-2xl font-black font-primary">
            {" "}
            CREATIVE AGENCY • CREATIVE AGENCY • CREATIVE AGENCY • CREATIVE
            AGENCY • CREATIVE AGENCY • CREATIVE AGENCY •
          </span>
        </div>
      </div>
    </div>
    </>
  );
}
