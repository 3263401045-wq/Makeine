"use client";

import dynamic from "next/dynamic";

const EpubReader = dynamic(() => import("@/components/EpubReader"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full text-text-light">
      加载中...
    </div>
  ),
});

export default function NovelReaderClient({
  epubUrl,
  bookId,
}: {
  epubUrl: string;
  bookId: string;
}) {
  return <EpubReader url={epubUrl} bookId={bookId} />;
}
