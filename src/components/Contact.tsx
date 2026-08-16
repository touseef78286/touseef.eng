export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 lg:py-40 border-t border-border bg-background-elevated/50" aria-labelledby="contact-heading">
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <header className="mb-12 md:mb-16 animate-slide-up">
            <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle mb-4 block">03 / CONTACT</span>
            <h2 id="contact-heading" className="font-display font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.02em] leading-[1.05] text-foreground">
              LET'S BUILD<br />
              <span className="font-light text-foreground-muted">SOMETHING USEFUL.</span>
            </h2>
            <p className="mt-6 text-lg md:text-xl text-foreground-muted font-light leading-relaxed max-w-2xl mx-auto animate-slide-up-delay-1">
              I'm always interested in ambitious projects and meaningful collaborations. 
              Whether you have a defined scope or just an idea, let's talk.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 animate-slide-up-delay-2">
            <a
              href="mailto:hello@zenith.dev"
              className="group p-6 md:p-8 bg-background-card border border-border hover:border-white/20 hover:bg-background-elevated transition-all duration-300 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                  <svg className="w-5 h-5 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle">Email</span>
              </div>
              <p className="text-foreground font-medium text-lg md:text-xl">hello@zenith.dev</p>
              <p className="mt-2 text-foreground-subtle text-sm">Direct line for project inquiries</p>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 md:p-8 bg-background-card border border-border hover:border-white/20 hover:bg-background-elevated transition-all duration-300 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                  <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </div>
                <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle">GitHub</span>
              </div>
              <p className="text-foreground font-medium text-lg md:text-xl">github.com/zenith</p>
              <p className="mt-2 text-foreground-subtle text-sm">Open source and experiments</p>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 md:p-8 bg-background-card border border-border hover:border-white/20 hover:bg-background-elevated transition-all duration-300 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                  <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle">LinkedIn</span>
              </div>
              <p className="text-foreground font-medium text-lg md:text-xl">linkedin.com/in/zenith</p>
              <p className="mt-2 text-foreground-subtle text-sm">Professional background</p>
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 md:p-8 bg-background-card border border-border hover:border-white/20 hover:bg-background-elevated transition-all duration-300 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                  <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <span className="text-xs font-medium tracking-widest uppercase text-foreground-subtle">Twitter</span>
              </div>
              <p className="text-foreground font-medium text-lg md:text-xl">@zenith</p>
              <p className="mt-2 text-foreground-subtle text-sm">Thoughts and updates</p>
            </a>
          </div>

          <div className="mt-16 md:mt-24 pt-16 md:pt-24 border-t border-border animate-slide-up-delay-3">
            <p className="text-foreground-subtle font-light text-sm">
              © {new Date().getFullYear()} ZENITH. Built with intention.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}