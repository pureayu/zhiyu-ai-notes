export const dynamic = "force-static";

const calendarReminder =
  "data:text/calendar;charset=utf-8," +
  encodeURIComponent(`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//知屿 AI Notes//双周阅读提醒//ZH-CN
BEGIN:VEVENT
UID:zhiyu-ai-notes-biweekly
DTSTART:20260712T100000
DURATION:PT30M
RRULE:FREQ=WEEKLY;INTERVAL=2
SUMMARY:阅读知屿 AI Notes
DESCRIPTION:留半小时，读一篇 AI 学习札记，把复杂概念整理成自己的知识地图。
END:VEVENT
END:VCALENDAR`);

const categories = [
  {
    id: "foundations",
    number: "01",
    name: "大模型基础",
    english: "FOUNDATIONS",
    description: "理解模型背后的核心概念，从机制到直觉。",
    articles: [
      {
        id: "transformer",
        date: "07.08",
        title: "从零理解 Transformer：注意力机制到底在做什么？",
        kind: "概念拆解",
        time: "12 分钟",
        featured: true,
        summary:
          "从 Query、Key、Value 的直觉出发，理解注意力如何动态寻找相关信息，并一步步走到多头注意力。",
      },
      {
        id: "context-window",
        date: "06.24",
        title: "上下文窗口越大，模型就一定越聪明吗？",
        kind: "学习笔记",
        time: "7 分钟",
        summary:
          "上下文长度代表模型能看到多少信息，却不等于它能准确使用全部信息。这里区分容量、检索与推理三个问题。",
      },
      {
        id: "sampling",
        date: "06.10",
        title: "Temperature 与 Top-p：模型是怎样选择下一个词的",
        kind: "快速入门",
        time: "6 分钟",
        summary:
          "用一张概率分布图理解常见采样参数，以及它们为什么会改变回答的稳定性、创造性和重复程度。",
      },
    ],
  },
  {
    id: "agents",
    number: "02",
    name: "Agent",
    english: "AGENTS",
    description: "关于记忆、工具调用与自主任务执行。",
    articles: [
      {
        id: "agent-memory",
        date: "07.01",
        title: "Agent 为什么需要记忆？",
        kind: "概念拆解",
        time: "8 分钟",
        summary:
          "记忆不是保存更多聊天记录，而是帮助 Agent 识别上下文、积累经验，并在正确的时刻找回相关信息。",
      },
      {
        id: "tool-calling",
        date: "06.17",
        title: "工具调用不是 API 拼接：一次完整决策发生了什么",
        kind: "机制解析",
        time: "9 分钟",
        summary:
          "拆解从意图识别、参数生成、执行反馈到结果校验的完整链路，理解工具调用真正困难的地方。",
      },
      {
        id: "agent-loop",
        date: "05.28",
        title: "一个可靠的 Agent 循环，需要哪些停止条件？",
        kind: "实践清单",
        time: "5 分钟",
        summary:
          "任务完成、预算耗尽、重复失败与人工接管，都是循环必须显式处理的退出状态。",
      },
    ],
  },
  {
    id: "engineering",
    number: "03",
    name: "工程实践",
    english: "ENGINEERING",
    description: "把概念变成可靠、可评估的实际系统。",
    articles: [
      {
        id: "rag-evaluation",
        date: "06.27",
        title: "一套实用的 RAG 评估方法",
        kind: "评估方法",
        time: "10 分钟",
        summary:
          "把最终答案拆成召回质量、上下文有效性与回答忠实度，让问题可以被定位，而不只是得到一个总分。",
      },
      {
        id: "prompt-versioning",
        date: "06.03",
        title: "Prompt 也需要版本管理：记录什么才真正有用",
        kind: "工程经验",
        time: "7 分钟",
        summary:
          "除了提示词文本，还需要保留模型、参数、测试集与结果快照，才能复现一次看似微小的改动。",
      },
      {
        id: "failure-cases",
        date: "05.20",
        title: "先收集失败案例，再谈优化模型",
        kind: "方法论",
        time: "6 分钟",
        summary:
          "好的评估集不是随机样本的堆积，而是一张持续更新的失败模式地图。",
      },
    ],
  },
  {
    id: "papers",
    number: "04",
    name: "论文笔记",
    english: "PAPER NOTES",
    description: "把论文中的方法、实验与结论整理清楚。",
    articles: [
      {
        id: "multimodal",
        date: "06.20",
        title: "从文本到图像：多模态模型入门",
        kind: "论文导读",
        time: "12 分钟",
        summary:
          "沿着编码、对齐与生成三步，理解图像如何变成 token，以及视觉信息怎样与语言空间建立联系。",
      },
      {
        id: "scaling-laws",
        date: "05.30",
        title: "Scaling Laws 告诉了我们什么，又没有告诉什么",
        kind: "论文笔记",
        time: "11 分钟",
        summary:
          "规模规律可以预测损失如何变化，却不能单独回答能力何时出现、数据质量如何影响模型等问题。",
      },
      {
        id: "diffusion",
        date: "05.12",
        title: "扩散模型：从加噪到生成的最小理解路径",
        kind: "论文导读",
        time: "9 分钟",
        summary:
          "先理解前向加噪，再理解模型学习的去噪目标，最后把整条生成路径连接起来。",
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      <a className="skipLink" href="#main-content">
        跳到主要内容
      </a>

      <header className="siteHeader" id="top">
        <div className="shell headerInner">
          <a className="brand" href="#top" aria-label="知屿 AI Notes 首页">
            <span className="brandDot" aria-hidden="true" />
            <span>知屿 AI Notes</span>
          </a>

          <nav className="nav" aria-label="主导航">
            <a href="#knowledge-map">分类</a>
            <a href="#about">关于</a>
          </nav>

          <p className="headerMeta">12 篇札记 · 4 个主题</p>
        </div>
      </header>

      <main id="main-content">
        <section className="shell hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">AI 学习札记</p>
            <h1 id="hero-title">
              把复杂的 AI，整理成
              <span>清晰的知识地图。</span>
            </h1>
          </div>

          <div className="heroIntro">
            <p>
              记录大模型、Agent、生成式 AI 与实践中的思考。按主题归档，少一点术语堆砌，多一点可以真正带走的理解。
            </p>
            <a className="textLink" href="#knowledge-map">
              浏览全部分类 <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <nav className="shell categoryJump" aria-label="知识分类快捷导航">
          {categories.map((category) => (
            <a href={`#${category.id}`} key={category.id}>
              <span>{category.number}</span>
              <strong>{category.name}</strong>
              <small>{category.articles.length} 篇</small>
            </a>
          ))}
        </nav>

        <section
          className="shell knowledgeMap"
          id="knowledge-map"
          aria-labelledby="map-title"
        >
          <div className="mapHeading">
            <div>
              <p className="eyebrow">Knowledge index</p>
              <h2 id="map-title">文章目录</h2>
            </div>
            <p>点击任意文章，可快速展开摘要。内容会持续按主题补充。</p>
          </div>

          <div className="categorySections">
            {categories.map((category) => (
              <section
                className="categorySection"
                id={category.id}
                key={category.id}
                aria-labelledby={`${category.id}-title`}
              >
                <header className="categoryHeader">
                  <span className="categoryNumber">{category.number}</span>
                  <div>
                    <p>{category.english}</p>
                    <h3 id={`${category.id}-title`}>{category.name}</h3>
                    <span>{category.description}</span>
                  </div>
                </header>

                <div className="articleList">
                  {category.articles.map((article) => (
                    <details className="articleRow" id={article.id} key={article.id}>
                      <summary>
                        <time dateTime={`2026-${article.date.replace(".", "-")}`}>
                          {article.date}
                        </time>
                        <span className="articleMain">
                          <span className="articleTitle">{article.title}</span>
                          <span className="articleTags">
                            {article.featured ? <b>推荐</b> : null}
                            <span>{article.kind}</span>
                          </span>
                        </span>
                        <span className="articleTime">{article.time}</span>
                        <span className="rowToggle" aria-hidden="true" />
                      </summary>
                      <div className="rowExcerpt">
                        <p>{article.summary}</p>
                        <span>阅读摘要</span>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="shell about" id="about" aria-labelledby="about-title">
          <div>
            <p className="eyebrow">About</p>
            <h2 id="about-title">你好，我是知屿。</h2>
          </div>
          <div className="aboutText">
            <p>
              我把 AI 当作一个长期学习项目，也喜欢把复杂问题整理成清楚的结构。每篇文章都尽量回答：它是什么、为什么重要，以及我们可以怎样用起来。
            </p>
            <a className="textLink" href="#newsletter">
              保持好奇 <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section
          className="newsletter"
          id="newsletter"
          aria-labelledby="newsletter-title"
        >
          <div className="shell newsletterInner">
            <div>
              <p className="eyebrow">双周阅读提醒</p>
              <h2 id="newsletter-title">每两周，回来读一篇。</h2>
            </div>
            <div className="newsletterAction">
              <p>不收集邮箱，也没有营销邮件。只把半小时阅读时间加入你的日历。</p>
              <a
                className="compactButton"
                href={calendarReminder}
                download="知屿-AI-Notes-双周阅读提醒.ics"
              >
                加入日历 <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <div className="shell footerInner">
          <p>© 2026 知屿 AI Notes · 保持好奇，缓慢求真。</p>
          <a href="#top">回到顶部 ↑</a>
        </div>
      </footer>
    </>
  );
}
