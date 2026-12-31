export interface Order {
  id: string;
  customer: string;
  total: number;
  status: "pending" | "shipped" | "delivered";
}

export interface OrderTableProps {
  orders: Order[];
}
