"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, Loader2, Plus, Users, Video } from "lucide-react";
import { toast } from "./toast";
import { timeAgo } from "@/lib/utils";

type YouTubeChannel = {
  id: string;
  youtubeId: string;
  title: string;
  handle: string | null;
  thumbnailUrl: string | null;
};

type Listing = {
  id: string;
  type: "VIDEO_VIEW" | "SUBSCRIBER";
  status: string;
  title: string;
  createdAt: string;
  youtubeVideoId: string | null;
  youtubeChannelId: string | null;
  thumbnailUrl: string | null;
};

type VideoPreview = {
  id: string;
  title: string;
  thumbnail: string | null;
  channelTitle: string | null;
};

export function BoostClient({
  connected,
  youtube,
  listings,
}: {
  connected: boolean;
  youtube: YouTubeChannel | null;
  listings: Listing[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"video" | "channel">("video");
  const [videoUrl, setVideoUrl] = useState("");
  const [preview, setPreview] = useState<VideoPreview | null>(null);
  const [checkingVideo, setCheckingVideo] = useState(false);
  const [creating, setCreating] = useState(false);
  const [busyListingId, setBusyListingId] = useState<string | null>(null);

  const channelListingExists = listings.some(
    (listing) => listing.type === "SUBSCRIBER" && ["ACTIVE", "PAUSED"].includes(listing.status),
  );

  async function checkVideo() {
    setCheckingVideo(true);
    setPreview(null);
    try {
      const response = await fetch("/api/youtube/lookup-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: videoUrl }),
      });
      const result = await response.json();
      if (!response.ok) {
        toast({ title: "Video not found", description: result?.error?.message || "Check the URL and try again.", variant: "error" });
        return;
      }
      setPreview({
        id: result.video.id,
        title: result.video.title,
        thumbnail: result.video.thumbnail || null,
        channelTitle: result.video.channelTitle || null,
      });
    } catch {
      toast({ title: "Could not check video", description: "Check your connection and try again.", variant: "error" });
    } finally {
      setCheckingVideo(false);
    }
  }

  async function createVideoListing() {
    if (!preview) return;
    setCreating(true);
    try {
      const response = await fetch("/api/campaigns/video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoUrl }),
      });
      const result = await response.json();
      if (!response.ok) {
        toast({ title: "Could not create listing", description: result?.error?.message || "Please try again.", variant: "error" });
        return;
      }
      toast({ title: "Video listed", description: "Your free listing is now available in Discover." });
      setVideoUrl("");
      setPreview(null);
      router.refresh();
    } catch {
      toast({ title: "Could not create listing", description: "Check your connection and try again.", variant: "error" });
    } finally {
      setCreating(false);
    }
  }

  async function createChannelListing() {
    if (!youtube || channelListingExists) return;
    setCreating(true);
    try {
      const response = await fetch("/api/campaigns/subscriber", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetChannelId: youtube.youtubeId }),
      });
      const result = await response.json();
      if (!response.ok) {
        toast({ title: "Could not list channel", description: result?.error?.message || "Please try again.", variant: "error" });
        return;
      }
      toast({ title: "Channel listed", description: "Your free listing is now available in Discover." });
      router.refresh();
    } catch {
      toast({ title: "Could not list channel", description: "Check your connection and try again.", variant: "error" });
    } finally {
      setCreating(false);
    }
  }

  async function updateListingStatus(listing: Listing, status: "ACTIVE" | "PAUSED" | "CANCELLED") {
    setBusyListingId(listing.id);
    try {
      const response = await fetch(`/api/campaigns/${listing.id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json();
      if (!response.ok) {
        toast({ title: "Could not update listing", description: result?.error?.message || "Please try again.", variant: "error" });
        return;
      }
      toast({ title: status === "CANCELLED" ? "Listing removed" : "Listing updated" });
      router.refresh();
    } catch {
      toast({ title: "Could not update listing", description: "Check your connection and try again.", variant: "error" });
    } finally {
      setBusyListingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <section className="card overflow-hidden">
        <div className="flex border-b border-[rgb(var(--border))]">
          <button
            type="button"
            className={`flex-1 px-4 py-3 text-sm font-semibold ${activeTab === "video" ? "text-primary border-b-2 border-primary" : "text-ink-500"}`}
            onClick={() => setActiveTab("video")}
          >
            <span className="inline-flex items-center gap-2"><Video size={16} /> Video</span>
          </button>
          <button
            type="button"
            className={`flex-1 px-4 py-3 text-sm font-semibold ${activeTab === "channel" ? "text-primary border-b-2 border-primary" : "text-ink-500"}`}
            onClick={() => setActiveTab("channel")}
          >
            <span className="inline-flex items-center gap-2"><Users size={16} /> Channel</span>
          </button>
        </div>
        <div className="p-4 sm:p-6">
          {activeTab === "video" ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold">List a YouTube video</h2>
                <p className="text-sm text-ink-500">Share a public video for free. Listing it does not buy or guarantee views.</p>
              </div>
              {!connected && (
                <p className="rounded-xl border border-[rgb(var(--border))] p-3 text-sm text-ink-500">
                  Connect your YouTube channel in Settings before listing one of your videos.
                </p>
              )}
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  className="input flex-1"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={videoUrl}
                  onChange={(event) => {
                    setVideoUrl(event.target.value);
                    setPreview(null);
                  }}
                />
                <button type="button" className="btn btn-outline" onClick={() => void checkVideo()} disabled={!connected || !videoUrl.trim() || checkingVideo}>
                  {checkingVideo ? <Loader2 className="animate-spin" size={16} /> : "Check video"}
                </button>
              </div>
              {preview && (
                <div className="flex flex-col sm:flex-row gap-4 rounded-xl border border-[rgb(var(--border))] p-3">
                  {preview.thumbnail && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={preview.thumbnail} alt="" className="w-full sm:w-40 rounded-lg object-cover" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{preview.title}</p>
                    <p className="mt-1 text-sm text-ink-500">{preview.channelTitle}</p>
                    <button type="button" className="btn btn-primary mt-3" onClick={() => void createVideoListing()} disabled={creating}>
                      {creating ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
                      List for free
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold">List your channel</h2>
                <p className="text-sm text-ink-500">Share your connected YouTube channel in the free creator directory.</p>
              </div>
              {!connected || !youtube ? (
                <div className="rounded-xl border border-[rgb(var(--border))] p-4">
                  <p className="text-sm text-ink-500">Connect a YouTube channel in your profile before listing it.</p>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-[rgb(var(--border))] p-3">
                  {youtube.thumbnailUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={youtube.thumbnailUrl} alt="" className="size-14 rounded-full object-cover" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold truncate">{youtube.title}</p>
                    {youtube.handle && <p className="text-sm text-ink-500">{youtube.handle}</p>}
                  </div>
                  <button type="button" className="btn btn-primary" onClick={() => void createChannelListing()} disabled={creating || channelListingExists}>
                    {creating ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
                    {channelListingExists ? "Already listed" : "List for free"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-bold">Your listings</h2>
          <p className="text-sm text-ink-500">Pause a listing to hide it, or remove it when you no longer want it shown.</p>
        </div>
        {listings.length === 0 ? (
          <div className="card p-6 text-center text-sm text-ink-500">You have not created any listings yet.</div>
        ) : (
          <div className="space-y-3">
            {listings.map((listing) => {
              const isVideo = listing.type === "VIDEO_VIEW";
              const href = isVideo && listing.youtubeVideoId
                ? `https://www.youtube.com/watch?v=${listing.youtubeVideoId}`
                : listing.youtubeChannelId
                  ? `https://www.youtube.com/channel/${listing.youtubeChannelId}`
                  : null;
              const busy = busyListingId === listing.id;
              return (
                <article key={listing.id} className="card flex flex-col sm:flex-row sm:items-center gap-3 p-4">
                  <div className="size-10 shrink-0 rounded-xl bg-[rgb(var(--border))] grid place-items-center">
                    {isVideo ? <Video size={18} /> : <Users size={18} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold truncate">{listing.title}</p>
                    <p className="text-xs text-ink-500">{isVideo ? "Video" : "Channel"} · {listing.status.toLowerCase()} · listed {timeAgo(listing.createdAt)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {href && (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                        <ExternalLink size={14} /> Open
                      </a>
                    )}
                    {listing.status === "ACTIVE" && (
                      <button type="button" className="btn btn-outline" disabled={busy} onClick={() => void updateListingStatus(listing, "PAUSED")}>
                        {busy ? <Loader2 className="animate-spin" size={14} /> : "Pause"}
                      </button>
                    )}
                    {listing.status === "PAUSED" && (
                      <button type="button" className="btn btn-outline" disabled={busy} onClick={() => void updateListingStatus(listing, "ACTIVE")}>
                        {busy ? <Loader2 className="animate-spin" size={14} /> : "Publish"}
                      </button>
                    )}
                    {["ACTIVE", "PAUSED"].includes(listing.status) && (
                      <button type="button" className="btn btn-outline text-rose-600" disabled={busy} onClick={() => void updateListingStatus(listing, "CANCELLED")}>
                        Remove
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
