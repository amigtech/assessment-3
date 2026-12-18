export type PaymentMethod = "cash" | "transfer" | "pos";

export interface Sale {
  item: string;
  quantity: number;
  priceKobo: number;
  method: PaymentMethod;
}
