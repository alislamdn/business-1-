import { SelectServiceLink } from "@/components/select-service-link"
import { whatsappHref } from "@/lib/contact"
import { contact } from "@/lib/site-content"

const modules = [
  {
    title: "Modern HTML5 & Semantic Web",
    description:
      "Master clean markup, semantic elements, accessibility, forms, media assets, and SEO-friendly structural layouts.",
    highlight: "Hands-on coding projects",
  },
  {
    title: "Tailwind CSS & Responsive UI",
    description:
      "Craft modern mobile-first web pages, responsive grids, dark mode themes, fluid typography, and clean interactions.",
    highlight: "Production-grade styling",
  },
  {
    title: "JavaScript & React Foundations",
    description:
      "Interactive state, props, modern component architecture, events, forms handling, and dynamic user interfaces.",
    highlight: "Modern component development",
  },
  {
    title: "Portals, Subdomains & Deploy",
    description:
      "Understand Hifz and school portal structures, subdomain setup, custom domain mapping, and live cloud deployment.",
    highlight: "Launch your real website",
  },
]

const enrollmentPoints = ["Direct mentor support", "Certificate of completion"]

export function AcademySection() {
  return (
    <section id="academy" className="section section-tinted" aria-labelledby="academy-title">
      <div className="wrap academy-layout">
        <div>
          <p className="eyebrow">D Webskill Academy</p>
          <h2 id="academy-title">Developing Webskill Course • $50.00</h2>
          <p className="lead">
            Empowering students, madrasah youth, and emerging developers with hands-on web development training. Learn
            modern web design, responsive layouts, React fundamentals, and live site deployment.
          </p>
          <p className="tag-line">Pure web development skills • Hands-on mentorship • No bots or cybersecurity</p>

          <div className="card enroll-card">
            <h3>Enroll in Al-Islam D Webskill Academy</h3>
            <p className="price">
              $50.00 <span>one-time fee</span>
            </p>
            <p className="muted">
              Step-by-step guidance tailored for youth and academic students. Build real projects, gain practical dev
              skills, and create custom websites for schools, businesses, or personal portfolios.
            </p>
            <ul className="check-list">
              {enrollmentPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <SelectServiceLink serviceId="webskill-course" className="btn btn-block">
              Enroll for $50.00 (fill form)
            </SelectServiceLink>
            <a
              className="text-link"
              href={whatsappHref(
                contact.whatsapp.number,
                "Hi Al-Islam D Webskill Academy, I want to learn more about the $50 course.",
              )}
            >
              WhatsApp course advisor
            </a>
          </div>
        </div>

        <ol className="module-list">
          {modules.map((module, index) => (
            <li key={module.title} className="card module">
              <span className="module-number">Module {index + 1}</span>
              <h3>{module.title}</h3>
              <p className="muted">{module.description}</p>
              <p className="module-highlight">{module.highlight}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
