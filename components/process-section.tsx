import { processSteps } from '@/lib/site-data'

const toFa = (n: number) => n.toLocaleString('fa-IR')

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 bg-secondary py-12 text-secondary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="text-2xl font-extrabold text-balance">مراحل چاپ سفارش</h2>
          <p className="text-sm text-secondary-foreground/70">از مشاوره تا تحویل، در ۷ گام</p>
        </div>
        <ol className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-7">
          {processSteps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-2 border-t-2 border-secondary-foreground/15 pt-3">
              <span className="text-sm font-black text-ink-yellow">{toFa(i + 1)}</span>
              <h3 className="text-sm font-bold leading-relaxed">{step.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
