import { useState, useEffect } from 'react';
import { SavedPairing } from '@shared/schema';
import type { FontPairing } from '@shared/schema';

const STORAGE_KEY = 'fontpairer_saved_pairings';

export function useSavedPairings() {
  const [savedPairings, setSavedPairings] = useState<SavedPairing[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setSavedPairings(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading saved pairings:', error);
        setSavedPairings([]);
      }
    }
  }, []);

  const savePairing = (pairing: FontPairing, customText: { heading: string; subheading: string; body: string }) => {
    const savedPairing: SavedPairing = {
      id: `saved_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      pairing,
      customText,
      savedAt: new Date().toISOString(),
    };

    const updated = [savedPairing, ...savedPairings].slice(0, 20); // Keep max 20 saved pairings
    setSavedPairings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const removePairing = (id: string) => {
    const updated = savedPairings.filter(sp => sp.id !== id);
    setSavedPairings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const clearAllPairings = () => {
    setSavedPairings([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    savedPairings,
    savePairing,
    removePairing,
    clearAllPairings,
  };
}