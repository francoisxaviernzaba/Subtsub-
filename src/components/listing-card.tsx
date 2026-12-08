"use client";

import { ExternalLink, Eye, Users } from "lucide-react";

type Listing = {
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

export function ListingCard({ listing }: { listing: Listing }) {
  const isVideo = listing.type === "VIDEO_VIEW";
  const image = listing.thumbnailUrl || listing.owner.youtubeChannel?.thumbnailUrl || listing.owner.image;
  const creator = listing.owner.youtubeChannel?.title || listing.owner.name || "Creator";
  const href = isVideo && listing.youtubeVideoId
    ? `https://www.youtube.com/watch?v=${listing.youtubeVideoId}`
    : listing.youtubeChannelId
      ? `https://www.youtube.com/channel/${listing.youtubeChannelId}`
      : null;

  return (
    <article className="card overflow-hidden">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          className="w-full object-cover"
          style={{ aspectRatio: isVideo ? "16/9" : "4/3" }}
        />
      ) : (
        <div className="w-full bg-[rgb(var(--border))]" style={{ aspectRatio: "4/3" }} />
      )}
      <div className="p-3">
        <div className="flex items-center gap-2 text-xs text-ink-500">
          {isVideo ? <Eye size={14} /> : <Users size={14} />}
          <span>{isVideo ? "Video listing" : "Creator listing"}</span>
        </div>
        <h3 className="mt-2 font-semibold line-clamp-2">{listing.title}</h3>
        <p className="mt-1 text-xs text-ink-500 truncate">{creator}</p>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline w-full mt-3"
          >
            View on YouTube <ExternalLink size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
