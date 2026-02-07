"use client"

import { useState } from "react"
import { JSX } from "react/jsx-runtime";

type ContentType = "screenplay" | "scenes" | "shots" | "storyboard"

const contentOptions: {
  id: ContentType
  title: string
  description: string
  icon: JSX.Element
}[] = [
  {
    id: "screenplay",
    title: "Screenplay",
    description:
      "Full screenplay with scene headings (INT/EXT), action descriptions, and character dialogues.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    id: "scenes",
    title: "Scene Breakdown",
    description:
      "Structured extraction of scene numbers, locations, time of day, and characters involved.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 0v.375" />
      </svg>
    ),
  },
  {
    id: "shots",
    title: "Shot Lists",
    description:
      "Production-oriented shot lists with wide, medium, and close-up shots for each scene.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    ),
  },
  {
    id: "storyboard",
    title: "Storyboard Prompts",
    description:
      "Visual prompts with camera angles, mood, lighting, and environment for image generation.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v13.5A1.5 1.5 0 003.75 21z" />
      </svg>
    ),
  },
]

export default function ContentSelector({
  onGenerate,
  onBack,
  isGenerating,
  generatedContent,
}: {
  onGenerate: (type: ContentType) => void
  onBack: () => void
  isGenerating: ContentType | null
  generatedContent: Record<string, string>
}) {
  const [selected, setSelected] = useState<ContentType | null>(null)

  return (
    <section className="relative min-h-screen flex flex-col bg-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[180px] opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #6ee2f5, #6454f0, transparent 70%)" }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <p className="text-sm font-mono uppercase tracking-widest text-primary mb-3">
            Step 2 of 2
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Choose Your <span className="gradient-text">Output</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Select what you want to generate. Each module builds on your story to create
            production-ready assets.
          </p>
        </div>

        {/* Content type cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl w-full mb-10">
          {contentOptions.map((option, i) => {
            const hasContent = !!generatedContent[option.id]
            const isCurrentlyGenerating = isGenerating === option.id
            return (
              <button
                key={option.id}
                onClick={() => {
                  setSelected(option.id)
                  onGenerate(option.id)
                }}
                disabled={!!isGenerating}
                className={`group relative text-left rounded-xl p-6 border transition-all duration-300 animate-fade-in ${
                  isCurrentlyGenerating
                    ? "border-primary/50 bg-primary/5"
                    : hasContent
                      ? "border-primary/30 bg-card"
                      : "border-border bg-card hover:border-primary/30 hover:bg-card/80"
                } ${isGenerating && !isCurrentlyGenerating ? "opacity-50 cursor-not-allowed" : ""}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Status badge */}
                {hasContent && !isCurrentlyGenerating && (
                  <span className="absolute top-4 right-4 text-xs font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    Generated
                  </span>
                )}
                {isCurrentlyGenerating && (
                  <span className="absolute top-4 right-4 flex items-center gap-1.5 text-xs font-mono text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    Generating...
                  </span>
                )}

                <div className="flex items-start gap-4">
                  <div
                    className={`shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                      isCurrentlyGenerating || hasContent
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                    }`}
                  >
                    {option.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      {option.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            disabled={!!isGenerating}
            className="px-6 py-3 rounded-full text-sm font-medium text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground transition-all duration-200 disabled:opacity-50"
          >
            Back
          </button>
        </div>
      </div>
    </section>
  )
}
