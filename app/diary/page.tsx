import Link from "next/link";

export default function DiaryPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16">
      <div className="mx-auto max-w-3xl">
        {/* 返回网站首页 */}
        <Link
          href="/"
          className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          ← 返回首页
        </Link>

        {/* 页面标题 */}
        <h1 className="mt-10 text-4xl font-bold tracking-tight text-zinc-900">
          旅途笔记
        </h1>

        <p className="mt-4 text-lg leading-8 text-zinc-600">
          记录旅途中的见闻、思考与日常片段。
        </p>

        {/* 日记列表 */}
        <div className="mt-12 space-y-5">
          {/* 第一篇日记 */}
          <Link
            href="/diary/about-my-life"
            className="block rounded-2xl border border-zinc-200 bg-white p-8 transition hover:border-zinc-500 hover:shadow-sm"
          >
            <p className="text-sm text-zinc-500">
              2026年8月4日
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-zinc-900">
              关于我的生活
            </h2>

            <p className="mt-4 leading-7 text-zinc-600">
              生活感受。
            </p>
          </Link>

          {/* 第二篇日记 */}
          <Link
            href="/diary/thinking-life"
            className="block rounded-2xl border border-zinc-200 bg-white p-8 transition hover:border-zinc-500 hover:shadow-sm"
          >
            <p className="text-sm text-zinc-500">
              2026年8月5日
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-zinc-900">
              对生活的一些思考
            </h2>

            <p className="mt-4 leading-7 text-zinc-600">
              记录我对生活、学习和未来方向的一些思考。
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}