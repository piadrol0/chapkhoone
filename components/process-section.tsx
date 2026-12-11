import { processSteps } from '@/lib/site-data'
import Topography from '@/components/Topography'
import ScrollStack, { ScrollStackItem } from '@/components/react-bits/scroll-stack'

const toFa = (n: number) => n.toLocaleString('fa-IR')

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative isolate scroll-mt-20 overflow-hidden bg-secondary py-12 text-secondary-foreground"
    >
      <Topography
        className="z-0"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        color="#00afb3"
        lineCount={28}
        lineWidth={2.2}
        majorLines
        elevation={10}
        foreground={0.55}
        scale={1.5}
        detail={0.1}
        tilt={38}
        speed={0.12}
        direction="left"
        morph={0.35}
        glow={0.35}
        fog={0.45}
        brightness={1}
        opacity={0.8}
        mouseInteraction={true}
        hoverEffect="light"
        mouseRadius={1.4}
        mouseStrength={0.45}
        clickEffect="pulse"
        markers="plus"
        intro
      />
      <div className="absolute inset-0 z-[1] bg-secondary/55" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4 text-center sm:gap-8 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-2">
          <h2 className="text-2xl font-extrabold text-balance">مراحل چاپ سفارش</h2>
          <p className="text-sm text-secondary-foreground/70">از مشاوره تا تحویل، در ۷ گام</p>
        </div>
        <ScrollStack
          useWindowScroll
          className="w-full max-w-2xl text-right"
          itemDistance={90}
          itemStackDistance={18}
          stackPosition="20%"
          baseScale={0.92}
          itemScale={0.035}
          tiltAmount={1.5}
          smoothScroll={false}
        >
          {processSteps.map((step, i) => (
            <ScrollStackItem
              key={step.title}
              itemClassName="h-44 border border-white/15 bg-secondary/95 p-6 text-secondary-foreground backdrop-blur-md sm:h-40"
            >
              <span className="text-sm font-black text-ink-yellow">{toFa(i + 1)}</span>
              <h3 className="mt-3 text-lg font-bold leading-relaxed">{step.title}</h3>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  )
}
