'use client'

interface BuildCardProps {
  title: string
  stack: string[]
  loomUrl: string
  screenshot: string
  problem: string
  solution: string
  benchmark: string
  delay?: number
}

export default function BuildCard({
  title,
  stack,
  loomUrl,
  screenshot,
  problem,
  solution,
  benchmark,
  delay = 0,
}: BuildCardProps) {
  return (
    <article
      className={`border border-pine/20 rounded-xl overflow-hidden bg-white hover:border-iris/50 transition-border group animate-fade-up`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative h-64 overflow-hidden bg-pine/10">
        <img
          src={screenshot}
          alt={`${title} preview`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors duration-500" />
        <a
          href={loomUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="flex items-center gap-3 bg-white/90 backdrop-blur px-6 py-3 rounded-full text-bronze font-medium text-sm hover:bg-white transition-colors duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-iris"
            >
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              <path d="M11.5 7.5v8l5-4z" fill="white" />
            </svg>
            Watch demo
          </div>
        </a>
      </div>

      <div className="p-6">
        <h3 className="font-display text-lg text-bronze mb-2">{title}</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {stack.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium text-pine bg-plaster rounded border border-pine/30"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-sm text-pine/80 mb-3"><strong className="text-bronze">The problem:</strong> {problem}</p>
        <p className="text-sm text-pine/80 mb-3"><strong className="text-bronze">The solution:</strong> {solution}</p>
        <p className="text-sm font-medium text-iris"><strong className="text-bronze">Benchmark:</strong> {benchmark}</p>
      </div>
    </article>
  )
}
