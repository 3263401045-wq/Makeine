"use client";

import Link from "next/link";
import { novels } from "@/data/content";
import NovelCard from "@/components/NovelCard";

export default function NovelsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-pink">小说</h1>
        <p className="text-sm text-text-light mt-1">負けヒロインが多すぎる！ — 全10卷</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {novels.map((novel) => (
          <Link
            key={novel.id}
            href={`/novels/${novel.id}`}
            className="group block bg-white rounded-xl border border-pink/10 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <NovelCard epubFile={novel.epubFile} title={novel.title} />
            <div className="p-3">
              <h3 className="text-sm font-bold text-text group-hover:text-pink transition-colors line-clamp-2">
                {novel.title}
              </h3>
              <p className="text-xs text-text-light mt-1 line-clamp-2">
                {novel.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
