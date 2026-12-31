// Sample items. Replace with the shop's real stock and photos.
export const categories = ["All", "Sarees", "Dress material", "Men's fabric", "Festive wear"] as const;
export type Category = Exclude<(typeof categories)[number], "All">;

export type Product = { id: string; name: string; detail: string; category: Category };

export const products: Product[] = [
  { id: "saree-paithani", name: "Paithani style saree", detail: "Zari border with contrast pallu", category: "Sarees" },
  { id: "saree-silk", name: "Wedding silk saree", detail: "Rich colours for functions", category: "Sarees" },
  { id: "saree-cotton", name: "Cotton saree", detail: "Light and comfortable", category: "Sarees" },
  { id: "saree-daily", name: "Daily wear saree", detail: "Easy to wash and drape", category: "Sarees" },
  { id: "dress-cotton", name: "Cotton dress material", detail: "Top, bottom and dupatta", category: "Dress material" },
  { id: "dress-printed", name: "Printed dress material", detail: "Unstitched three-piece sets", category: "Dress material" },
  { id: "men-shirting", name: "Shirting fabric", detail: "Stripes and soft solids", category: "Men's fabric" },
  { id: "men-check", name: "Check shirting", detail: "Casual and office checks", category: "Men's fabric" },
  { id: "men-suiting", name: "Suiting and trouser fabric", detail: "Unstitched, in dark shades", category: "Men's fabric" },
  { id: "festive-lehenga", name: "Festive lehenga", detail: "For weddings and sangeet", category: "Festive wear" },
  { id: "festive-teal", name: "Designer lehenga", detail: "Contrast blouse and dupatta", category: "Festive wear" },
];
