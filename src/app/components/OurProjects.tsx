"use client";

import Image from "next/image";

type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
};

const projects: Project[] = [
  {
    id: "1",
    title: "Hideout Cafe",
    category: "Web Development",
    image: "/projects/hideout.jpg",
  },
  {
    id: "2",
    title: "Booking Platform",
    category: "SaaS Solution",
    image: "/projects/booking.jpg",
  },
  {
    id: "3",
    title: "Landing Page",
    category: "UI / UX Design",
    image: "/projects/landing.jpg",
  },
  {
    id: "4",
    title: "Corporate Website",
    category: "Brand Identity",
    image: "/projects/company.jpg",
  },
];

const loopProjects = [...projects, ...projects];

const clientLogos = [
  "/logos/google.svg",
  "/logos/stripe.svg",
  "/logos/meta.svg",
  "/logos/spotify.svg",
  "/logos/shopify.svg",
];

export default function OurProjects() {
  return (
    <section className="relative overflow-hidden py-36">
      {/* Background */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="/backgrounds/blue-wave.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-blue-900/90 via-blue-800/85 to-blue-700/90" />

      {/* Floating Client Logos */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {clientLogos.map((logo, index) => (
          <div
            key={index}
            className="floating-logo absolute opacity-20"
            style={{
              top: `${12 + index * 15}%`,
              left: `${(index * 18) % 80}%`,
              animationDelay: `${index * 2}s`,
            }}
          >
            <Image src={logo} alt="Client Logo" width={120} height={60} />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 text-center text-white">
        <p className="uppercase tracking-[0.3em] text-sm text-blue-200">
          What We Build
        </p>

        <h2 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight">
          <span className="block">Our</span>
          <span className="relative inline-block bg-gradient-to-r from-blue-300 to-white bg-clip-text text-transparent">
            Projects
            <span className="absolute -bottom-3 left-0 h-1 w-full rounded-full bg-blue-400/70" />
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-blue-100">
          Digital products crafted with precision, motion, and clarity.
        </p>
      </div>

      {/* Projects */}
      <div className="relative mt-28 overflow-hidden">
        <div className="flex w-max animate-scroll-wave gap-16 px-12">
          {loopProjects.map((project, index) => (
            <div
              key={index}
              style={{ animationDelay: `${index * 0.35}s` }}
              className="wave-card group relative w-[340px] flex-shrink-0"
            >
              {/* Gift Box */}
              <div className="relative rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-[2px] shadow-2xl">
                
                {/* Lid */}
                <div
                  className="
                    absolute -top-3 left-4 right-4 h-6
                    origin-bottom
                    rounded-xl
                    bg-gradient-to-r from-blue-400 to-blue-600
                    shadow-lg
                    transition-transform duration-500 ease-out
                    group-hover:-translate-y-2
                    group-hover:-rotate-6
                  "
                />

                {/* Ribbon with shimmer */}
                <div className="ribbon absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 overflow-hidden bg-gradient-to-b from-blue-300 to-blue-600 opacity-90">
                  <span className="shimmer absolute inset-0" />
                </div>

                {/* Box Content */}
                <div className="relative rounded-2xl bg-white p-6 transition-all duration-500 group-hover:-translate-y-3">
                  <div className="relative h-48 w-full overflow-hidden rounded-xl shadow-inner">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="mt-5 text-left">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-500">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-blue-900">
                      {project.title}
                    </h3>
                  </div>

                  <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-100/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes scrollWave {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll-wave {
          animation: scrollWave 14s linear infinite;
        }

        .animate-scroll-wave:hover {
          animation-play-state: paused;
        }

        @keyframes waveFloat {
          0% {
            transform: translateY(0);
          }
          25% {
            transform: translateY(-14px);
          }
          50% {
            transform: translateY(0);
          }
          75% {
            transform: translateY(14px);
          }
          100% {
            transform: translateY(0);
          }
        }

        .wave-card {
          animation: waveFloat 4s ease-in-out infinite;
        }

        @keyframes floatLogo {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-22px);
          }
          100% {
            transform: translateY(0);
          }
        }

        .floating-logo {
          animation: floatLogo 10s ease-in-out infinite;
        }

        /* Ribbon shimmer */
        .shimmer {
          background: linear-gradient(
            120deg,
            transparent 0%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 100%
          );
          transform: translateY(-120%);
          animation: shimmerMove 6s ease-in-out infinite;
        }

        .group:hover .shimmer {
          animation-duration: 2.5s;
        }

        @keyframes shimmerMove {
          0% {
            transform: translateY(-120%);
          }
          50% {
            transform: translateY(120%);
          }
          100% {
            transform: translateY(120%);
          }
        }
      `}</style>
    </section>
  );
}
