interface Project {
  number: string
  title: string
  description: string
  tags: string[]
  href: string
  image?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Autonomous Agent Framework',
    description: 'A production-ready multi-agent orchestration system enabling collaborative AI agents to decompose and execute complex workflows with built-in observability and error recovery.',
    tags: ['Python', 'AutoGen', 'LangGraph', 'PostgreSQL', 'Kubernetes'],
    href: '#',
    featured: true,
  },
  {
    number: '02',
    title: 'RAG Pipeline at Scale',
    description: 'End-to-end retrieval-augmented generation infrastructure handling 10M+ documents with hybrid search, reranking, and real-time indexing for enterprise knowledge bases.',
    tags: ['TypeScript', 'Vector DB', 'Elasticsearch', 'FastAPI', 'Redis'],
    href: '#',
    featured: true,
  },
  {
    number: '03',
    title: 'Event-Driven Automation Platform',
    description: 'Low-latency event processing platform connecting 50+ microservices with exactly-once semantics, visual workflow builder, and real-time monitoring dashboard.',
    tags: ['Go', 'Kafka', 'gRPC', 'React', 'ClickHouse'],
    href: '#',
    featured: false,
  },
  {
    number: '04',
    title: 'LLM Evaluation Framework',
    description: 'Automated evaluation suite for LLM applications with custom metrics, A/B testing, regression detection, and CI/CD integration for continuous quality assurance.',
    tags: ['Python', 'Pytest', 'Weights & Biases', 'Docker', 'GitHub Actions'],
    href: '#',
    featured: false,
  },
]

export function Work() {
  return (
    <section id="work" className="py-24 md:py-32 lg:py-40 bg-background" aria-labelledby="work-heading">
      <div className="section-container">
        <header className="max-w-3xl mb-16 md:mb-24 animate-slide-up">
          <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle mb-4 block">02 / WORK</span>
          <h2 id="work-heading" className="font-display font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.02em] leading-[1.05] text-foreground">
            Selected projects and systems.
          </h2>
          <p className="mt-6 text-lg md:text-xl text-foreground-muted font-light leading-relaxed max-w-2xl animate-slide-up-delay-1">
            A curated collection of production systems, open-source contributions, and research prototypes 
            spanning AI infrastructure, distributed systems, and developer tooling.
          </p>
        </header>

        <div className="space-y-6 md:space-y-8 animate-slide-up-delay-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`group relative overflow-hidden border border-border bg-background-card hover:border-border-hover transition-all duration-500 ${project.featured ? 'md:grid md:grid-cols-12' : ''}`}
            >
              <div className={`relative p-8 md:p-12 ${project.featured ? 'md:col-span-7' : ''}`}>
                <div className="flex items-center gap-4 mb-6 md:mb-8">
                  <span className="font-display font-bold text-2xl md:text-3xl text-foreground-subtle/50">
                    {project.number}
                  </span>
                  <h3 className="font-display font-bold text-2xl md:text-3xl lg:text-4xl tracking-tight text-foreground group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="text-foreground-muted font-light leading-relaxed max-w-2xl mb-8 md:mb-10">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8 md:mb-10" role="list" aria-label="Technologies used">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-medium text-foreground-subtle border border-border rounded-full hover:border-white/20 hover:text-foreground transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground-subtle hover:text-white transition-colors group"
                >
                  View Project
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>

              {project.featured && (
                <div
                  className="hidden md:block md:col-span-5 relative bg-background-elevated"
                  aria-hidden="true"
                >
                  <div className="absolute inset-0 bg-gradient-to-l from-background/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_rgba(255,255,255,0.03)_0%,_transparent_70%)]" />
                  <div className="relative h-full min-h-[300px] flex items-center justify-center">
                    <div className="text-center p-8 text-foreground-subtle/50">
                      <svg className="mx-auto h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                      </svg>
                      <p className="text-sm font-medium">Project Visual</p>
                      <p className="text-xs mt-1">Architecture diagram or demo</p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-16 md:mt-24 text-center animate-slide-up-delay-3">
          <p className="text-foreground-muted font-light mb-6">
            More projects and open-source contributions available on GitHub.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-block"
          >
            View All Work
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}