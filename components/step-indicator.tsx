"use client"

const steps = [
  { label: "Home" },
  { label: "About" },
  { label: "Input" },
  { label: "Generate" },
  { label: "Output" },
]

export default function StepIndicator({ current }: { current: number }) {
  if (current === 0) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-4 px-4 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="flex items-center gap-1">
        {steps.map((step, i) => {
          if (i === 0) return null
          const isActive = i === current
          const isDone = i < current
          return (
            <div key={step.label} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "text-background"
                      : isDone
                        ? "text-background"
                        : "bg-muted text-muted-foreground"
                  }`}
                  style={
                    isActive || isDone
                      ? { background: "linear-gradient(135deg, #6ee2f5, #6454f0)" }
                      : undefined
                  }
                >
                  {isDone ? (
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    i
                  )}
                </div>
                <span
                  className={`text-[10px] mt-1 hidden md:block ${
                    isActive ? "text-primary font-medium" : isDone ? "text-foreground/60" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`w-8 md:w-12 h-px mx-1 transition-colors duration-300 ${
                    isDone ? "bg-primary/50" : "bg-border"
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
