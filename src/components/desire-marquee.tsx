import clsx from "clsx";

interface DesireMarqueeProps {
  text?: string;
  className?: string;
}

export function DesireMarquee({
  text = "Art. Desire. Image.",
  className = "",
}: DesireMarqueeProps) {
  const content = `${text} ✦ ${text} ✦ ${text} ✦`;

  return (
    <div className={clsx("relative overflow-hidden bg-admara-black py-6", className)}>
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-inner {
          animation: marquee 60s linear infinite;
          animation-play-state: running;
        }

        .marquee-inner:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-inner flex whitespace-nowrap">
        <div className="font-display text-2xl font-light italic text-admara-champagne/60 px-12">
          {content}
        </div>
        <div className="font-display text-2xl font-light italic text-admara-champagne/60 px-12">
          {content}
        </div>
      </div>
    </div>
  );
}
