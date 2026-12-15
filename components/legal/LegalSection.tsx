import React from "react";

export function LegalContainer({ children }: { children: React.ReactNode }) {
  return (
    <section className="max-w-4xl mx-auto px-6 md:px-8 py-12 md:py-16 text-gray-700 leading-relaxed space-y-10">
      {children}
    </section>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl md:text-2xl font-semibold text-[#2a3b47]">
        {title}
      </h2>
      {children}
    </div>
  );
}

export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-1">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
