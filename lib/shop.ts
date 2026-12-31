// Everything the shop owner may want to change lives in this file and products.ts.
export const shop = {
  name: "Pushpanjali Collection",
  marathiName: "पुष्पांजली कलेक्शन",
  area: "Kapada Line, Wardha",
  address: "Socialist Square, Main Road, Kapada Line, Mahadevpura, Wardha, Maharashtra 442001",
  phone: "+919923023888",
  phoneLabel: "+91 99230 23888",
  whatsapp: "919923023888", // confirm that this number is on WhatsApp
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=20.7395636,78.6000815&query_place_id=ChIJ-X9Zhg1_1DsRIWCsQEK7vOA",
  // Set to false once the owner has approved the details and photos.
  isDemo: true,
};

// 0 = Sunday. Times are minutes after midnight, India time. null = closed.
const day: [number, number] = [11 * 60, 21 * 60];
export const hours: ([number, number] | null)[] = [day, day, day, day, day, null, day];
export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const waLink = (text: string) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;
