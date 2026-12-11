import { SectionHeading } from '@/components/section-heading'
import { ExpertCarousel } from '@/components/expert-carousel'

export function ExpertSection() {
  return (
    <section id="expert" className="scroll-mt-20 bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="کارشناس"
            title="مشاوره تخصصی و رایگان پیش از سفارش"
            description="کارشناسان ما در انتخاب بهترین کاغذ، روش چاپ و خدمات تکمیلی متناسب با بودجه شما راهنمایی‌تان می‌کنند."
          />
          <ExpertCarousel />
        </div>
      </div>
    </section>
  )
}
