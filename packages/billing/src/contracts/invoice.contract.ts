export interface Invoice {
  id: string;
  customerId: string;
  amount: number;
  status: "draft" | "sent" | "paid";
  dueDate: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  amount: number;
  method: "card" | "bank";
}
