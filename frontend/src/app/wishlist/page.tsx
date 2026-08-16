"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";

import EmptyWishlist from "@/components/home/wishlist/EmptyWishlist";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const { items, remove, loading } = useWishlist();
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen bg-[#0C2A44] pt-[150px] pb-24">
      {/* Soft oceanic glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(55% 45% at 10% 15%, rgba(40,120,180,0.15) 0%, transparent 55%), radial-gradient(50% 40% at 90% 80%, rgba(216,199,164,0.10) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D8C7A4]" />
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#D8C7A4]">
            {user ? "Synced to your account" : "Saved on this device"}
          </p>
        </div>

        <h1 className="mb-2 font-display text-5xl font-light tracking-tight text-[#F5F0E6]">
          Your Wishlist
        </h1>

        <p className="mb-12 text-white/50">
          {user
            ? "These are synced to your ReyHomes account."
            : "Sign in to save your wishlist across devices."}{" "}
          {!user && (
            <Link
              href="/login"
              className="text-[#D8C7A4] transition-colors hover:text-[#F5F0E6]"
            >
              Sign in →
            </Link>
          )}
        </p>

        {loading ? (
          <p className="text-white/40">Loading your saved properties…</p>
        ) : items.length === 0 ? (
          <EmptyWishlist />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={`${item.kind}-${item.id}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-1 hover:border-[#D8C7A4]/25 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)]"
              >
                <Link
                  href={
                    item.kind === "design"
                      ? `/home-designs/${item.slug}`
                      : `/home-land/${item.slug}`
                  }
                >
                  <div className="relative h-56 w-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                    <span className="absolute left-3 top-3 rounded-full bg-[#0A1628]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D8C7A4]">
                      {item.kind === "design" ? "Home Design" : "Home & Land"}
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => remove(item)}
                  aria-label="Remove from wishlist"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/70 transition-colors hover:border-[#D8C7A4]/50 hover:text-[#D8C7A4]"
                >
                  <Trash2 size={15} />
                </button>

                <div className="p-5">
                  <h3 className="mb-1 font-display text-lg font-light text-[#F5F0E6]">
                    {item.name}
                  </h3>
                  <p className="text-sm font-medium text-[#D8C7A4]">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}