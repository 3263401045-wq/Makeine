import { novels } from "@/data/content";
import NovelReaderClient from "./NovelReaderClient";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return novels.map((n) => ({ id: String(n.id) }));
}

export default async function NovelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const novel = novels.find((n) => n.id === Number(id));
  if (!novel) return notFound();

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col">
      {/* 顶栏 */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-pink/20">
        <h1 className="text-base font-bold text-pink">{novel.title}</h1>
        <a
          href={novel.epubFile}
          download
          className="px-3 py-1 text-sm rounded-lg bg-blue-light text-blue hover:bg-blue hover:text-white transition-colors"
        >
          下载 EPUB
        </a>
      </div>

      {/* 阅读器 */}
      <div className="flex-1 overflow-hidden">
        <NovelReaderClient epubUrl={novel.epubFile} bookId={String(novel.id)} />
      </div>
    </div>
  );
}
