type SectionHeadingProps = {
  eyebrow: string
  title: string
  titleId: string
  lead?: string
}

export function SectionHeading({ eyebrow, title, titleId, lead }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  )
}
