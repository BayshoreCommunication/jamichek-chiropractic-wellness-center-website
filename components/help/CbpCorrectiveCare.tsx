"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@nextui-org/react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Reveal from "../motion/Reveal";
import { cbpResults, type CbpResult } from "./cbpResults";

const BOOKING_LINK =
  "https://portal.sked.life/new-patient/time?key=489579519b65115ba47eec5ca31a717befcba2464a5491dc864e7173c4e6cfe6&from=";

function XrayFrame({
  image,
  label,
  alt,
  sizes,
  tall = false,
}: {
  image: CbpResult["before"];
  label: "Before" | "After";
  alt: string;
  sizes: string;
  tall?: boolean;
}) {
  return (
    <figure className="relative flex-1 overflow-hidden rounded-xl bg-black">
      <div className={`relative w-full ${tall ? "h-[55vh] md:h-[65vh]" : "aspect-[4/5]"}`}>
        <Image src={image.src} alt={alt} fill sizes={sizes} className="object-contain" />
      </div>
      <figcaption
        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white ${
          label === "Before" ? "bg-black/70" : "bg-primary"
        }`}
      >
        {label}
      </figcaption>
    </figure>
  );
}

export default function CbpCorrectiveCare() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;
  const active = isOpen ? cbpResults[activeIndex] : null;

  const step = useCallback((direction: 1 | -1) => {
    setActiveIndex((i) =>
      i === null ? i : (i + direction + cbpResults.length) % cbpResults.length,
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, step]);

  return (
    <Reveal y={30} opacityFrom={0}>
      <div
        id="cbp-corrective-care"
        className="shadow-small rounded-3xl p-8 lg:p-10 bg-white mb-12 scroll-mt-28"
      >
        <div className="max-w-4xl">
          <h3 className="text-xl lg:text-3xl font-semibold mt-4">
            CBP Corrective Care
          </h3>
          <p className="text-gray-600 text-base mt-2">
            Chiropractic BioPhysics (CBP) is a research-based corrective care
            approach that focuses on restoring the spine&apos;s natural curves
            and posture, not just relieving symptoms. Using X-ray analysis, we
            measure your spinal alignment and build a structured plan of
            corrective adjustments, posture exercises, and spinal traction
            designed to improve your alignment over time. Follow-up X-rays let
            you see your progress for yourself.
          </p>
        </div>

        <div className="mt-8 flex items-end justify-between gap-4 flex-wrap">
          <h4 className="text-lg lg:text-xl font-semibold">
            Real Patient Results: Before &amp; After X-Rays
          </h4>
          <p className="text-sm text-gray-500">Tap any result to enlarge</p>
        </div>

        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cbpResults.map((result, index) => (
            <button
              key={result.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group text-left rounded-2xl border border-gray-100 p-3 transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`View before and after X-rays: ${result.title}`}
            >
              <div className="relative flex gap-2">
                <XrayFrame
                  image={result.before}
                  label="Before"
                  alt={`${result.area} X-ray before CBP corrective care`}
                  sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw"
                />
                <XrayFrame
                  image={result.after}
                  label="After"
                  alt={`${result.area} X-ray after CBP corrective care`}
                  sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-black opacity-80 transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 font-semibold text-gray-900">{result.title}</p>
              <p className="text-sm text-gray-500">{result.area}</p>
            </button>
          ))}
        </div>

        <Link
          href={BOOKING_LINK}
          target="_blank"
          className="mt-6 inline-flex gap-2 items-center px-6 py-3 bg-black text-white text-sm font-medium rounded-full hover:bg-primary transition"
        >
          Book Now
          <span className="bg-white rounded-full w-5 h-5 flex items-center justify-center text-black">
            <ChevronRight className="w-4 h-4" />
          </span>
        </Link>
      </div>

      <Modal
        isOpen={isOpen}
        onOpenChange={(open) => !open && setActiveIndex(null)}
        size="5xl"
        placement="center"
        scrollBehavior="inside"
        backdrop="blur"
      >
        <ModalContent>
          {active && (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <span>{active.title}</span>
                <span className="text-sm font-normal text-gray-500">
                  {active.area} · {activeIndex! + 1} of {cbpResults.length}
                </span>
              </ModalHeader>
              <ModalBody className="pb-6">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <XrayFrame
                    tall
                    image={active.before}
                    label="Before"
                    alt={`${active.area} X-ray before CBP corrective care`}
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                  <XrayFrame
                    tall
                    image={active.after}
                    label="After"
                    alt={`${active.area} X-ray after CBP corrective care`}
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </div>
                {cbpResults.length > 1 && (
                  <div className="mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      className="inline-flex items-center gap-1 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
                    >
                      <ChevronLeft className="h-4 w-4" /> Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      className="inline-flex items-center gap-1 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
                    >
                      Next <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </Reveal>
  );
}
