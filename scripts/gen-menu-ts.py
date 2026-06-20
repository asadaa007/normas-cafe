import json

data = json.load(open("scripts/extracted-data.json", encoding="utf-8"))
menu = data["menu"]


def ts_str(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')


def render_items(items):
    lines = []
    for item in items:
        parts = [f'name: "{ts_str(item["name"])}"', f'price: "{ts_str(item["price"])}"']
        if item.get("description"):
            parts.append(f'description: "{ts_str(item["description"])}"')
        if item.get("featured"):
            parts.append("featured: true")
        lines.append("      { " + ", ".join(parts) + " },")
    return "\n".join(lines)


def render_cats(cats):
    blocks = []
    for cat in cats:
        blocks.append(
            f'''  {{
    id: "{cat["id"]}",
    name: "{ts_str(cat["name"])}",
    items: [
{render_items(cat["items"])}
    ],
  }}'''
        )
    return ",\n".join(blocks)


total = sum(len(c["items"]) for c in menu["breakfast"]) + sum(
    len(c["items"]) for c in menu["lunchDinner"]
)
out = f"""// Auto-generated from live normascafe.com menu — {total} items

export interface MenuItem {{
  name: string;
  price: string;
  description?: string;
  featured?: boolean;
}}

export interface MenuCategory {{
  id: string;
  name: string;
  items: MenuItem[];
}}

export const breakfastMenu: MenuCategory[] = [
{render_cats(menu["breakfast"])}
];

export const lunchDinnerMenu: MenuCategory[] = [
{render_cats(menu["lunchDinner"])}
];

export const allMenuCategories = [...breakfastMenu, ...lunchDinnerMenu];
export const totalMenuItems = {total};
"""
open("src/lib/data/menu-full.ts", "w", encoding="utf-8").write(out)
print(f"Generated menu-full.ts with {total} items")
