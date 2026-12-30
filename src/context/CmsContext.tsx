import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { defaultSiteCms } from '../data/defaultCms';
import type { SiteCmsData } from '../types/cms';

interface CmsContextValue {
  cms: SiteCmsData;
  loading: boolean;
  refreshCms: () => Promise<void>;
  setCmsLocal: (next: SiteCmsData) => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function applyThemeCssVariables(cms: SiteCmsData): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--cv-primary', cms.theme.primaryColor || '#D1B419');
  root.style.setProperty('--cv-primary-dark', cms.theme.primaryDarkColor || '#A88F10');
  root.style.setProperty('--cv-primary-ink', cms.theme.primaryDarkColor === '#A88F10' ? '#72620E' : (cms.theme.primaryDarkColor || '#72620E'));
  root.style.setProperty('--cv-accent', cms.theme.accentColor || '#ECD660');
  root.style.setProperty('--cv-light-green', cms.theme.lightGreenColor || '#92C348');
  root.style.setProperty('--cv-dark-surface', cms.theme.darkSurfaceColor || '#121410');
  root.style.setProperty('--cv-dark-card', cms.theme.darkCardColor || '#1E221B');
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [cms, setCms] = useState<SiteCmsData>(defaultSiteCms);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshCms = useCallback(async () => {
    if (
      typeof window !== 'undefined' &&
      window.location.hostname.endsWith('.github.io')
    ) {
      setCms(defaultSiteCms);
      applyThemeCssVariables(defaultSiteCms);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/cms', { cache: 'no-store' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) return;
      const data = (await res.json()) as { cms?: SiteCmsData };
      if (data.cms && data.cms.business) {
        setCms(data.cms);
        applyThemeCssVariables(data.cms);
      }
    } catch {
      // Keep fallback default CMS when running standalone static preview
    } finally {
      setLoading(false);
    }
  }, []);

  const setCmsLocal = useCallback((next: SiteCmsData) => {
    setCms(next);
    applyThemeCssVariables(next);
  }, []);

  useEffect(() => {
    applyThemeCssVariables(defaultSiteCms);
    void refreshCms();

    const onUpdated = () => {
      void refreshCms();
    };
    window.addEventListener('clearview:cms-updated', onUpdated);
    return () => {
      window.removeEventListener('clearview:cms-updated', onUpdated);
    };
  }, [refreshCms]);

  return (
    <CmsContext.Provider value={{ cms, loading, refreshCms, setCmsLocal }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used inside LanguageProvider / CmsProvider');
  }
  return ctx;
}
