export interface NovelVolume {
  id: number;
  title: string;
  titleJa: string;
  description: string;
  epubFile: string;
}

export interface AnimeEpisode {
  id: number;
  title: string;
  titleJa: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: "official" | "fanart";
}

// === 小说卷 ===
// 封面自动从 epub 文件中提取，无需单独放置封面图
export const novels: NovelVolume[] = [
  {
    id: 1,
    title: "败犬女主太多了！ 第1卷",
    titleJa: "負けヒロインが多すぎる！ 1",
    description: "温水和彦的高中生活，因为一次偶然的邂逅而改变——",
    epubFile: "/novels/vol01.epub",
  },
  {
    id: 2,
    title: "败犬女主太多了！ 第2卷",
    titleJa: "負けヒロインが多すぎる！ 2",
    description: "八奈见杏菜的恋爱之路依然坎坷——",
    epubFile: "/novels/vol02.epub",
  },
  {
    id: 3,
    title: "败犬女主太多了！ 第3卷",
    titleJa: "負けヒロインが多すぎる！ 3",
    description: "烧盐柠檬的秘密——",
    epubFile: "/novels/vol03.epub",
  },
  {
    id: 4,
    title: "败犬女主太多了！ 第4卷",
    titleJa: "負けヒロインが多すぎる！ 4",
    description: "小鞠知花的夏日回忆——",
    epubFile: "/novels/vol04.epub",
  },
  {
    id: 5,
    title: "败犬女主太多了！ 第5卷",
    titleJa: "負けヒロインが多すぎる！ 5",
    description: "文化祭的风波——",
    epubFile: "/novels/vol05.epub",
  },
  {
    id: 6,
    title: "败犬女主太多了！ 第6卷",
    titleJa: "負けヒロインが多すぎる！ 6",
    description: "冬天的告白——",
    epubFile: "/novels/vol06.epub",
  },
  {
    id: 7,
    title: "败犬女主太多了！ 第7卷",
    titleJa: "負けヒロインが多すぎる！ 7",
    description: "新年的新开始——",
    epubFile: "/novels/vol07.epub",
  },
  {
    id: 8,
    title: "败犬女主太多了！ 第8卷",
    titleJa: "負けヒロインが多すぎる！ 8",
    description: "情人节的巧克力——",
    epubFile: "/novels/vol08.epub",
  },
  {
    id: 9,
    title: "败犬女主太多了！ 第9卷",
    titleJa: "負けヒロインが多すぎる！ 9",
    description: "毕业季的抉择——",
    epubFile: "/novels/vol09.epub",
  },
  {
    id: 10,
    title: "败犬女主太多了！ 第10卷",
    titleJa: "負けヒロインが多すぎる！ 10",
    description: "故事的终章——",
    epubFile: "/novels/vol10.epub",
  },
];

// === 番剧集 ===
// 请将视频缩略图放入 public/images/anime/ 目录
// 视频托管在 Cloudflare R2，请替换 videoUrl 为实际地址
export const episodes: AnimeEpisode[] = [
  { id: 1, title: "第1集", titleJa: "第1話", description: "青春的开始", thumbnail: "/images/anime/ep01.jpg", videoUrl: "https://your-r2-domain.com/ep01.mp4" },
  { id: 2, title: "第2集", titleJa: "第2話", description: "败犬的日常", thumbnail: "/images/anime/ep02.jpg", videoUrl: "https://your-r2-domain.com/ep02.mp4" },
  { id: 3, title: "第3集", titleJa: "第3話", description: "意想不到的相遇", thumbnail: "/images/anime/ep03.jpg", videoUrl: "https://your-r2-domain.com/ep03.mp4" },
  { id: 4, title: "第4集", titleJa: "第4話", description: "夏日祭典", thumbnail: "/images/anime/ep04.jpg", videoUrl: "https://your-r2-domain.com/ep04.mp4" },
  { id: 5, title: "第5集", titleJa: "第5話", description: "秘密的告白", thumbnail: "/images/anime/ep05.jpg", videoUrl: "https://your-r2-domain.com/ep05.mp4" },
  { id: 6, title: "第6集", titleJa: "第6話", description: "文化祭前夜", thumbnail: "/images/anime/ep06.jpg", videoUrl: "https://your-r2-domain.com/ep06.mp4" },
  { id: 7, title: "第7集", titleJa: "第7話", description: "心意交错", thumbnail: "/images/anime/ep07.jpg", videoUrl: "https://your-r2-domain.com/ep07.mp4" },
  { id: 8, title: "第8集", titleJa: "第8話", description: "冬日的温暖", thumbnail: "/images/anime/ep08.jpg", videoUrl: "https://your-r2-domain.com/ep08.mp4" },
  { id: 9, title: "第9集", titleJa: "第9話", description: "情人节物语", thumbnail: "/images/anime/ep09.jpg", videoUrl: "https://your-r2-domain.com/ep09.mp4" },
  { id: 10, title: "第10集", titleJa: "第10話", description: "毕业的季节", thumbnail: "/images/anime/ep10.jpg", videoUrl: "https://your-r2-domain.com/ep10.mp4" },
  { id: 11, title: "第11集", titleJa: "第11話", description: "各自的未来", thumbnail: "/images/anime/ep11.jpg", videoUrl: "https://your-r2-domain.com/ep11.mp4" },
  { id: 12, title: "第12集", titleJa: "第12話", description: "败犬的春天", thumbnail: "/images/anime/ep12.jpg", videoUrl: "https://your-r2-domain.com/ep12.mp4" },
];

// === 画廊图片 ===
// 请将图片放入 public/images/official/ 或 public/images/fanart/
export const galleryImages: GalleryImage[] = [
  // 官方图示例 — 请替换为实际文件名
  { id: 1, src: "/images/official/img01.jpg", alt: "官方插图 1", category: "official" },
  { id: 2, src: "/images/official/img02.jpg", alt: "官方插图 2", category: "official" },
  { id: 3, src: "/images/official/img03.jpg", alt: "官方插图 3", category: "official" },
  // 同人图示例
  { id: 101, src: "/images/fanart/img01.jpg", alt: "同人作品 1", category: "fanart" },
  { id: 102, src: "/images/fanart/img02.jpg", alt: "同人作品 2", category: "fanart" },
  { id: 103, src: "/images/fanart/img03.jpg", alt: "同人作品 3", category: "fanart" },
];
