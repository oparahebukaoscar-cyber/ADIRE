export interface Product {
  id: string;
  name: string;
  price: number;
  category: "ready-to-wear" | "bespoke";
  patternName: string; // e.g., "Olokun"
  images: string[];
  description: string;
}

export interface BespokeInquiry {
  userId: string;
  fabricId: string;
  measurements: {
    chest: number;
    shoulder: number;
    length: number;
  };
  status: "pending" | "tailoring" | "shipped";
}
