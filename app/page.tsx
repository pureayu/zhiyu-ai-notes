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

const articles = [
  {
    id: "article-agent",
    number: "01",
    label: "AGENT",
    title: "Agent 为什么需要记忆？",
    meta: "概念拆解 · 8 分钟",
    summary:
      "记忆不是让 Agent 保存更多聊天记录，而是让它能够辨认上下文、积累经验，并在合适的时候找回真正相关的信息。本文从短期记忆、长期记忆与检索策略三个层次拆开来看。",
  },
  {
    id: "article-rag",
    number: "02",
    label: "ENGINEERING",
    title: "一套实用的 RAG 评估方法",
    meta: "工程实践 · 10 分钟",
    summary:
      "只看最终答案，很难知道 RAG 究竟坏在检索还是生成。我们把评估拆成召回质量、上下文有效性与回答忠实度，并给出一套能在小样本上快速运行的检查清单。",
  },
  {
    id: "article-multimodal",
    number: "03",
    label: "MULTIMODAL",
    title: "从文本到图像：多模态模型入门",
    meta: "论文笔记 · 12 分钟",
    summary:
      "图像如何变成模型能理解的 token？文本又怎样与视觉特征对齐？这篇入门笔记沿着编码、对齐与生成三步，建立多模态模型最小但完整的理解框架。",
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
            <span className="brandName">知屿 AI Notes</span>
            <span className="brandEn">Ideas, learned slowly</span>
          </a>

          <nav className="nav" aria-label="主导航">
            <a href="#top" aria-current="page">
              首页
            </a>
            <a href="#articles">文章</a>
            <a href="#about">关于</a>
          </nav>

          <p className="issue" aria-label="第一期 AI 学习刊">
            <span>01</span> / AI 学习刊
          </p>
        </div>
      </header>

      <main id="main-content">
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="heroTitleBlock">
            <p className="eyebrow">AI 学习札记 · 每周更新</p>
            <h1 id="hero-title">
              把复杂的 AI，
              <br />
              学成清晰的
              <span className="heroEmphasis">知识地图。</span>
            </h1>
          </div>

          <div className="heroAside">
            <span className="editorialLabel" aria-hidden="true">
              引言
            </span>
            <p className="intro">
              记录大模型、Agent、生成式 AI 与实践中的思考。这里没有术语堆砌，只有可以真正带走的理解。
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#featured-article">
                开始阅读 <span aria-hidden="true">↘</span>
              </a>
              <a className="textLink" href="#about">
                认识我
              </a>
            </div>
          </div>
        </section>

        <section
          className="shell featuredWrap"
          id="featured-article"
          aria-labelledby="featured-heading"
        >
          <p className="sectionKicker">
            <strong>01</strong>
            <span>本周精选 · Editor&apos;s pick</span>
          </p>

          <details className="featuredArticle">
            <summary>
              <span className="featureMark" aria-hidden="true">
                <span>AI</span>
              </span>
              <span className="featuredCopy">
                <span className="featureMeta">
                  <span>大模型基础</span>
                  <span>12 分钟阅读</span>
                </span>
                <span className="featuredTitle" id="featured-heading">
                  从零理解 Transformer：注意力机制到底在做什么？
                </span>
              </span>
              <span className="readArrow" aria-hidden="true">
                ↗
              </span>
            </summary>
            <div className="featuredExcerpt">
              <p>
                注意力机制做的事情，可以理解为：面对一个任务，动态判断当前信息应该把注意力分配给谁。它不需要按固定距离传递信息，而是直接计算词与词之间的相关性。
              </p>
              <p>
                本文从 Query、Key、Value 的直觉开始，再走到多头注意力，帮你建立一张可以继续扩展的 Transformer 知识地图。
              </p>
              <a className="inlineLink" href="#article-multimodal">
                接着读多模态入门 <span aria-hidden="true">→</span>
              </a>
            </div>
          </details>
        </section>

        <section className="latest" id="articles" aria-labelledby="latest-title">
          <div className="shell">
            <div className="sectionHead">
              <h2 id="latest-title">最新札记</h2>
              <p>Notes on learning · 2026</p>
            </div>

            <div className="articleGrid">
              {articles.map((article) => (
                <article className="articleCard" id={article.id} key={article.id}>
                  <details>
                    <summary>
                      <span className="cardNo">
                        <b>{article.number}</b>
                        <span>{article.label}</span>
                      </span>
                      <span className="cardTitle">{article.title}</span>
                      <span className="cardFooter">
                        <span>{article.meta}</span>
                        <span className="toggleLabel" aria-hidden="true" />
                      </span>
                    </summary>
                    <div className="cardExcerpt">
                      <p>{article.summary}</p>
                      <a className="inlineLink" href="#categories">
                        查看知识索引 <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="shell topics"
          id="categories"
          aria-labelledby="topics-title"
        >
          <div className="topicsIntro">
            <p className="sectionKicker">
              <strong>02</strong>
              <span>知识索引</span>
            </p>
            <h2 id="topics-title">
              沿着兴趣，
              <br />
              继续深入。
            </h2>
          </div>

          <nav className="topicList" aria-label="文章分类">
            <a href="#featured-article">
              <span>大模型</span>
              <em>12 篇</em>
            </a>
            <a href="#article-agent">
              <span>Agent</span>
              <em>08 篇</em>
            </a>
            <a href="#article-rag">
              <span>工程实践</span>
              <em>15 篇</em>
            </a>
            <a href="#article-multimodal">
              <span>论文笔记</span>
              <em>21 篇</em>
            </a>
          </nav>
        </section>

        <section className="aboutSection" id="about" aria-labelledby="about-title">
          <div className="shell aboutGrid">
            <div className="aboutMark" aria-hidden="true">
              <span>知</span>
              <i>AI / NOTES</i>
            </div>

            <div className="aboutCopy">
              <p className="sectionKicker lightKicker">
                <strong>03</strong>
                <span>关于我 · About</span>
              </p>
              <h2 id="about-title">你好，我是知屿。</h2>
              <p className="aboutLead">
                一个把 AI 当作长期学习项目的普通实践者，也是一名喜欢把复杂问题画成地图的人。
              </p>
              <p>
                我会在这里记录真正改变过自己理解方式的概念、论文和工程经验。每篇文章都尽量回答三个问题：它是什么，为什么重要，以及我们可以怎样用起来。
              </p>
              <a className="lightLink" href="#newsletter">
                和我一起保持好奇 <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="newsletter shell"
          id="newsletter"
          aria-labelledby="newsletter-title"
        >
          <div>
            <p className="eyebrow">岛屿来信 · Newsletter</p>
            <h2 id="newsletter-title">每两周，一封 AI 学习手记。</h2>
          </div>

          <div className="newsletterAction">
            <p>
              不收集邮箱，也没有营销邮件。把双周阅读提醒加入日历，到时回来读一篇新札记。
            </p>
            <div className="newsletterLinks">
              <a
                className="primaryButton"
                href={calendarReminder}
                download="知屿-AI-Notes-双周阅读提醒.ics"
              >
                加入双周提醒 <span aria-hidden="true">↓</span>
              </a>
              <a className="textLink" href="#categories">
                先选一个栏目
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
