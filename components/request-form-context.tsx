"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import type { ServiceId } from "@/lib/site-content"

type RequestFormContextValue = {
  selectedService: ServiceId
  selectService: (serviceId: ServiceId) => void
}

const RequestFormContext = createContext<RequestFormContextValue | null>(null)

export function RequestFormProvider({ children }: { children: ReactNode }) {
  const [selectedService, setSelectedService] = useState<ServiceId>("subdomain")
  const value = useMemo(
    () => ({ selectedService, selectService: setSelectedService }),
    [selectedService],
  )

  return <RequestFormContext.Provider value={value}>{children}</RequestFormContext.Provider>
}

export function useRequestForm(): RequestFormContextValue {
  const context = useContext(RequestFormContext)
  if (!context) throw new Error("useRequestForm must be used inside RequestFormProvider")
  return context
}
