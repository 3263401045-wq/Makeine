"use client";

import { useState } from "react";
import { galleryImages } from "@/data/content";
import GalleryGrid from "@/components/GalleryGrid";

type Category = "all" | "official" | "fanart";

const tabs: { key: Category; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "official", label: "官方图" },
  { key: "fanart", label: "同人图" },
];

export default function GalleryPage() {
  const [category, setCategory] = useState<Category>("all");

  const filtered =
    category === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === category);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-pink">画廊</h1>
        <p className="text-sm text-text-light mt-1">官方插图与精选同人作品</p>
      </div>

      {/* 分类标签 */}
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setCategory(tab.key)}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              category === tab.key
                ? "bg-pink text-white"
                : "bg-pink-light text-pink hover:bg-pink/20"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <GalleryGrid images={filtered} />
      ) : (
        <div className="text-center text-text-light py-20">
          <p>暂无图片，请将图片放入 public/images/ 目录</p>
        </div>
      )}
    </div>
  );
}
