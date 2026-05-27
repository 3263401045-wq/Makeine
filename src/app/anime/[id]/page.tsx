import { episodes } from "@/data/content";
import VideoPlayer from "@/components/VideoPlayer";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return episodes.map((ep) => ({ id: String(ep.id) }));
}

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const episode = episodes.find((ep) => ep.id === Number(id));
  if (!episode) return notFound();

  const prevEp = episodes.find((ep) => ep.id === episode.id - 1);
  const nextEp = episodes.find((ep) => ep.id === episode.id + 1);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <VideoPlayer src={episode.videoUrl} title={`${episode.title} — ${episode.description}`} />

      {/* 集数导航 */}
      <div className="flex items-center justify-between mt-6">
        {prevEp ? (
          <Link
            href={`/anime/${prevEp.id}`}
            className="px-4 py-2 text-sm rounded-lg bg-blue-light text-blue hover:bg-blue hover:text-white transition-colors"
          >
            ← {prevEp.title}
          </Link>
        ) : (
          <div />
        )}
        <Link
          href="/anime"
          className="px-4 py-2 text-sm rounded-lg bg-pink-light text-pink hover:bg-pink hover:text-white transition-colors"
        >
          返回列表
        </Link>
        {nextEp ? (
          <Link
            href={`/anime/${nextEp.id}`}
            className="px-4 py-2 text-sm rounded-lg bg-blue-light text-blue hover:bg-blue hover:text-white transition-colors"
          >
            {nextEp.title} →
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
