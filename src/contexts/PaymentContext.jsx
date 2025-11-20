import { createContext, useContext, useCallback } from 'react';
import { useWalletClient } from 'wagmi';
import axios from 'axios';
import { withPaymentInterceptor, decodeXPaymentResponse } from 'x402-axios';

const PaymentContext = createContext();

export function PaymentProvider({ children }) {
  const { data: walletClient, isError, isLoading } = useWalletClient();

  const createSession = useCallback(async () => {
    if (!walletClient || !walletClient.account) {
      throw new Error('Please connect your wallet');
    }
    if (isError) throw new Error('Wallet not connected');
    if (isLoading) throw new Error('Wallet is loading');

    const baseClient = axios.create({
      baseURL: 'https://payments.vistara.dev',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const apiClient = withPaymentInterceptor(baseClient, walletClient);
    
    try {
      const response = await apiClient.post('/api/payment', { amount: '$0.50' });
      const paymentResponse = response.config.headers['X-PAYMENT'];
      
      if (!paymentResponse) throw new Error('Payment response is absent');
      
      const decoded = decodeXPaymentResponse(paymentResponse);
      console.log(`Payment successful: ${JSON.stringify(decoded)}`);
      
      return decoded;
    } catch (error) {
      console.error('Payment error:', error);
      throw error;
    }
  }, [walletClient, isError, isLoading]);

  return (
    <PaymentContext.Provider value={{ createSession }}>
      {children}
    </PaymentContext.Provider>
  );
}

export function usePaymentContext() {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePaymentContext must be used within PaymentProvider');
  }
  return context;
}