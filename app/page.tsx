export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium text-zinc-500">
          欢迎来到
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-zinc-900">
          我的个人网站
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-600">
          这里将记录我的日常笔记、技术学习、经济理解和项目成果。
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="/diary"
            className="rounded-full border border-zinc-900 bg-white px-6 py-3 text-zinc-900 transition-colors hover:bg-zinc-100"
          >
            旅途笔记
          </a>

          <a
            href="/technology"
            className="rounded-full border border-zinc-900 bg-white px-6 py-3 text-zinc-900 transition-colors hover:bg-zinc-100"
          >
            技术学习
          </a>

          <a
            href="/economic"
            className="rounded-full border border-zinc-900 bg-white px-6 py-3 text-zinc-900 transition-colors hover:bg-zinc-100"
          >
            经济理解
          </a>

          <a
            href="/projects"
            className="rounded-full border border-zinc-900 bg-white px-6 py-3 text-zinc-900 transition-colors hover:bg-zinc-100"
          >
            项目成果
          </a>
        </div>

      </div>
    </main>
  );
}