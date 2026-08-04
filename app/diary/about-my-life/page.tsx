"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const scheduleItems = [
  {
    days: "周一至周五",
    time: "07:30—09:00",
    period: "早上",
    task: "经济学知识",
    description: "系统学习经济学知识，整理重要概念和学习笔记。",
  },
  {
    days: "周一至周五",
    time: "09:00—19:00",
    period: "白天",
    task: "上班与工作",
    description: "完成当天的工作任务，此外，将工作内容整理为技术博客，尽量节约时间，最大限度将学到的技能应用于构建平台，尽量多学对未来有用的内容。",
  },
  {
    days: "周一至周五",
    time: "20:00—22:30",
    period: "晚上",
    task: "公务员考试",
    description: "学习资料分析、数量关系、申论等公务员考试内容。",
  },
  {
    days: "周六、周日",
    time: "09:00—18:00",
    period: "白天",
    task: "公务员考试",
    description: "集中进行公务员考试学习、刷题和错题复盘。",
  },
  {
    days: "周六、周日",
    time: "19:00—20:00",
    period: "傍晚",
    task: "经济学知识",
    description: "学习一小时经济学，回顾本周知识并补充笔记。",
  },
  {
    days: "周六、周日",
    time: "19:00—睡前",
    period: "晚上",
    task: "平台与计算机",
    description: "继续建设个人平台，同时补充编程和计算机知识。",
  },
];

export default function AboutMyLifePage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16">
      {/* 控制文章宽度并让文章居中 */}
      <article className="mx-auto max-w-3xl">
        {/* 返回日记列表 */}
        <Link
          href="/diary"
          className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          ← 返回日记列表
        </Link>

        {/* 文章顶部 */}
        <header className="mt-10">
          <p className="text-sm text-zinc-500">2026年8月4日</p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900">
            关于我的生活
          </h1>

        </header>

        {/* 文章正文 */}
        <div className="mt-12 space-y-10">
          {/* 第一部分正文 */}
          <section>
            <h2 className="text-2xl font-semibold text-zinc-900">
              关于博士退学
            </h2>

            <p className="mt-4 leading-8 text-zinc-700">
                  本来已经想通的事情，时常又想起来，非常不甘心。但是回想从博士一年级开始到现在提出过6次退学，再加上现如今
                博士五年级，博士论文依旧一章没写，博士一定不可能毕业了。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                不甘心在于博士期间产出了三片半成果，发表了组内第一篇顶刊，自己联系人经历一年拿到社科院珍藏固本史料，结果是到现在
                博士论文一章没写，写成的文章也都和博士论文无关。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                时常在想阴劫为什么要这么为难我，看不上我，我可以走，也提出多次退学，但是不同意；不同意还不好好管，瞎点方向，经常性
                让我做内容，然后就不认可，内容废掉，博士四年换了七八个方向。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                然而再可惜也没办法，也和阴劫对骂过，讲理过，但是结局依旧是这样。有些事情要承认他的存在，即使不希望承认，但是做事情如果一直考虑沉默成本
                最后只能让事情越做越糟糕，时间也浪费了。
            </p>

          </section>

          {/* 第二部分正文 */}
          <section>
            <h2 className="text-2xl font-semibold text-zinc-900">
              人生充满不确定性和意外风险
            </h2>

            <p className="mt-4 leading-8 text-zinc-700">
              最近看到了很多让人唏嘘的事情。比如皱市明亏掉两亿存款后又负债两亿，从此闷在房间里不出门只靠打游戏排解；有人中年前混的风生水起，中年投资失败、
              成为老赖，此后靠着打零工还债；有人在私企做了一辈子HR，结果54岁失业，外加投资失败身上存款仅剩下三四万，投了数百份简历无人问津，膝下无儿无女；
              有人清华硕士毕业，大厂离职三年找不到工作，性格大变，闷在家里不出门。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                人生充满不确定性，现在想起来可能因为自己还年轻，经历的事情太少，所以博士这件事情过于看重，觉着只有拿到了这张毕业证，才能找到工作，混下去，人生才能成功。
                事实上，现在想来，人生不确定性太大，多少人在大厂年薪百万，贷款买房买车，结果房价下跌，外加失业，人生境遇骤降。所以，博士退学影响过大，可能源于经历的太少吧。
            </p>
          </section>

          {/* 第三部分正文 */}
          <section>
            <h2 className="text-2xl font-semibold text-zinc-900">
              博士期间带给我的变化
            </h2>

            <p className="mt-4 leading-8 text-zinc-700">
                读博士前，思想其实非常不成熟。对于人生路、行业情况都不明确。甚至于做一件事情前都不知道深入调研，做事情的逻辑都不清晰；
                计算机也是掌握的一知半解；就更不要说经济学的知识。读博期间，看了近千篇文献，强化了对研究的理解、系统学习了宏微观经济学内容、
                掌握了计算机技能，给自己赚来了一次换行业的机会。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                此外，阴劫一直在pua我，人身攻击，但是博士三年级发表了组内第一篇顶刊，打了他的脸，也给自己长了自信。
            </p>
          </section>

          {/* 插图部分 */}
          {/* <figure>
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <Image
                src="/images/about-my-life.jpg"
                alt="记录日常生活的一张照片"
                width={1200}
                height={800}
                className="h-auto w-full object-cover"
              />
            </div>

            <figcaption className="mt-3 text-center text-sm text-zinc-500">
              一张普通的生活照片，也记录着当时的心情。
            </figcaption>
          </figure> */}

          {/* 第三部分正文 */}
          <section>
            <h2 className="text-2xl font-semibold text-zinc-900">
              对未来的一些想法
            </h2>

            <p className="mt-4 leading-8 text-zinc-700">
              想起来，其实除了一张毕业证外，我已经具备了一个博士应有的能力，相比于普通的硕士或者硕士时期的自己都有了质的飞跃。
              东隅已逝，桑榆非晚。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                然而，大城市还是看重学历和专业、年龄和工作经验的，目前来看这几方面我都不占优势。理性来看，一方面，尽早退学，再给自己一次机会去大城市闯荡，
                把计算机技能夯实，为未来开拓副业做准备。这一过程，要伴随着做一个城市分析平台以及其他的产品的综合作品集，方便日后工作用到。
            </p>
            
            <p className="mt-4 leading-8 text-zinc-700">
                另一方面，要每天拿出1小时，补充经济学知识，了解时事政治，这是以后立足社会的立身之本。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                最后，前三年，每天至少应该拿出3小时，双休日至少每天6小时，来备考公务员，后期如果题型掌握熟练了当然可以减量。这样在30岁至35岁之间我想每年都去考试，
                虽然考上了也不一定去，但是如果35后要被裁员或者感觉混不下去了，就在34岁左右直接考回白山。上岸公务员后，人生开启下一阶段就是公务员和副业的模式。
            </p>

            <p className="mt-4 leading-8 text-zinc-700">
                
            </p>

          </section>

          <section>
            {/* 表格标题 */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6 }}
            >
                <p className="text-sm font-medium text-zinc-500">
                WEEKLY SCHEDULE
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
                每周时间安排
                </h2>

                <p className="mt-3 leading-7 text-zinc-600">
                工作日以工作和稳定学习为主，周末则集中准备公务员考试，
                同时继续学习经济学和计算机知识。
                </p>
            </motion.div>

            {/* 整个动画表格 */}
            <motion.div
                className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7 }}
            >
                {/* 手机屏幕过窄时允许左右滑动 */}
                <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    {/* 表头 */}
                    <thead className="bg-zinc-100">
                    <tr>
                        <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-zinc-700">
                        日期
                        </th>

                        <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-zinc-700">
                        时间
                        </th>

                        <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-zinc-700">
                        时段
                        </th>

                        <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-zinc-700">
                        主要任务
                        </th>

                        <th className="min-w-72 px-5 py-4 text-sm font-semibold text-zinc-700">
                        具体安排
                        </th>
                    </tr>
                    </thead>

                    {/* 表格正文 */}
                    <motion.tbody
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        hidden: {},
                        visible: {
                        transition: {
                            staggerChildren: 0.12,
                        },
                        },
                    }}
                    >
                    {scheduleItems.map((item, index) => (
                        <motion.tr
                        key={`${item.days}-${item.time}`}
                        className="border-t border-zinc-200"
                        variants={{
                            hidden: {
                            opacity: 0,
                            x: index % 2 === 0 ? -30 : 30,
                            },
                            visible: {
                            opacity: 1,
                            x: 0,
                            transition: {
                                duration: 0.5,
                            },
                            },
                        }}
                        whileHover={{
                            x: 5,
                            scale: 1.005,
                            backgroundColor: "rgba(244, 244, 245, 1)",
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 250,
                            damping: 22,
                        }}
                        >
                        {/* 日期 */}
                        <td className="whitespace-nowrap px-5 py-5 align-top">
                            <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700">
                            {item.days}
                            </span>
                        </td>

                        {/* 时间 */}
                        <td className="whitespace-nowrap px-5 py-5 align-top text-sm font-medium text-zinc-900">
                            {item.time}
                        </td>

                        {/* 时段 */}
                        <td className="whitespace-nowrap px-5 py-5 align-top text-sm text-zinc-600">
                            {item.period}
                        </td>

                        {/* 主要任务 */}
                        <td className="whitespace-nowrap px-5 py-5 align-top font-semibold text-zinc-900">
                            {item.task}
                        </td>

                        {/* 具体内容 */}
                        <td className="min-w-72 px-5 py-5 align-top leading-7 text-zinc-600">
                            {item.description}
                        </td>
                        </motion.tr>
                    ))}
                    </motion.tbody>
                </table>
                </div>
            </motion.div>
          </section>

          {/* 结尾引用
          <blockquote className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-200">
            <p className="text-xl font-medium leading-9 text-zinc-800">
              现在的我可能还没有抵达想去的地方，但至少，我正在慢慢靠近它。
            </p>
          </blockquote> */}
        </div>
      </article>
    </main>
  );
}