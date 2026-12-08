export type OrderLine = {
  productId: number;
  productName: string;
  quantity: number;
  unitPriceInCents: number;
};

export type Order = {
  id: number;
  createdAt: string;
  totalInCents: number;
  fullName: string;
  street: string;
  postalCode: string;
  city: string;
  items: OrderLine[];
};
