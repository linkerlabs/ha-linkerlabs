import React, { createContext, useContext } from "react";

/**
 * React Context holding a reference to an element inside the Shadow DOM
 * where Radix UI primitives (<Select.Portal>, <Dialog.Portal>) should mount.
 */
export const PortalContext = createContext<HTMLElement | null>(null);

/**
 * Hook for shadcn/Radix components to retrieve the portal container.
 * When inside Shadow DOM, returns the container inside the shadow root.
 * When in standalone dev mode (outside shadow root), returns undefined (Radix defaults to document.body).
 */
export function usePortalContainer(): HTMLElement | undefined {
  const container = useContext(PortalContext);
  return container ?? undefined;
}

export interface PortalProviderProps {
  container: HTMLElement | null;
  children: React.ReactNode;
}

export const PortalProvider: React.FC<PortalProviderProps> = ({ container, children }) => {
  return (
    <PortalContext.Provider value={container}>
      {children}
    </PortalContext.Provider>
  );
};
