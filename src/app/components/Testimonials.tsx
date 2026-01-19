"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Jenisha Shrestha",
    role: "Client",
    review:
      "EchoNepal helped us communicate better with customers. Amazing experience!",
  },
  {
    name: "Prashant Karki",
    role: "Business Owner",
    review: "Very smooth and professional service. Loved the innovation!",
  },
  {
    name: "Apeksha Parajuli",
    role: "ceo",
    review: "The team did a great job. Simple, effective, and impactful.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLeaving(active);

      setTimeout(() => {
        setActive((prev) => (prev + 1) % testimonials.length);
        setLeaving(null);
      }, 700); // must match animation duration
    }, 3500);

    return () => clearInterval(interval);
  }, [active]);

  return (
    <section className="relative w-full max-w-xl mx-auto mt-20 h-[400px]">
      <h2 className="text-2xl font-bold text-center mb-8">
        What Our Clients Say
      </h2>

      <div className="relative w-full h-[350px] overflow-hidden">
        {testimonials.map((item, i) => {
          let position = "hidden";

          if (i === active) position = "active";
          else if (i === leaving) position = "leaving";
          else if (i === (active + 1) % testimonials.length)
            position = "next";

          return (
            <div
              key={i}
              className={`
                absolute inset-0
                transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]
                ${cardStyles[position]}
              `}
            >
              <div className="bg-white rounded-xl p-6 shadow-md ">
                <p className="text-black-600">“{item.review}”</p>
                <h4 className="mt-4 font-semibold text-center">{item.name}</h4>
                <span className="text-sm text-gray-400 text-center">{item.role}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* CARD STATES */
const cardStyles: Record<string, string> = {
  active:
    "z-30 translate-x-0 rotate-0 scale-100 opacity-100 shadow-2xl",

  leaving:
    "z-20 -translate-x-24 -rotate-3 scale-95 opacity-100 shadow-xl",

  next:
    "z-10 translate-x-8 rotate-1 scale-95 opacity-100 ",

  hidden:
    "opacity-0 scale-90 pointer-events-none",
};
