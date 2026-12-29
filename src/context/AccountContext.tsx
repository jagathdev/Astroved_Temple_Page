import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AccountContextValue {
  isOpen: boolean;
  openAccount: () => void;
  closeAccount: () => void;
  sankalpaProfile: {
    devoteeName: string;
    birthStar: string;
    email: string;
  };
  updateSankalpaProfile: (profile: {
    devoteeName: string;
    birthStar: string;
    email: string;
  }) => void;
}

const AccountContext = createContext<AccountContextValue | undefined>(undefined);

/**
 * Lightweight UI bridge for AstroVed account & Sankalpa details.
 * Preserves existing login/checkout systems without inventing fake auth APIs.
 */
export function AccountProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sankalpaProfile, setSankalpaProfile] = useState({
    devoteeName: '',
    birthStar: '',
    email: '',
  });

  return (
    <AccountContext.Provider
      value={{
        isOpen,
        openAccount: () => setIsOpen(true),
        closeAccount: () => setIsOpen(false),
        sankalpaProfile,
        updateSankalpaProfile: setSankalpaProfile,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error('useAccount must be used inside AccountProvider');
  return ctx;
}
