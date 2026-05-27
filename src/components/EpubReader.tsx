"use client";

import { useEffect, useRef, useState } from "react";
import ePub from "epubjs";

interface EpubReaderProps {
  url: string;
  bookId: string;
}

export default function EpubReader({ url, bookId }: EpubReaderProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<ReturnType<typeof ePub> | null>(null);
  const renditionRef = useRef<ReturnType<ReturnType<typeof ePub>["renderTo"]> | null>(null);
  const [currentLocation, setCurrentLocation] = useState("");
  const [toc, setToc] = useState<{ label: string; href: string }[]>([]);
  const [showToc, setShowToc] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!viewerRef.current) return;

    const book = ePub(url);
    bookRef.current = book;

    const rendition = book.renderTo(viewerRef.current, {
      width: "100%",
      height: "100%",
      spread: "none",
    });
    renditionRef.current = rendition;

    // 恢复阅读进度
    const savedCfi = localStorage.getItem(`epub-progress-${bookId}`);
    if (savedCfi) {
      rendition.display(savedCfi);
    } else {
      rendition.display();
    }

    // 加载目录
    book.loaded.navigation.then((nav) => {
      setToc(
        nav.toc.map((item: { label: string; href: string }) => ({
          label: item.label,
          href: item.href,
        }))
      );
    });

    // 保存阅读进度
    rendition.on("relocated", (location: { start: { cfi: string } }) => {
      if (location?.start?.cfi) {
        localStorage.setItem(`epub-progress-${bookId}`, location.start.cfi);
        setCurrentLocation(location.start.cfi);
      }
    });

    // 键盘翻页
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") rendition.prev();
      if (e.key === "ArrowRight") rendition.next();
    };
    document.addEventListener("keydown", handleKeyDown);

    book.open(url).catch(() => {
      setError("无法加载 EPUB 文件，请确认文件存在。");
    });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      book.destroy();
    };
  }, [url, bookId]);

  const goNext = () => renditionRef.current?.next();
  const goPrev = () => renditionRef.current?.prev();

  const goToChapter = (href: string) => {
    renditionRef.current?.display(href);
    setShowToc(false);
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-text-light">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* 工具栏 */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-pink/20">
        <button
          onClick={() => setShowToc(!showToc)}
          className="px-3 py-1 text-sm rounded-lg bg-pink-light text-pink hover:bg-pink hover:text-white transition-colors"
        >
          目录
        </button>
        <div className="flex gap-2">
          <button
            onClick={goPrev}
            className="px-3 py-1 text-sm rounded-lg bg-blue-light text-blue hover:bg-blue hover:text-white transition-colors"
          >
            上一页
          </button>
          <button
            onClick={goNext}
            className="px-3 py-1 text-sm rounded-lg bg-blue-light text-blue hover:bg-blue hover:text-white transition-colors"
          >
            下一页
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* 目录侧边栏 */}
        {showToc && (
          <div className="w-64 border-r border-pink/20 bg-white overflow-y-auto shrink-0">
            <div className="p-3">
              <h3 className="text-sm font-bold text-pink mb-2">目录</h3>
              {toc.map((item, i) => (
                <button
                  key={i}
                  onClick={() => goToChapter(item.href)}
                  className="block w-full text-left px-2 py-1.5 text-sm text-text-light hover:bg-pink-light hover:text-pink rounded transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 阅读区域 */}
        <div ref={viewerRef} className="flex-1 bg-white" />
      </div>
    </div>
  );
}
