import type { Metadata } from "next";
import { MenuContent } from "@/components/pages/menu-content";
import { totalMenuItems } from "@/lib/data/menu-full";

export const metadata: Metadata = {
  title: "Menus",
  description: `View Norma's Cafe full menu — ${totalMenuItems} items including eNORMAus chicken fried steak, blue plate specials, and Mile-High Pies. Breakfast served all day.`,
};

export default function MenuPage() {
  return <MenuContent />;
}
