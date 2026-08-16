export function About() {
  const skills = [
    { category: 'AI & ML', items: ['LLM Integration', 'RAG Systems', 'Vector Databases', 'Prompt Engineering', 'AutoGen / LangChain'] },
    { category: 'Backend', items: ['Python / FastAPI', 'Node.js / TypeScript', 'PostgreSQL / Redis', 'Kafka / Event Systems', 'Docker / Kubernetes'] },
    { category: 'Frontend', items: ['React / Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js / WebGL', 'State Management'] },
    { category: 'Infrastructure', items: ['AWS / GCP', 'CI/CD Pipelines', 'Observability', 'System Design', 'Performance Optimization'] },
  ]

  return (
    <section id="about" className="py-24 md:py-32 lg:py-40 border-t border-border bg-background-elevated/50" aria-labelledby="about-heading">
      <div className="section-container">
        <header className="max-w-3xl mb-16 md:mb-24 animate-slide-up">
          <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle mb-4 block">01 / ABOUT</span>
          <h2 id="about-heading" className="font-display font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.02em] leading-[1.05] text-foreground">
            Building intelligent systems that solve real problems.
          </h2>
          <p className="mt-6 text-lg md:text-xl text-foreground-muted font-light leading-relaxed max-w-2xl animate-slide-up-delay-1">
            I'm a software engineer focused on AI systems, automation, and full-stack development. 
            My work sits at the intersection of large language models, distributed systems, and product engineering — 
            turning complex technical challenges into reliable, scalable software.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 animate-slide-up-delay-2">
          {skills.map((skill, index) => (
            <article
              key={skill.category}
              className="p-6 md:p-8 bg-background-card border border-border hover:border-border-hover transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <header className="mb-6">
                <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle">
                  {skill.category}
                </span>
              </header>
              <ul className="space-y-3" role="list">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-border-hover flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 md:mt-24 pt-16 md:pt-24 border-t border-border animate-slide-up-delay-3">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <p className="text-foreground-muted font-light leading-relaxed">
                Currently exploring the boundaries of what's possible with <span className="text-foreground font-medium">multi-agent systems</span> 
                and <span className="text-foreground font-medium">autonomous workflows</span>. 
                Previously built production systems processing millions of events daily.
              </p>
            </div>
            <div>
              <p className="text-foreground-muted font-light leading-relaxed">
                Open to collaborating on ambitious projects — especially those involving 
                <span className="text-foreground font-medium">AI infrastructure</span>, 
                <span className="text-foreground font-medium">developer tools</span>, or 
                <span className="text-foreground font-medium">complex system automation</span>.
              </p>
            </div>
            <div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-secondary inline-block"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}