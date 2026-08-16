"use client";

type Props = {
  title: string;
  description: string;
  embedUrl: string;
  current: number;
  total: number;
};

export default function VideoPlayer({
  title,
  description,
  embedUrl,
  current,
  total,
}: Props) {
  return (
    <div className="relative overflow-hidden rounded-[36px] border border-white/15 bg-[#0A0A0E] shadow-[0_40px_120px_rgba(0,0,0,.6)]">
      <div className="aspect-[16/8]">
        <iframe
          src={embedUrl}
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="h-full w-full"
        />
      </div>

      {/* Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      {/* Counter */}
      <div className="absolute right-8 top-8 rounded-full border border-white/20 bg-black/50 px-5 py-2 backdrop-blur-xl">
        <p className="text-[11px] tracking-[0.35em] text-white/90">
          {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </div>

      {/* Glass Card */}
      <div className="absolute bottom-8 left-8 max-w-md rounded-[28px] border border-white/20 bg-black/50 p-8 backdrop-blur-2xl">
        <p className="text-[11px] uppercase tracking-[0.4em] text-[#FF6B7A]">
          Display Home
        </p>

        <h3 className="mt-3 font-display text-4xl text-white">{title}</h3>

        <p className="mt-4 leading-7 text-white/80">{description}</p>

        <a
          href="#full-tour"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#A82236] to-[#FF6B7A] px-7 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(255,107,122,0.35)]"
        >
          Watch Full Tour
        </a>
      </div>
    </div>
  );
}