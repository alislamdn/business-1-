import { AcademySection } from "@/components/academy-section"
import { FaqSection } from "@/components/faq-section"
import { Hero } from "@/components/hero"
import { IntakeSection } from "@/components/intake-section"
import { OfferingsSection } from "@/components/offerings-section"
import { PricingSection } from "@/components/pricing-section"
import { RequestFormProvider } from "@/components/request-form-context"

export default function HomePage() {
  return (
    <main>
      <RequestFormProvider>
        <Hero />
        <OfferingsSection />
        <AcademySection />
        <PricingSection />
        <IntakeSection />
      </RequestFormProvider>
      <FaqSection />
    </main>
  )
}
