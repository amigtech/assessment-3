import {
  loadSales,
  totalRevenue,
  salesByMethod,
  bestSeller,
} from "./report.js";

// Load all sales records.
const sales = loadSales();

// Calculate the total revenue.
const revenue = totalRevenue(sales);

// Count sales by payment method.
const cashSales = salesByMethod(sales, "cash");
const transferSales = salesByMethod(sales, "transfer");
const posSales = salesByMethod(sales, "pos");

// Find the best-selling item.
const topItem = bestSeller(sales);

// Display the sales report.

console.log("SALES REPORT");
console.log("------------");

console.log(
  `The total revenue from all sales is ₦${(revenue / 100).toLocaleString("en-NG")}.`,
);

console.log(`There were ${cashSales} cash transactions.`);
console.log(`There were ${transferSales} transfer transactions.`);
console.log(`There were ${posSales} POS transactions.`);

if (topItem !== null) {
  console.log(`The best-selling item is ${topItem}.`);
} else {
  console.log("There are no sales records available.");
}
