import Link from "next/link";

const sections = [
  {
    href: "/novels",
    title: "小说",
    titleJa: "小説",
    description: "在线阅读轻小说全10卷，支持翻页与进度记忆",
    color: "bg-pink-light",
    hoverColor: "hover:bg-pink",
    borderColor: "border-pink/30",
  },
  {
    href: "/anime",
    title: "番剧",
    titleJa: "アニメ",
    description: "在线观看全12集动画",
    color: "bg-blue-light",
    hoverColor: "hover:bg-blue",
    borderColor: "border-blue/30",
  },
  {
    href: "/gallery",
    title: "画廊",
    titleJa: "ギャラリー",
    description: "官方插图与精选同人作品",
    color: "bg-pink-light",
    hoverColor: "hover:bg-pink",
    borderColor: "border-pink/30",
  },
];

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-pink mb-3">
          败犬女主太多了
        </h1>
        <p className="text-lg text-text-light mb-1">
          負けヒロインが多すぎる！
        </p>
        <p className="text-sm text-text-light mt-4 max-w-lg mx-auto">
          那些在恋爱中败下阵来的女孩们，她们的故事同样闪闪发光。
          这里收录了小说、动画与精美插图，献给每一位喜欢这部作品的你。
        </p>
      </div>

      {/* 导航卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className={`group block p-8 rounded-2xl border ${section.borderColor} ${section.color} ${section.hoverColor} hover:text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
          >
            <h2 className="text-2xl font-bold mb-1">{section.title}</h2>
            <p className="text-sm opacity-70 mb-4">{section.titleJa}</p>
            <p className="text-sm group-hover:text-white/90">
              {section.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
