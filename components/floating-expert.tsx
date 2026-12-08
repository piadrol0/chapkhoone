import { Headset } from 'lucide-react'

export function FloatingExpert() {
  return (
    <a
      href="#expert"
      className="fixed bottom-5 left-5 z-30 flex items-center gap-2 rounded-full bg-ink-magenta px-3 py-3 font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105"
    >
      <Headset className="md:size-8 size-5" aria-hidden="true" />
      {/* ارتباط با کارشناس */}
    </a>
  )
}
