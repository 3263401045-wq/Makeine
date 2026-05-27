"use client";

import { useEffect, useState } from "react";
import ePub from "epubjs";

interface NovelCardProps {
  epubFile: string;
  title: string;
}

export default function NovelCard({ epubFile, title }: NovelCardProps) {
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let revoked = false;
    const book = ePub(epubFile);

    book.ready.then(() => {
      return book.coverUrl();
    }).then((url) => {
      if (!revoked && url) {
        setCoverUrl(url);
      } else {
        setFailed(true);
      }
    }).catch(() => {
      setFailed(true);
    });

    return () => {
      revoked = true;
      book.destroy();
    };
  }, [epubFile]);

  if (failed || coverUrl === null) {
    return (
      <div className="aspect-[3/4] bg-pink-light flex items-center justify-center">
        <span className="text-pink text-sm">{coverUrl === null ? "加载中..." : "封面"}</span>
      </div>
    );
  }

  return (
    <div className="aspect-[3/4] bg-pink-light">
      <img src={coverUrl} alt={title} className="w-full h-full object-cover" />
    </div>
  );
}
