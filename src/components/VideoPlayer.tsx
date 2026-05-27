"use client";

import { useRef } from "react";

interface VideoPlayerProps {
  src: string;
  title: string;
}

export default function VideoPlayer({ src, title }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="w-full">
      <div className="relative bg-black rounded-2xl overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          src={src}
          controls
          className="w-full aspect-video"
          preload="metadata"
        >
          你的浏览器不支持视频播放。
        </video>
      </div>
      <h2 className="mt-3 text-lg font-bold text-text">{title}</h2>
    </div>
  );
}
