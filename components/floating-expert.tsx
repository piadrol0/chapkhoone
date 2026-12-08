import { Headset } from 'lucide-react'

export function FloatingExpert() {
  return (
    <a
      href="#expert"
      className="fixed bottom-5 left-5 z-30 flex items-center gap-2 rounded-full bg-ink-magenta px-4 py-3 text-sm font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95 motion-reduce:transition-none"
    >
      <Headset className="size-5" aria-hidden="true" />
      <span>مشاوره رایگان</span>
    </a>
  )
}
