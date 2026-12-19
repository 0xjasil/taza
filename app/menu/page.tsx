import type { Metadata } from "next";
import MenuClient from "@/components/MenuClient";

export const metadata: Metadata = {
  title: "Menu | Taza Mandi Kottakkal & Tirur",
  description:
    "Full menu of Taza Mandi: Chicken Mandi, Beef Mandi, Mutton Mandi, Kuzhi Mandi, Al-Faham, Mandi rice, fresh lime drinks, and more. Dine in at Kottakkal or Tirur, Keralam.",
};

export default function MenuPage() {
  return <MenuClient />;
}
