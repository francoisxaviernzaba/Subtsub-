"use client";

import { useEffect, useState } from "react";
import { Loader2, Eye, Users } from "lucide-react";
import { ListingCard } from "./listing-card";

type Listing = {
  id: string;
  type: "VIDEO_VIEW" | "SUBSCRIBER";
  title: string;
  thumbnailUrl: string | null;
  youtubeVideoId: string | null;
  youtubeChannelId: string | null;
  owner: {
    name: string | null;
    image: string | null;
    youtubeChannel: { thumbnailUrl: string | null; title: string | null; handle: string | null } | null;
  };
};

export function DiscoverGrid() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchListings(cursor?: string) {
    setLoading(true);
    const params = new URLSearchParams();
    setError(null);
    params.set("take", "50");
    params.set("type", "ALL");
    if (cursor) params.set("cursor", cursor);
    try {
      const response = await fetch(`/api/discover?${params.toString()}`);
      const result = await response.json();
      if (!response.ok) {
        setError(result?.error?.message || "Could not load listings.");
        return;
      }
      setListings((current) => cursor ? [...current, ...result.items] : result.items);
      setNextCursor(result.nextCursor);
    } catch {
      setError("Could not load listings. Check your connection and try again.");
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  }

  useEffect(() => {
    void fetchListings();
  }, []);

  const videos = listings.filter((listing) => listing.type === "VIDEO_VIEW");
  const channels = listings.filter((listing) => listing.type === "SUBSCRIBER");

  if (initialLoad) {
    return (
      <div className="flex justify-center py-16"><Loader2 className="animate-spin" size={24} /></div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <div className="flex items-center gap-2 mb-3">
          <div className="size-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 grid place-items-center text-white shadow-glow">
            <Eye size={16} />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold">Video listings</h2>
            <p className="text-xs text-ink-500">Browse videos shared by creators</p>
          </div>
          {videos.length > 0 && <div className="ml-auto chip">{videos.length} listed</div>}
        </div>
        {videos.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-sm text-ink-500">No videos listed yet.</p>
          </div>
        ) : (
          <div className="masonry">
            {videos.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center gap-2 mb-3">
          <div className="size-8 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 grid place-items-center text-white shadow-glow">
            <Users size={16} />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold">Creator listings</h2>
            <p className="text-xs text-ink-500">Visit channels you find interesting; interactions are entirely voluntary.</p>
          </div>
          {channels.length > 0 && <div className="ml-auto chip">{channels.length} listed</div>}
        </div>
        {channels.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-sm text-ink-500">No creators listed yet.</p>
          </div>
        ) : (
          <div className="masonry">
            {channels.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>
      {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
      {nextCursor && (
        <div className="text-center">
          <button onClick={() => void fetchListings(nextCursor)} disabled={loading} className="btn btn-outline">
            {loading ? <Loader2 size={14} className="animate-spin" /> : null}
            Load more listings
          </button>
        </div>
      )}
      <p className="text-center text-xs text-ink-500">Listings are for discovery only. Sub2Sub does not pay for or guarantee views, subscribers, likes, or other engagement.</p>
    </div>
  );
}
