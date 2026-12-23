import { createContext, useContext } from 'react';
import { usePersonalizationDraft } from '../hooks/usePersonalizationDraft';

const PersonalizationContext = createContext(null);

export function PersonalizationProvider({ children }) {
  const personalization = usePersonalizationDraft();
  return (
    <PersonalizationContext.Provider value={personalization}>
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  const ctx = useContext(PersonalizationContext);
  if (!ctx) {
    throw new Error('usePersonalization must be used within PersonalizationProvider');
  }
  return ctx;
}
