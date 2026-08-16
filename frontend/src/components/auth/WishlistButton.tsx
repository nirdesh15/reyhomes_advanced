"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

import { useWishlist, WishlistEntry } from "@/context/WishlistContext";

/** Navbar-matched brass accent */
export const WISHLIST_ACCENT = "#D8C7A4";

export default function WishlistButton({
  entry,
  className = "",
}: {
  entry: WishlistEntry;
  className?: string;
}) {
  const { isSaved, toggle } = useWishlist();
  const [busy, setBusy] = useState(false);
  const saved = isSaved(entry.kind, entry.id);

  return (
    <button
      type="button"
      disabled={busy}
      onClick={async (e) => {
        e.preventDefault();
        e.stopPropagation();
        setBusy(true);
        try {
          await toggle(entry);
        } finally {
          setBusy(false);
        }
      }}
      aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      className={`group inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 disabled:opacity-60
        ${
          saved
            ? "border-[#D8C7A4]/55 bg-[#D8C7A4]/15"
            : "border-white/20 bg-black/30 hover:border-[#D8C7A4]/55"
        }
        ${className}`}
    >
      <Heart
        size={16}
        className={
          saved
            ? "text-[#D8C7A4]"
            : "text-white/70 group-hover:text-[#D8C7A4]"
        }
        fill={saved ? WISHLIST_ACCENT : "none"}
        stroke={saved ? WISHLIST_ACCENT : "currentColor"}
        strokeWidth={1.8}
      />
    </button>
  );
}
