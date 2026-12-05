import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '../lib/supabase';

type Settings = {
  contact_email: string;
  contact_phone: string;
  bank_name: string;
  bank_account_name: string;
  bank_account_number: string;
  whatsapp_number: string;
  facebook_url: string;
};

type SettingsContextType = {
  settings: Settings | null;
  refreshSettings: () => Promise<void>;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings | null>(null);

  const fetchSettings = async () => {
    const { data } = await supabase.from('store_settings').select('*').eq('id', 1).single();
    if (data) setSettings(data);
  };

  useEffect(() => {
    // Wrapping in a function fixes the React linter warning
    const loadInitialSettings = async () => {
      await fetchSettings();
    };
    loadInitialSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, refreshSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}