import { useEffect, useRef, useState } from "react";

const navItems = ["About", "Skills", "Projects", "AI Works", "Process", "Contact"];

const stats = [
  { value: "10+", label: "Projects" },
  { value: "5+", label: "AI Tools" },
  { value: "100%", label: "Responsive UI" },
];

const skillCategories = [
  {
    category: "Frontend",
    description: "컴포넌트 기반 화면 설계와 빠른 인터랙션 구현",
    skills: ["React", "JavaScript", "Vite"],
  },
  {
    category: "Styling",
    description: "정교한 레이아웃, 반응형 구조, 제품형 UI 디테일",
    skills: ["HTML", "CSS", "Responsive Web Design"],
  },
  {
    category: "AI Creative",
    description: "AI 영상 콘셉트, 프롬프트 설계, 인터페이스 연출",
    skills: ["AI Video Prompting", "UI Interaction Design"],
  },
];

const projects = [
  {
    title: "AI Video Portfolio Website",
    description: "AI 영상 콘셉트와 인터랙티브 UI를 결합한 개인 브랜딩 포트폴리오입니다.",
    tech: ["React", "Vite", "CSS"],
    category: "Featured Portfolio",
    video: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
  },
  {
    title: "Interview Practice Web App",
    description: "질문 카드, 답변 흐름, 진행 상태를 직관적으로 관리하는 면접 연습 웹앱입니다.",
    tech: ["React", "JavaScript", "UX"],
    category: "Web App",
    video: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",
  },
  {
    title: "Movie Search App",
    description: "검색 경험과 결과 카드를 부드럽게 연결한 영화 탐색 인터페이스입니다.",
    tech: ["API", "React", "CSS"],
    category: "Search",
    video: "https://filesamples.com/samples/video/mp4/sample_1280x720.mp4",
  },
  {
    title: "GitHub User Finder",
    description: "개발자 프로필과 저장소 정보를 빠르게 스캔할 수 있는 데이터 UI입니다.",
    tech: ["React", "Fetch", "Grid"],
    category: "Dashboard",
    video: "https://filesamples.com/samples/video/mp4/sample_640x360.mp4",
  },
  {
    title: "Todo Dashboard",
    description: "업무 우선순위와 완료 흐름을 정리하는 미니멀 생산성 대시보드입니다.",
    tech: ["State", "React", "CSS"],
    category: "Productivity",
    video: "https://filesamples.com/samples/video/mp4/sample_960x540.mp4",
  },
  {
    title: "AI Prompt Gallery",
    description: "프롬프트 레퍼런스를 카드형으로 수집하고 감도별로 정리하는 갤러리입니다.",
    tech: ["Prompt", "UI", "React"],
    category: "AI Tool",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
];

const aiWorks = [
  {
    title: "Cinematic Product Reveal",
    prompt: "A minimalist silver device floating in soft daylight, slow camera push-in, premium studio shadows, cinematic macro details.",
    purpose: "브랜드 제품 소개 영상",
    mood: "Clean, premium, calm",
  },
  {
    title: "Future Interface Motion",
    prompt: "Transparent AI interface panels unfolding over a bright workspace, elegant motion, glass texture, realistic reflections.",
    purpose: "서비스 온보딩 비주얼",
    mood: "Futuristic, refined, airy",
  },
  {
    title: "AI Story Scene",
    prompt: "A creator editing generative video on a wide monitor, morning light, subtle camera movement, warm creative atmosphere.",
    purpose: "크리에이터 포트폴리오 영상",
    mood: "Warm, focused, inspiring",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Research",
    description: "사용자, 콘텐츠 목적, 브랜드 톤을 분석해 화면의 방향을 명확히 정리합니다.",
  },
  {
    step: "02",
    title: "UI Design",
    description: "정보 구조와 시각적 흐름을 설계하고 고급스러운 인터페이스 감도를 만듭니다.",
  },
  {
    step: "03",
    title: "Frontend Development",
    description: "React 컴포넌트와 반응형 CSS로 빠르고 안정적인 웹 경험을 구현합니다.",
  },
  {
    step: "04",
    title: "AI Visual Direction",
    description: "영상 프롬프트, 무드, 장면 전환을 설계해 웹과 영상의 감각을 연결합니다.",
  },
];

function SectionHeader({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`section-header ${align === "center" ? "section-header-center" : ""} reveal`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function CountUp({ value }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);
  const target = Number.parseInt(value, 10);
  const suffix = value.replace(String(target), "");

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimationKey((key) => key + 1);
        } else {
          setCount(0);
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (animationKey === 0) return undefined;

    let frameId;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [animationKey, target]);

  return <strong ref={ref}>{count}{suffix}</strong>;
}

function ProjectMedia({ project, variant = 0 }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`project-media project-media-${variant}`}>
      {project.video && !hasError && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className={isLoaded ? "is-loaded" : ""}
          onLoadedData={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
        >
          <source src={project.video} type="video/mp4" />
        </video>
      )}
      <div className={`motion-poster ${isLoaded && !hasError ? "is-hidden" : ""}`} aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <i></i>
      </div>
    </div>
  );
}

function App() {
  const scrollToSection = (item) => {
    const id = item.toLowerCase().replaceAll(" ", "-");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const [featuredProject, ...otherProjects] = projects;

  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#top" aria-label="AI Frontend Portfolio home">
          AI Frontend Portfolio
        </a>
        <nav>
          {navItems.map((item) => (
            <button key={item} type="button" onClick={() => scrollToSection(item)}>
              {item}
            </button>
          ))}
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow">AI video meets frontend craft</p>
          <h1>AI Video Frontend Portfolio</h1>
          <h2>Designing Interfaces for AI-Powered Visual Experiences</h2>
          <p>
            AI 영상 제작 감각과 프론트엔드 개발 역량을 결합하여 감각적인 웹 경험을
            구현합니다.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={() => scrollToSection("Projects")}>
              View Projects
            </button>
            <button type="button" className="secondary" onClick={() => scrollToSection("Contact")}>
              Contact Me
            </button>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="visual-glow"></div>
          <div className="device-preview">
            <div className="device-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="preview-screen">
              <video className="preview-video" autoPlay muted loop playsInline>
                <source
                  src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="motion-scene" aria-hidden="true">
                <span className="motion-glow motion-glow-one"></span>
                <span className="motion-glow motion-glow-two"></span>
                <span className="motion-frame motion-frame-one"></span>
                <span className="motion-frame motion-frame-two"></span>
                <span className="motion-frame motion-frame-three"></span>
              </div>
              <div className="preview-hero">
                <span>AI Studio</span>
                <strong>Visual Experience Builder</strong>
              </div>
              <div className="preview-grid">
                <div></div>
                <div></div>
                <div></div>
              </div>
              <div className="preview-timeline">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-intro reveal">
          <span>About</span>
          <h2>AI 영상과 인터페이스를 함께 설계하는 프론트엔드 개발자</h2>
          <p>
            사용자 경험, 인터랙션, 영상 기반 콘텐츠, AI 도구 활용 역량을 하나의 웹
            경험으로 연결합니다. 콘텐츠가 돋보이는 구조, 부드러운 전환, 반응형 경험을
            중심으로 완성도 높은 화면을 만듭니다.
          </p>
        </div>
        <div className="about-side">
          <article className="profile-card reveal">
            <div className="profile-orb">AI</div>
            <h3>Visual Frontend Developer</h3>
            <p>
              AI 영상의 무드와 흐름을 이해하고, React 기반 인터페이스로 자연스럽게
              표현하는 작업을 좋아합니다.
            </p>
          </article>
          <div className="stats-grid">
            {stats.map((stat) => (
              <article className="stat-card reveal" key={stat.label}>
                <CountUp value={stat.value} />
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section" id="skills">
        <SectionHeader
          eyebrow="Skills"
          title="기획부터 구현까지 이어지는 실무형 스택"
          description="프론트엔드 구현 능력과 AI 영상 프롬프트 감각을 카테고리별로 정리했습니다."
          align="center"
        />
        <div className="skill-category-grid">
          {skillCategories.map((group) => (
            <article className="skill-category-card reveal" key={group.category}>
              <div>
                <span>{group.category}</span>
                <h3>{group.description}</h3>
              </div>
              <div className="skill-pill-list">
                {group.skills.map((skill) => (
                  <small key={skill}>{skill}</small>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <SectionHeader
          eyebrow="Projects"
          title="감각적인 UI와 탄탄한 구현을 함께 보여주는 프로젝트"
          description="React 컴포넌트 구조, API 활용, 반응형 레이아웃, AI 콘텐츠 표현 능력을 프로젝트 카드로 정리했습니다."
        />
        <article className="project-card featured-project reveal">
          <ProjectMedia project={featuredProject} variant={0} />
          <div className="project-content">
            <span>{featuredProject.category}</span>
            <h3>{featuredProject.title}</h3>
            <p>{featuredProject.description}</p>
            <div className="tag-list">
              {featuredProject.tech.map((tech) => (
                <small key={tech}>{tech}</small>
              ))}
            </div>
          </div>
        </article>
        <div className="project-grid">
          {otherProjects.map((project, index) => (
            <article className="project-card reveal" key={project.title}>
              <ProjectMedia project={project} variant={index + 1} />
              <div className="project-content">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tech.map((tech) => (
                    <small key={tech}>{tech}</small>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section" id="ai-works">
        <SectionHeader
          eyebrow="AI Works"
          title="영상 콘셉트를 웹 경험으로 번역하는 AI 프롬프트 갤러리"
          description="프롬프트, 목적, 분위기를 명확히 정의해 프로젝트에 어울리는 AI 영상 톤을 설계합니다."
        />
        <div className="ai-gallery">
          {aiWorks.map((work) => (
            <article className="ai-card reveal" key={work.title}>
              <span>{work.mood}</span>
              <h3>{work.title}</h3>
              <p className="prompt">"{work.prompt}"</p>
              <p>{work.purpose}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-section" id="process">
        <SectionHeader
          eyebrow="Process"
          title="명확한 흐름으로 완성도를 끌어올리는 작업 과정"
          description="리서치에서 AI 비주얼 디렉션까지, 포트폴리오와 제품 화면 모두에 적용 가능한 제작 흐름입니다."
          align="center"
        />
        <div className="timeline">
          {processSteps.map((item) => (
            <article className="timeline-item reveal" key={item.title}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="contact-section section">
          <SectionHeader
            eyebrow="Contact"
            title="함께 만들 AI 비주얼 웹 경험이 있다면 이야기해 주세요"
            description="포트폴리오 협업, 프론트엔드 구현, AI 영상 콘셉트 제작 문의를 남길 수 있습니다."
          />
          <form className="contact-form reveal">
            <label>
              Name
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea rows="5" placeholder="프로젝트나 문의 내용을 알려주세요." />
            </label>
            <button type="button">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default App;
