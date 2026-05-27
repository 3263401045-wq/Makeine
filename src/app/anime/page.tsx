"use client";

import Link from "next/link";
import { episodes } from "@/data/content";

export default function AnimePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-blue">番剧</h1>
        <p className="text-sm text-text-light mt-1">
          負けヒロインが多すぎる！ — 全12集
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {episodes.map((ep) => (
          <Link
            key={ep.id}
            href={`/anime/${ep.id}`}
            className="group block bg-white rounded-xl border border-blue/10 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <div className="relative aspect-video bg-blue-light flex items-center justify-center">
              <img
                src={ep.thumbnail}
                alt={ep.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              {/* 播放按钮 */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-blue ml-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-3">
              <h3 className="text-sm font-bold text-text group-hover:text-blue transition-colors">
                {ep.title}
              </h3>
              <p className="text-xs text-text-light mt-1">{ep.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
