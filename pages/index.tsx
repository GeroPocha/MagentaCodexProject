import React, { CSSProperties, useEffect, useRef, useState } from "react";

import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import HowToUseSection from "@/components/HowToUseSection";
import ExamplesSection from "@/components/ExamplesSection";
import CompatibilitySection from "@/components/CompatibilitySection";
import { GetStaticProps } from "next";
import WhySection from "@/components/WhySection";
import AboutSection from "@/components/AboutSection";

interface LandingPageProps {
  contributorsByRepo: Record<string, { avatars: string[]; total: number }>;
}

type TSprite = {
  id: number;
  top: number;
  left: number;
  size: number;
  rotation: number;
};

export default function LandingPage({ contributorsByRepo }: LandingPageProps) {
  return (
    <div className="flex flex-col min-h-screen items-stretch font-sans">
      <main>
        <Hero />
        <section className="mt-12 mb-16 flex justify-center px-4">
          <ChaosButton />
        </section>
        <WhySection />
        <CompatibilitySection />
        <ExamplesSection contributorsByRepo={contributorsByRepo} />
        <HowToUseSection />
        <div className="flex-1 flex flex-col gap-4 mt-16">
          <AboutSection />
          <FAQSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ChaosButton() {
  const [sprites, setSprites] = useState<TSprite[]>([]);
  const [isFlashing, setIsFlashing] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const spawnRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const accelerateRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const spawnIntervalRef = useRef(80);
  const idRef = useRef(0);
  const MAX_SPRITES = 220;

  useEffect(() => {
    return () => {
      if (spawnRef.current) {
        clearInterval(spawnRef.current);
        spawnRef.current = null;
      }
      if (accelerateRef.current) {
        clearInterval(accelerateRef.current);
        accelerateRef.current = null;
      }
      if (audioLoopRef.current) {
        clearInterval(audioLoopRef.current);
        audioLoopRef.current = null;
      }
      audioRef.current?.pause();
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    const body = document.body;
    if (isFlashing) {
      body.classList.add("magenta-flash");
    } else {
      body.classList.remove("magenta-flash");
    }
    return () => {
      body.classList.remove("magenta-flash");
    };
  }, [isFlashing]);

  const makeSprite = (): TSprite => {
    idRef.current += 1;
    return {
      id: idRef.current,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 30 + Math.random() * 110,
      rotation: Math.random() * 360,
    };
  };

  const spawnBurst = () => {
    const burstSize = 2 + Math.floor(Math.random() * 2); // 2-3 Ts per burst
    const newSprites = Array.from({ length: burstSize }, () => makeSprite());
    setSprites((prev) => {
      const updated = [...prev, ...newSprites];
      return updated.length > MAX_SPRITES
        ? updated.slice(updated.length - MAX_SPRITES)
        : updated;
    });
  };

  const startSpawnLoop = (interval: number) => {
    spawnIntervalRef.current = interval;
    if (spawnRef.current) {
      clearInterval(spawnRef.current);
    }
    spawnRef.current = setInterval(spawnBurst, interval);
  };

  const startAcceleration = () => {
    if (accelerateRef.current) {
      clearInterval(accelerateRef.current);
    }
    accelerateRef.current = setInterval(() => {
      const quicker = Math.max(8, Math.round(spawnIntervalRef.current * 0.7));
      if (quicker === spawnIntervalRef.current) {
        return;
      }
      startSpawnLoop(quicker);
    }, 1500);
  };

  const triggerChaos = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/Deutsche%20Telekom.mp3");
    }
    audioRef.current.currentTime = 0;
    audioRef.current.volume = 0.9;
    audioRef.current.play().catch(() => {
      /* Ignore autoplay errors */
    });
    if (audioLoopRef.current) {
      clearInterval(audioLoopRef.current);
    }
    audioLoopRef.current = setInterval(() => {
      if (!audioRef.current) return;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }, 3000);

    setIsFlashing(true);
    setSprites([]);
    startSpawnLoop(90);
    startAcceleration();
  };

  return (
    <>
      <button
        onClick={triggerChaos}
        className="chaos-button relative overflow-hidden rounded-full px-16 py-10 text-3xl font-semibold uppercase tracking-[0.3em] text-white shadow-[0_20px_50px_rgba(255,45,209,0.4)] focus:outline-none focus-visible:ring-4 focus-visible:ring-fuchsia-300"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,45,209,0.95), rgba(45,245,255,0.85))",
        }}
        aria-label="Play the Deutsche Telekom theme and unleash T chaos"
      >
        T-Chaos
        <span className="pointer-events-none absolute inset-0 opacity-40 blur-3xl">
          <span className="absolute inset-y-0 left-10 h-full w-16 bg-white/30" />
        </span>
      </button>

      <div className="t-spawn-layer" aria-hidden="true">
        {sprites.map((sprite) => {
          const style = {
            top: `${sprite.top}%`,
            left: `${sprite.left}%`,
            width: `${sprite.size}px`,
            height: `${sprite.size}px`,
            "--rotation": `${sprite.rotation}deg`,
          } as CSSProperties;
          return (
            <img
              key={sprite.id}
              src="/images.png"
              alt=""
              className="chaos-logo"
              style={style}
            />
          );
        })}
      </div>

      <style jsx global>{`
        .t-spawn-layer {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 50;
          overflow: hidden;
        }

        .chaos-logo {
          position: absolute;
          filter: drop-shadow(0 0 12px rgba(255, 45, 209, 0.9))
            drop-shadow(0 0 12px rgba(45, 245, 255, 0.6));
          animation: tFloat 3s ease-in forwards;
          opacity: 0;
          transform: translate(-50%, -50%) rotate(var(--rotation));
          object-fit: contain;
        }

        @keyframes tFloat {
          0% {
            opacity: 0;
            transform: translate(-50%, -30%) scale(0.4) rotate(var(--rotation));
          }
          30% {
            opacity: 1;
            transform: translate(-50%, -60%) scale(1.2) rotate(var(--rotation));
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -170%) scale(1.8) rotate(var(--rotation));
          }
        }

        .chaos-button {
          background-size: 200% 200%;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .chaos-button:hover {
          transform: scale(1.05);
          box-shadow: 0 30px 60px rgba(255, 45, 209, 0.55);
        }

        body.magenta-flash {
          animation: magentaFlash 0.8s infinite;
          background-color: #050510;
        }

        @keyframes magentaFlash {
          0% {
            background-color: #050510;
          }
          40% {
            background-color: #ff00b7;
            box-shadow: inset 0 0 65px rgba(255, 45, 209, 0.7);
          }
          100% {
            background-color: #050510;
          }
        }
      `}</style>
    </>
  );
}

// Simple in-memory cache. In production this avoids refetching during
// the Node.js process lifetime, while in development it prevents hitting
// the GitHub rate-limit when you refresh the page a few times.
let cachedContributors:
  | {
      data: Record<string, { avatars: string[]; total: number }>;
      fetchedAt: number; // epoch millis
    }
  | undefined;

export const getStaticProps: GetStaticProps<LandingPageProps> = async () => {
  // List of repositories displayed in ExampleListSection. Keep in sync with
  // the REPOS constant in that component.
  const repoNames = [
    "openai/codex",
    "apache/airflow",
    "temporalio/sdk-java",
    "PlutoLang/Pluto",
  ];

  // If we fetched within the last 12 hours, reuse the cached data.
  // This drastically cuts down on unauthenticated GitHub API requests
  // during local development (limit: 60 req / hr).
  const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;
  const now = Date.now();

  if (
    cachedContributors &&
    now - cachedContributors.fetchedAt < TWELVE_HOURS_MS
  ) {
    return {
      props: {
        contributorsByRepo: cachedContributors.data,
      },
      // No need to revalidate until the cache window expires.
      // (Next.js will still obey the value, it just determines the earliest
      //  time a background revalidation *could* run.)
      revalidate: 60 * 60, // 1 hour
    };
  }

  const contributorsByRepo: Record<
    string,
    { avatars: string[]; total: number }
  > = {};

  // Build common headers for GitHub API requests. We add the Authorization
  // header only when an access token is present. Supplying an empty
  // `Authorization` header would prompt GitHub to treat the request as
  // unauthenticated, so we include it conditionally.
  const baseHeaders: Record<string, string> = {
    "User-Agent": "agents-md-site",
    Accept: "application/vnd.github+json",
  };

  if (process.env.GH_AUTH_TOKEN) {
    baseHeaders["Authorization"] = `Bearer ${process.env.GH_AUTH_TOKEN}`;
  }

  for (const fullName of repoNames) {
    try {
      // Fetch top 3 contributor avatars
      const avatarsRes = await fetch(
        `https://api.github.com/repos/${fullName}/contributors?per_page=3`,
        {
          headers: baseHeaders,
        }
      );

      const avatarsData = avatarsRes.ok
        ? ((await avatarsRes.json()) as Array<{ avatar_url: string }>)
        : [];

      const avatars = avatarsData.slice(0, 3).map((c) => c.avatar_url);

      // Fetch contributor count (using per_page=1 to inspect Link header)
      let total = avatarsData.length; // fallback
      try {
        const countRes = await fetch(
          `https://api.github.com/repos/${fullName}/contributors?per_page=1&anon=1`,
          {
            headers: baseHeaders,
          }
        );

        const link = countRes.headers.get("link");
        if (link && /rel="last"/.test(link)) {
          const match = link.match(/&?page=(\d+)>; rel="last"/);
          if (match?.[1]) {
            total = parseInt(match[1], 10);
          }
        } else {
          const oneData = countRes.ok ? ((await countRes.json()) as any[]) : [];
          total = oneData.length;
        }
      } catch {
        // ignore errors, keep fallback
        console.error(`Error fetching contributors for ${fullName}`);
      }

      contributorsByRepo[fullName] = {
        avatars,
        total,
      };
    } catch {
      console.error(`Error fetching contributors for ${fullName}`);
      contributorsByRepo[fullName] = { avatars: [], total: 0 };
    }
  }

  cachedContributors = {
    data: contributorsByRepo,
    fetchedAt: Date.now(),
  };

  return {
    props: {
      contributorsByRepo,
    },
    // Revalidate every 24 hours in production. The in-memory cache prevents
    // us from hitting the limit during development between dev server restarts.
    revalidate: 60 * 60 * 24,
  };
};
