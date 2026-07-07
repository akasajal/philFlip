"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type BreadcrumbContextValue = {
  currentLabel: string | undefined;
  setCurrentLabel: (label: string | undefined) => void;
};

const BreadcrumbContext = createContext<BreadcrumbContextValue | null>(null);

type BreadcrumbProviderProps = {
  children: ReactNode;
};

export function BreadcrumbProvider({ children }: BreadcrumbProviderProps) {
  const [currentLabel, setCurrentLabel] = useState<string | undefined>();
  const value = useMemo(
    () => ({
      currentLabel,
      setCurrentLabel,
    }),
    [currentLabel],
  );

  return (
    <BreadcrumbContext.Provider value={value}>
      {children}
    </BreadcrumbContext.Provider>
  );
}

export function useBreadcrumbLabel() {
  const context = useContext(BreadcrumbContext);

  if (context === null) {
    throw new Error("useBreadcrumbLabel must be used within BreadcrumbProvider.");
  }

  return context;
}
