import { Space_Grotesk, Archivo } from "next/font/google";

// Shared by the 2027 enquiry form and its thank-you page.
export const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--f-head" });
export const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body" });
