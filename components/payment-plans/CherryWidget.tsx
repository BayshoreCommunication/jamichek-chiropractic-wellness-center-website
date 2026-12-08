"use client";

import { useEffect, useRef } from "react";

const CHERRY_SCRIPT_SRC = "https://files.withcherry.com/widgets/widget.js";
const CHERRY_FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Open+Sans:wght@300..800&display=swap";
const LOADER_NAME = "_hw";

// Widget sections, rendered in this order. Each needs a matching div id below.
const SECTIONS = ["hero", "calculator", "howitworks", "faq"];

const CHERRY_CONFIG = {
  debug: false,
  variables: {
    slug: "jachimek-chiropractic-wellness-center",
    name: "Jachimek Chiropractic & Wellness Center",
    images: [6],
    customLogo: "",
    defaultPurchaseAmount: 1000,
    customImage: "",
    imageCategory: "other",
    language: "en",
  },
  styles: {
    primaryColor: "#4E741E",
    secondaryColor: "#4E741E10",
    fontFamily: "Open Sans",
    headerFontFamily: "Open Sans",
  },
};

// Survives client-side navigations and React Strict Mode's double effect run.
let bootStarted = false;

export default function CherryWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = window as any;

    if (bootStarted) {
      // Cherry's loader can only boot once per page load. If it already ran
      // (the visitor left this page and came back via client-side navigation),
      // the fresh, empty containers will never be filled, so do a full reload.
      const alreadyLoaded = Boolean(w[`loaded-${LOADER_NAME}`]);
      const isEmpty = !containerRef.current?.querySelector(".widget-mount");
      if (alreadyLoaded && isEmpty) window.location.reload();
      return;
    }
    bootStarted = true;

    if (!document.querySelector(`link[href="${CHERRY_FONT_HREF}"]`)) {
      const font = document.createElement("link");
      font.rel = "stylesheet";
      font.href = CHERRY_FONT_HREF;
      document.head.appendChild(font);
    }

    // Same queue stub as Cherry's embed snippet: calls are stored in `.q`
    // until widget.js loads and processes them.
    w[LOADER_NAME] =
      w[LOADER_NAME] ||
      function (...args: unknown[]) {
        (w[LOADER_NAME].q = w[LOADER_NAME].q || []).push(args);
      };
    w[LOADER_NAME]("init", CHERRY_CONFIG, SECTIONS);

    const script = document.createElement("script");
    script.id = LOADER_NAME; // widget.js finds its queue by this id
    script.src = CHERRY_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div ref={containerRef}>
      {SECTIONS.map((id) => (
        <div key={id} id={id} />
      ))}
    </div>
  );
}
