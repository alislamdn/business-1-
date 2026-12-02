"use client"

import type { ReactNode } from "react"
import { useRequestForm } from "@/components/request-form-context"
import type { ServiceId } from "@/lib/site-content"

type SelectServiceLinkProps = {
  serviceId: ServiceId
  className?: string
  children: ReactNode
}

export function SelectServiceLink({ serviceId, className, children }: SelectServiceLinkProps) {
  const { selectService } = useRequestForm()

  return (
    <a href="#website-form" className={className} onClick={() => selectService(serviceId)}>
      {children}
    </a>
  )
}
