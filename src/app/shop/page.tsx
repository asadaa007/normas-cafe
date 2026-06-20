import type { Metadata } from "next";
import { ShopContent } from "@/components/pages/shop-content";
import { shopStore } from "@/lib/data/shop";

export const metadata: Metadata = {
  title: "Shop",
  description: shopStore.description,
};

export default function ShopPage() {
  return <ShopContent />;
}
