import Head from "next/head";
import { ReactNode } from "react";

const cards: Array<{ title: string; bullets: ReactNode[] }> = [
  {
    title: "pages/",
    bullets: [
      "Defines the Next.js routes served by the app.",
      <>
        Imports UI from <code>components/</code> to assemble screens.
      </>,
      <>
        Uses assets in <code>public/</code> for static media.
      </>,
    ],
  },
  {
    title: "components/",
    bullets: [
      "Reusable UI blocks consumed by pages and other components.",
      <>
        Styled via shared tokens in <code>styles/</code>.
      </>,
      <>
        Can load config data or images from <code>public/</code>.
      </>,
    ],
  },
  {
    title: "styles/",
    bullets: [
      "Global CSS plus modules scoped to specific components.",
      "Injected automatically by Next.js via imports in pages/components.",
      "Influences typography, layout, and theme primitives.",
    ],
  },
  {
    title: "public/",
    bullets: [
      "Static assets (images, fonts, icons) served directly.",
      "Referenced from pages/components with root-relative paths.",
      "Does not require importing thanks to Next.js file serving.",
    ],
  },
  {
    title: "config & tooling",
    bullets: [
      <>
        <code>next.config.ts</code> tweaks framework behavior.
      </>,
      <>
        <code>tsconfig.json</code> and linters enforce code quality.
      </>,
      "Lockfiles keep dependencies reproducible.",
    ],
  },
];

const flowSteps: ReactNode[] = [
  <>
    Designers update <strong>styles/ + components/</strong> to refine the system.
  </>,
  "Pages import components to assemble complete experiences.",
  <>
    Next.js compiles everything with settings from config files and serves assets
    directly from <strong>public/</strong>.
  </>,
];

export default function AssetsPage() {
  return (
    <>
      <Head>
        <title>Project Assets Map</title>
        <meta
          name="description"
          content="Visual guide showing how the directories inside this Next.js project relate to each other."
        />
      </Head>
      <div className="assets-page">
        <main>
          <h1>Project Asset Relationships</h1>
          <p>
            This Next.js application is organized into focused zones. Components feed into
            page routes, global styles shape the UI, and configuration guides the build
            system. The cards below show the most important directories and how they
            relate.
          </p>

          <section className="grid">
            {cards.map(({ title, bullets }) => (
              <article className="card" key={title}>
                <h2>{title}</h2>
                <ul>
                  {bullets.map((bullet, index) => (
                    <li key={`${title}-${index}`}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="flow">
            <h3>Build Flow</h3>
            <div className="flow-steps">
              {flowSteps.map((step, index) => (
                <div className="step" key={index}>
                  {step}
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
      <style jsx>{`
        :global(:root) {
          color-scheme: dark;
        }

        :global(body) {
          background: radial-gradient(
              circle at top,
              rgba(255, 45, 209, 0.2),
              transparent 35%
            ),
            radial-gradient(
              circle at bottom,
              rgba(45, 245, 255, 0.15),
              transparent 40%
            ),
            #050510;
        }

        :global(body, html) {
          min-height: 100%;
        }

        .assets-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          color: #f5f5ff;
          font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
        }

        main {
          width: min(1100px, 100%);
          background: #0a091a;
          border: 1px solid rgba(255, 45, 209, 0.2);
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(5, 5, 16, 0.9),
            0 0 80px rgba(255, 45, 209, 0.2);
          padding: 2.5rem;
          position: relative;
          overflow: hidden;
        }

        main::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
              120deg,
              rgba(255, 45, 209, 0.07),
              transparent 35%
            ),
            linear-gradient(
              -110deg,
              rgba(45, 245, 255, 0.05),
              transparent 40%
            );
          pointer-events: none;
        }

        h1 {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          margin: 0 0 1rem;
          color: #ff2dd1;
          text-shadow: 0 0 12px rgba(255, 45, 209, 0.65);
        }

        p {
          max-width: 60ch;
          color: rgba(245, 245, 255, 0.7);
          margin: 0 0 2rem;
          position: relative;
          z-index: 1;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .card {
          padding: 1.5rem;
          border-radius: 18px;
          border: 1px solid rgba(255, 45, 209, 0.15);
          background: rgba(10, 9, 26, 0.7);
          backdrop-filter: blur(20px);
          box-shadow: inset 0 0 14px rgba(255, 45, 209, 0.08);
        }

        .card h2 {
          margin: 0 0 0.75rem;
          font-size: 1.2rem;
          color: #2df5ff;
          text-transform: lowercase;
        }

        .card ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .card li {
          padding-left: 1.4rem;
          position: relative;
          color: rgba(245, 245, 255, 0.7);
        }

        .card li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.6rem;
          width: 8px;
          height: 8px;
          background: #ff2dd1;
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(255, 45, 209, 0.8);
        }

        .flow {
          margin-top: 2rem;
          border: 1px dashed rgba(255, 45, 209, 0.35);
          border-radius: 18px;
          padding: 1.5rem;
          background: rgba(255, 45, 209, 0.05);
          position: relative;
          z-index: 1;
        }

        .flow h3 {
          margin: 0 0 1rem;
          color: #ff2dd1;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.9rem;
        }

        .flow-steps {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .step {
          flex: 1;
          min-width: 180px;
          padding: 1rem;
          border-radius: 14px;
          background: rgba(10, 9, 26, 0.7);
          border: 1px solid rgba(45, 245, 255, 0.2);
          position: relative;
        }

        .step::after {
          content: "➜";
          position: absolute;
          right: -0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #2df5ff;
          font-size: 1.2rem;
        }

        .step:last-child::after {
          display: none;
        }

        strong {
          color: #ff2dd1;
        }

        @media (max-width: 640px) {
          .assets-page {
            padding: 1.5rem;
          }

          main {
            padding: 1.5rem;
          }

          .step::after {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
