"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

// Pages with their own phone/SMS-consent form. For A2P compliance the GoHighLevel
// chat widget must be the only SMS opt-in on any page where it appears, so add a
// page here if it gets a form that collects phone numbers.
const PAGES_WITHOUT_WIDGET = ["/contact"];

export default function ChatWidget() {
  const pathname = (usePathname() || "/").replace(/\/+$/, "") || "/";

  if (PAGES_WITHOUT_WIDGET.includes(pathname)) {
    // Loaded directly, the page never gets the widget script. Reached through a
    // client-side link, the widget is already in the document, so hide it.
    return <style>{`chat-widget { display: none !important; }`}</style>;
  }

  return (
    <Script
      id="ghl-chat-widget"
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id="6b26e6c583682d315feadd69"
      strategy="afterInteractive"
    />
  );
}
