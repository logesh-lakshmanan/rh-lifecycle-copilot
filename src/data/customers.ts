import customersData from "@/data/customers.json";
import type { Customer } from "@/types/customer";

export const customers: Customer[] = customersData.customers as Customer[];

export const defaultCustomerId = customers[0].id;

export function getCustomerById(id: string): Customer | undefined {
  return customers.find((customer) => customer.id === id);
}
