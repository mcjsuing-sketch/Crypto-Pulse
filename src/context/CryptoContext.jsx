import { createContext, useContext } from 'react';
import { useFetchCrypto } from '../hooks/useFetchCrypto';

const CryptoContext = createContext();

export const CryptoProvider = ({ children }) => {
  const { coins, loading, error } = useFetchCrypto();

  return (
    <CryptoContext.Provider value={{ coins, loading, error }}>
      {children}
    </CryptoContext.Provider>
  );
};

export const useCrypto = () => {
  const context = useContext(CryptoContext);
  if (!context) {
    throw new Error('useCrypto must be used within CryptoProvider');
  }
  return context;
};