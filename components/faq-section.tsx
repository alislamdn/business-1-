import { SectionHeading } from "@/components/section-heading"
import { whatsappHref } from "@/lib/contact"
import { contact } from "@/lib/site-content"

const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Business websites start at $100.00 on a subdomain or $125.00 on a real custom domain. Hifz, madrasah, school, and nonprofit websites range from $100 to $125. Custom LMS and portals are priced individually.",
  },
  {
    question: "What is included with the subdomain website?",
    answer:
      "Fast setup on your custom subdomain, full mobile responsive design, WhatsApp and SMS contact integration, interactive client intake forms, and fast cloud hosting.",
  },
  {
    question: "What do I get with a real domain?",
    answer:
      "A full custom .com or .org domain, SSL encryption with HTTPS, professional business identity and branding, WhatsApp, SMS and direct inquiries, and priority updates with revision support.",
  },
  {
    question: "What does the Webskill course cover?",
    answer:
      "HTML5 semantic web, Tailwind CSS and responsive UI, JavaScript and React foundations, and portals, subdomains, and live deployment. The one-time fee is $50.00 and includes direct mentor support and a certificate of completion.",
  },
  {
    question: "Can you update a website I already have?",
    answer: "Yes. Choose the website update option in the form to request changes to an existing site.",
  },
  {
    question: "How do I get started?",
    answer:
      "Fill out the website form on this page, then send the prepared request to our WhatsApp or SMS line.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="wrap">
        <SectionHeading
          eyebrow="Questions & inquiries"
          title="Common questions about our websites and courses"
          titleId="faq-title"
          lead="Ask about subdomain websites, real domains, Hifz and madrasah sites, Webskill courses, or website updates."
        />
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <div className="faq-footer">
          <a
            className="btn btn-secondary"
            href={whatsappHref(
              contact.whatsapp.number,
              "Hi Al-Islam MD, I have a question before submitting the form",
            )}
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
