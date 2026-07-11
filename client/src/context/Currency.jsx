import { createContext, useContext, useState } from 'react';
import { USD_RATE } from '../data.js';

const CurrencyCtx = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('PHP');
  const toggle = () => setCurrency(c => (c === 'PHP' ? 'USD' : 'PHP'));
  const format = (php) => {
    if (php == null) return 'Varies';
    return currency === 'PHP'
      ? `₱${php.toLocaleString()}`
      : `$${(php / USD_RATE).toFixed(0)}`;
  };
  return <CurrencyCtx.Provider value={{ currency, toggle, format }}>{children}</CurrencyCtx.Provider>;
}

export const useCurrency = () => useContext(CurrencyCtx);
