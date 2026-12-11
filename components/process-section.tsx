import { processSteps } from '@/lib/site-data'
import Topography from '@/components/Topography'
import SoftAurora from './SoftAuroraProps'
import Prism from './SoftAuroraProps'

const toFa = (n: number) => n.toLocaleString('fa-IR')

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative  isolate h-[620px] scroll-mt-20 overflow-hidden bg-secondary text-secondary-foreground sm:h-[420px]"
    >
      <Topography
        className="z-0"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        color="#03B0B5"
        lineCount={22}
        lineWidth={1.2}
        majorLines
        elevation={1}
        foreground={0.55}
        scale={1}
        detail={0.35}
        tilt={32}
        speed={0.25}
        direction="forward"
        morph={0.2}
        glow={0.35}
        fog={0.35}
        brightness={1}
        opacity={0.8}
        mouseInteraction={true}
        hoverEffect="light"
        mouseRadius={1.0}
        mouseStrength={0.6}
        clickEffect="pulse"
        markers="plus"
        intro
      />


      <div className="absolute inset-0 z-[1] bg-secondary/55" aria-hidden="true" />
      <div className="absolute inset-0 z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-6 px-4 text-center sm:gap-8 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-2">
          <h2 className="text-2xl font-extrabold text-balance">مراحل چاپ سفارش</h2>
          <p className="text-sm text-secondary-foreground/70">از مشاوره تا تحویل، در ۷ گام</p>
        </div>
        <ol className="grid grid-cols-2 place-items-stretch gap-x-4 gap-y-6 text-center sm:grid-cols-4 lg:grid-cols-7">
          {processSteps.map((step, i) => (
            <li key={step.title} className="flex flex-col items-center gap-2 border-t-2 border-secondary-foreground/15 pt-3">
              <span className="text-sm font-black text-ink-yellow">{toFa(i + 1)}</span>
              <h3 className="text-sm font-bold leading-relaxed">{step.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
