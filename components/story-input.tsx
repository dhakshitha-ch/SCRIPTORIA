"use client"

import { useState } from "react"

const genres = [
  "Drama",
  "Comedy",
  "Thriller",
  "Sci-Fi",
  "Horror",
  "Romance",
  "Action",
  "Documentary",
  "Fantasy",
  "Mystery",
]

const durations = [
  "Short (1-5 min)",
  "Medium (5-15 min)",
  "Standard (15-30 min)",
  "Feature (30-60 min)",
  "Full Feature (60+ min)",
]

export default function StoryInput({
  onNext,
  onBack,
  initialData,
}: {
  onNext: (data: { story: string; genre: string; duration: string }) => void
  onBack: () => void
  initialData?: { story: string; genre: string; duration: string }
}) {
  const [story, setStory] = useState(initialData?.story || "")
  const [genre, setGenre] = useState(initialData?.genre || "")
  const [duration, setDuration] = useState(initialData?.duration || "")
  const [error, setError] = useState("")

  const handleSubmit = () => {
    if (story.trim().length < 50) {
      setError("Please describe your story in at least 50 characters to generate quality results.")
      return
    }
    if (!genre) {
      setError("Please select a genre.")
      return
    }
    if (!duration) {
      setError("Please select a duration.")
      return
    }
    setError("")
    onNext({ story: story.trim(), genre, duration })
  }

  return (
    <section className="relative min-h-screen flex flex-col bg-background overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[160px] opacity-[0.08]"
          style={{ background: "radial-gradient(circle, #6ee2f5, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[160px] opacity-[0.08]"
          style={{ background: "radial-gradient(circle, #6454f0, transparent 70%)" }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <p className="text-sm font-mono uppercase tracking-widest text-primary mb-3">
            Step 1 of 2
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Tell Us Your <span className="gradient-text">Story</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Describe the concept, plot, or premise of your film. The more detail you
            provide, the richer the output.
          </p>
        </div>

        {/* Form */}
        <div className="w-full max-w-2xl space-y-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
          {/* Story textarea */}
          <div>
            <label htmlFor="story" className="block text-sm font-medium text-foreground mb-2">
              Your Story Idea
            </label>
            <textarea
              id="story"
              rows={6}
              value={story}
              onChange={(e) => {
                setStory(e.target.value)
                if (error) setError("")
              }}
              placeholder="A retired astronaut discovers a mysterious signal coming from a moon base that was abandoned decades ago. As she investigates, she uncovers a secret that could change humanity's understanding of space exploration..."
              className="w-full rounded-xl bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all duration-200 resize-none leading-relaxed"
            />
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-xs text-muted-foreground">
                {story.length < 50 ? `${50 - story.length} more characters needed` : "Looking good!"}
              </span>
              <span className="text-xs text-muted-foreground">{story.length} chars</span>
            </div>
          </div>

          {/* Genre selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Genre
            </label>
            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    setGenre(g)
                    if (error) setError("")
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                    genre === g
                      ? "border-primary/60 text-primary bg-primary/10"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Duration selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Target Duration
            </label>
            <div className="flex flex-wrap gap-2">
              {durations.map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setDuration(d)
                    if (error) setError("")
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                    duration === d
                      ? "border-primary/60 text-primary bg-primary/10"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Error message */}
          {error && (
            <p className="text-sm text-destructive animate-fade-in">{error}</p>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={onBack}
              className="px-6 py-3 rounded-full text-sm font-medium text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground transition-all duration-200"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="px-8 py-3 rounded-full text-sm font-semibold text-background transition-all duration-200 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #6ee2f5, #6454f0)" }}
            >
              Generate Content
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
