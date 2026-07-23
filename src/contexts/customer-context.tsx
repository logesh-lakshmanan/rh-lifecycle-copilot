"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  customers,
  defaultCustomerId,
  getCustomerById,
} from "@/data/customers";
import type { Customer } from "@/types/customer";

interface CustomerContextValue {
  customerId: string;
  customer: Customer;
  setCustomerId: (id: string) => void;
  customers: Customer[];
}

const CustomerContext = createContext<CustomerContextValue | null>(null);

export function CustomerProvider({ children }: { children: React.ReactNode }) {
  const [customerId, setCustomerIdState] = useState(defaultCustomerId);

  const setCustomerId = useCallback((id: string) => {
    if (getCustomerById(id)) {
      setCustomerIdState(id);
    }
  }, []);

  const value = useMemo(() => {
    const customer = getCustomerById(customerId) ?? customers[0];
    return {
      customerId,
      customer,
      setCustomerId,
      customers,
    };
  }, [customerId, setCustomerId]);

  return (
    <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>
  );
}

export function useCustomer() {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error("useCustomer must be used within a CustomerProvider");
  }
  return context;
}
