import { faqs } from '@/lib/site-data'
import { SectionHeading } from '@/components/section-heading'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-3 lg:px-8">
        <SectionHeading
          eyebrow="سوالات متداول"
          title="پاسخ پرسش‌های رایج"
          description="اگر پاسخ سوال خود را پیدا نکردید، با کارشناسان ما تماس بگیرید."
        />
        <Accordion dir="rtl" className="rounded-2xl bg-card px-5 text-right ring-1 ring-border lg:col-span-2">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger className="gap-4 py-5 text-right text-base font-bold text-foreground hover:no-underline **:data-[slot=accordion-trigger-icon]:mr-auto **:data-[slot=accordion-trigger-icon]:ml-0">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-right text-base leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
