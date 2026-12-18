import { existsSync, readFileSync } from "node:fs";
import type { Sale } from "./types.js";

// Load sales from the sales.json file.
export function loadSales(): Sale[] {
  // Check whether the file exists.
  if (!existsSync("sales.json")) {
    return [];
  }

  // Read the file content.
  const fileContent = readFileSync("sales.json", "utf8");

  // Convert JSON text into a list of sales.
  const sales: Sale[] = JSON.parse(fileContent);

  return sales;
}

// Calculate the total revenue from all sales.
export function totalRevenue(sales: Sale[]): number {
  let total = 0;

  for (const sale of sales) {
    total += sale.quantity * sale.priceKobo;
  }

  return total;
}

// Count the number of sales made with a particular payment method.
export function salesByMethod(
  sales: Sale[],
  method: Sale["method"]
): number {
  const filteredSales = sales.filter((sale) => sale.method === method);

  return filteredSales.length;
}


// Find the item with the highest total quantity sold.
export function bestSeller(sales: Sale[]): string | null {
  if (sales.length === 0) {
    return null;
  }

  const itemTotals: { [item: string]: number } = {};

  for (const sale of sales) {
    if (itemTotals[sale.item] === undefined) {
      itemTotals[sale.item] = 0;
    }

    itemTotals[sale.item] += sale.quantity;
  }

  let bestItem: string | null = null;
  let highestQuantity = 0;

  for (const item in itemTotals) {
    if (itemTotals[item] > highestQuantity) {
      highestQuantity = itemTotals[item];
      bestItem = item;
    }
  }

  return bestItem;
}
