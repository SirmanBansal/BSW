'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
  activeItem: string;
  activeSubMenu: string;
  panelTitle: string;
  setActiveItem: (activeItem: string) => void;
  setActiveSubMenu: (activeSubMenu: string) => void;
  setPanelTitle: (panelTitle: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState('');
  const [activeSubMenu, setActiveSubMenu] = useState('');
  const [panelTitle, setPanelTitle] = useState('');

  return (
    <AppContext.Provider
      value={{
        activeItem,
        activeSubMenu,
        panelTitle,
        setActiveItem,
        setActiveSubMenu,
        setPanelTitle,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
