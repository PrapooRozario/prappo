"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface CertProps {
  cert: {
    year: string | number;
    title: string;
    issuer: string;
    image: string | null;
  };
}

export function CertRow({ cert }: CertProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const imgWrapperRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);
  const issuerRef = useRef<HTMLSpanElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.set(bgRef.current, { yPercent: 101 });
      if (imgWrapperRef.current) {
        gsap.set(imgWrapperRef.current, {
          autoAlpha: 0,
          scale: 0.88,
          rotation: -6,
        });
      }

      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out", duration: 0.4 } })
        .to(bgRef.current, { yPercent: 0, ease: "power4.inOut", duration: 0.35 }, 0)
        .to(textContainerRef.current, { color: "#071110", duration: 0.25 }, 0)
        .to(yearRef.current, { color: "#071110", duration: 0.25 }, 0)
        .to(issuerRef.current, { color: "rgba(7,17,16,0.7)", duration: 0.25 }, 0);

      if (imgWrapperRef.current) {
        tl.current.to(
          imgWrapperRef.current,
          { autoAlpha: 1, scale: 1, rotation: 2.5, ease: "back.out(1.4)" },
          0.08
        );
      }

      const el = containerRef.current;
      if (!el) return;

      const onEnter = () => tl.current?.play();
      const onLeave = () => tl.current?.reverse();

      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative border-b hover:z-30 transition-colors"
      style={{ borderColor: "var(--theme-line-subtle)" }}
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          ref={bgRef}
          className="absolute inset-0"
          style={{ backgroundColor: "var(--theme-accent)" }}
        />
      </div>

      {cert.image && (
        <div
          ref={imgWrapperRef}
          className="absolute hidden lg:block right-[22%] top-1/2 -translate-y-1/2 w-[220px] aspect-[4/3] pointer-events-none z-20 shadow-2xl border border-black/20 overflow-hidden"
          style={{ backgroundColor: "var(--theme-surface)" }}
        >
          <Image
            src={cert.image}
            alt={cert.title}
            fill
            referrerPolicy="no-referrer"
            className="object-cover"
            sizes="220px"
          />
        </div>
      )}

      <div
        ref={textContainerRef}
        className="relative z-10 px-4 md:px-6 py-7 md:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        style={{ color: "var(--theme-ink)" }}
      >
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-10">
          <span
            ref={yearRef}
            className="font-mono text-[13px] tabular-nums shrink-0 opacity-75"
          >
            {cert.year}
          </span>
          <h3 className="font-sans text-[21px] md:text-[26px] tracking-[-0.02em] leading-snug">
            {cert.title}
          </h3>
        </div>

        <span
          ref={issuerRef}
          className="font-mono text-[13px] whitespace-nowrap shrink-0 opacity-75"
        >
          {cert.issuer}
        </span>
      </div>
    </div>
  );
}
