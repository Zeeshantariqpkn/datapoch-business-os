import { createContext, useContext, useState, ReactNode } from "react";

export interface BusinessData {
  business_name: string;
  industry: string;
  country: string;
  audience: string;
  description: string;

  business_plan: string;
  landing_page: string;
  marketing_plan: string;
  social_posts: string;
  email_campaign: string;
  pitch_deck: string;
}

interface ContextType {
  business: BusinessData | null;
  setBusiness: (data: BusinessData) => void;
}

const BusinessContext = createContext<ContextType>({
  business: null,
  setBusiness: () => {},
});

export function BusinessProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [business, setBusiness] = useState<BusinessData | null>(null);

  return (
    <BusinessContext.Provider
      value={{
        business,
        setBusiness,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  return useContext(BusinessContext);
}