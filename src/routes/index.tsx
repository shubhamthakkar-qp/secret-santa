import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import santaSleigh from "@/assets/santa-sleigh.png";
import xmasTree from "@/assets/xmas-tree.png";
import giftClosed from "@/assets/gift-closed.png";
import giftOpen from "@/assets/gift-open.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Christmas Surprise — Just for You" },
      { name: "description", content: "Open your personalized Christmas gift, delivered by Santa's sleigh." },
      { property: "og:title", content: "A Christmas Surprise" },
      { property: "og:description", content: "Open your personalized Christmas gift." },
    ],
  }),
  component: Index,
});

// Dictionary of GUID -> personalized message.
// Add real entries here (or wire up a backend later).
const GIFT_DICTIONARY: Record<string, string> = {
  "11111111-1111-1111-1111-111111111111": "Merry Christmas, Alice! 🎄 May your year sparkle.",
  "22222222-2222-2222-2222-222222222222": "Ho ho ho, Bob! Wishing you cocoa and calm.",
  "33333333-3333-3333-3333-333333333333": "For Charlie — a whole sleigh of joy this season!",
  demo: "You found the demo gift! 🎁 Try ?id=<your-guid> in the URL.",
};

function Index() {
  const guid = useMemo(() => {
    if (typeof window === "undefined") return null;
    const p = new URLSearchParams(window.location.search);
    return p.get("id") ?? p.get("guid") ?? "demo";
  }, []);

  const message = guid ? GIFT_DICTIONARY[guid] : undefined;

  const [stage, setStage] = useState<"sky" | "falling" | "opened">("sky");
  const sleighGiftRef = useRef<HTMLImageElement>(null);
  const [drop, setDrop] = useState<Record<string, string>>({});

  useEffect(() => {
    let raf = 0;
    let openTimer: ReturnType<typeof setTimeout> | undefined;
    let released = false;

    // Release the gift when the one actually sitting in the sleigh crosses the
    // middle of the screen. We read its real on-screen position, so the falling
    // gift starts exactly where the sleigh's gift is (no pop / teleport).
    const tick = () => {
      const el = sleighGiftRef.current;
      if (el && !released) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        if (cx >= window.innerWidth * 0.5) {
          released = true;
          const cy = r.top + r.height / 2;
          const s1 = Math.min(2.2, Math.max(1.4, window.innerWidth / 420));
          setDrop({
            "--x0": `${cx}px`,
            "--y0": `${cy}px`,
            "--s0": `${el.offsetWidth / 140}`,
            "--tx": `${window.innerWidth / 2}px`,
            "--ty": `${window.innerHeight * 0.68}px`,
            "--s1": `${s1}`,
          });
          setStage("falling");
          openTimer = setTimeout(() => setStage("opened"), 2200);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (openTimer) clearTimeout(openTimer);
    };
  }, []);

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 90 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 8,
        size: 2 + Math.random() * 7,
        opacity: 0.3 + Math.random() * 0.7,
      })),
    [],
  );

  const trees = useMemo(
    () =>
      [
        { left: -4, bottom: 2, scale: 0.55, z: 1, blur: 1.5, opacity: 0.75 },
        { left: 82, bottom: 3, scale: 0.6, z: 1, blur: 1.5, opacity: 0.8 },
        { left: 12, bottom: -2, scale: 0.95, z: 2, blur: 0, opacity: 1 },
        { left: 68, bottom: -4, scale: 1.05, z: 2, blur: 0, opacity: 1 },
        { left: 38, bottom: -6, scale: 0.7, z: 2, blur: 0.4, opacity: 0.95 },
      ],
    [],
  );

  return (
    <div className="christmas-scene">
      {/* Stars */}
      <div className="stars" aria-hidden />
      <div className="moon" aria-hidden />
      <div className="aurora" aria-hidden />

      {/* Snow */}
      <div className="snow" aria-hidden>
        {snowflakes.map((s) => (
          <span
            key={s.id}
            className="flake"
            style={{
              left: `${s.left}%`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
            }}
          />
        ))}
      </div>

      {/* Ground / hills */}
      <div className="ground" aria-hidden>
        <div className="hill hill-a" />
        <div className="hill hill-b" />
        {trees.map((t, i) => (
          <img
            key={i}
            src={xmasTree}
            alt=""
            className="tree-img"
            style={{
              left: `${t.left}%`,
              bottom: `${t.bottom}vh`,
              transform: `scale(${t.scale})`,
              zIndex: t.z,
              filter: t.blur ? `blur(${t.blur}px) brightness(0.85)` : "none",
              opacity: t.opacity,
            }}
          />
        ))}
      </div>

      {/* Santa's sleigh */}
      <div className="sleigh-track" aria-hidden>
        <div className="sleigh-mover">
          <div className="sleigh-arc">
            <div className="sleigh-bob">
              <img src={santaSleigh} alt="Santa's sleigh" className="sleigh-img" />
              {stage === "sky" && (
                <img
                  ref={sleighGiftRef}
                  src={giftClosed}
                  alt=""
                  className="sleigh-gift"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Falling gift */}
      {stage !== "sky" && (
        <div
          style={drop as React.CSSProperties}
          className={`gift-wrap ${stage === "falling" ? "is-falling" : "is-opened"}`}
        >
         <div className="gift-fall">
          <div className="gift-bounce">
          <div className="gift">
            <div className="gift-glow" aria-hidden />
            <img src={giftClosed} alt="" className="gift-img gift-img-closed" />
            <img src={giftOpen} alt="" className="gift-img gift-img-open" />
          </div>
          </div>
         </div>
        </div>
      )}

      {stage !== "sky" && (
        <div className={stage === "opened" ? "is-opened" : ""}>
          {/* Postcard revealed from box */}
          <div className="postcard" role="status" aria-live="polite">
              <div className="postcard-inner">
                <div className="postmark">✦ North Pole Post ✦</div>
                <h1 className="postcard-title">You get to help Santa!</h1>
                {message ? (
                  <p className="postcard-message">{message}</p>
                ) : (
                  <p className="postcard-message postcard-missing">
                    No gift found for this link.
                    <br />
                    <span className="mono">{guid}</span>
                  </p>
                )}
                <div className="postcard-signature">— With love, Santa</div>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}
