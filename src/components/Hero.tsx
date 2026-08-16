import { useState, useEffect, useRef } from 'react'

interface HeroProps {
  name: string
  headline: string
  subheadline: string
  primaryCtaText: string
  secondaryCtaText: string
  primaryCtaHref: string
  secondaryCtaHref: string
}

export function Hero({
  name,
  headline,
  subheadline,
  primaryCtaText,
  secondaryCtaText,
  primaryCtaHref,
  secondaryCtaHref,
}: HeroProps) {
  const [videoReady, setVideoReady] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleCanPlay = () => {
      setVideoReady(true)
    }

    const handleError = () => {
      setVideoError(true)
      setVideoReady(true)
    }

    video.addEventListener('canplay', handleCanPlay)
    video.addEventListener('error', handleError)

    video.play().catch(() => {
      // Autoplay was prevented, video will play on interaction
    })

    return () => {
      video.removeEventListener('canplay', handleCanPlay)
      video.removeEventListener('error', handleError)
    }
  }, [])

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-hero-vignette z-0" aria-hidden="true" />

      <div
        className="absolute inset-0 z-10"
        aria-hidden="true"
        role="img"
        aria-label="Cinematic walking video - software engineer in modern workspace"
      >
        {!videoReady && !videoError && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-background z-20 transition-opacity duration-700"
            aria-hidden="true"
          >
            <div className="w-10 h-10 border-2 border-border border-t-white rounded-full animate-spin" />
          </div>
        )}

        {videoError && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-background z-20"
            aria-hidden="true"
          >
            <div className="text-center p-8">
              <svg
                className="mx-auto h-10 w-10 text-foreground-subtle"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="mt-3 text-foreground-subtle text-sm">Video unavailable</p>
            </div>
          </div>
        )}

        <video
          ref={videoRef}
          src="/video/video.mp4"
          autoPlay
          muted
          playsInline
          loop
          className={`
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-1000 ease-out
            ${videoReady ? 'opacity-100 animate-video-reveal' : 'opacity-0'}
            ${prefersReducedMotion ? 'opacity-0' : ''}
          `}
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          poster="/video/video.mp4"
          preload="auto"
        />

        <div
          className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent z-20 pointer-events-none"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_50%,_transparent_0%,_rgba(10,10,10,0.4)_100%)] z-20 pointer-events-none"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.6),_inset_0_-100px_100px_rgba(0,0,0,0.8)] z-15 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-30 w-full section-container pt-20 md:pt-24 pb-16">
        <div className="min-h-[calc(100vh-5rem)] flex items-center">
          <div className="w-full max-w-5xl">
            <p className="text-xs font-medium tracking-widest uppercase text-white/60 mb-8 animate-slide-up">
              SOFTWARE ENGINEER · AI SYSTEMS · AUTOMATION
            </p>

            <h1
              id="hero-heading"
              className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl tracking-[-0.04em] leading-[0.95] text-white animate-slide-up-delay-1"
            >
              <span className="block">{name}</span>
              <span className="block font-light text-white/70 mt-1 text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                {headline}
              </span>
            </h1>

            <p
              className="mt-8 text-lg md:text-xl lg:text-2xl text-white/60 font-light leading-relaxed max-w-2xl animate-slide-up-delay-2"
            >
              {subheadline}
            </p>

            <div className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-4 animate-slide-up-delay-3">
              <a
                href={primaryCtaHref}
                onClick={(e) => handleSmoothScroll(e, primaryCtaHref)}
                className="btn-primary group"
              >
                <span className="relative z-10">{primaryCtaText}</span>
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href={secondaryCtaHref}
                onClick={(e) => handleSmoothScroll(e, secondaryCtaHref)}
                className="btn-secondary"
              >
                {secondaryCtaText}
              </a>
            </div>

            <div className="mt-16 animate-slide-up-delay-4">
              <div className="flex flex-wrap items-center gap-6 text-sm text-white/50">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="font-medium text-white">Available for work</span>
                </div>
                <div className="w-px h-4 bg-white/20" aria-hidden="true" />
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs">AI / Automation</span>
                </div>
                <div className="w-px h-4 bg-white/20" aria-hidden="true" />
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs">Full-Stack</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <button
          onClick={() => {
            const aboutSection = document.querySelector('#about')
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: 'smooth' })
            }
          }}
          className="group p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 hover:text-white hover:border-white/40 hover:bg-white/20 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Scroll to explore"
        >
          <svg
            className="w-5 h-5 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  )
}