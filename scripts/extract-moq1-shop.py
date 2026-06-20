"""Extract MOQ1 product catalog from downloaded HTML."""
import json
import re
from html import unescape
from pathlib import Path

SCRIPTS = Path(__file__).parent
BASE = "https://www.moq1.com"
STORE = "/doglegsolutions/normas-cafe"

PAGES = [
    ("moq1-home.html", "All"),
    ("moq1-t-shirts.html", "T-Shirts"),
    ("moq1-sweatshirts.html", "Sweatshirts & Hoodies"),
    ("moq1-outerwear.html", "Outerwear"),
]

CARD_PATTERN = re.compile(
    r'<a href="(/doglegsolutions/normas-cafe/product-[^"]+)"[^>]*data-pId="([^"]+)" data-name="([^"]+)"[^>]*>'
    r"(.*?)</a>",
    re.S,
)


def normalize_image_url(raw: str) -> str:
    url = unescape(raw.strip().strip("'\""))
    if url.startswith("//"):
        url = f"https:{url}"
    return url


def extract_image(card_html: str) -> str | None:
    bg = re.search(
        r"background-image:\s*url\(['\"]?(//content\.bespokelabs\.co/DynamicImageHandler\.ashx[^'\"]+)['\"]?\)",
        card_html,
    )
    if bg:
        return normalize_image_url(bg.group(1))
    img = re.search(
        r'<img[^>]+src="(//content\.bespokelabs\.co/[^"]+)"',
        card_html,
    )
    if img and "loading-product" not in img.group(1):
        return normalize_image_url(img.group(1))
    return None


def parse_products(html: str, category: str) -> list[dict]:
    products: list[dict] = []

    for m in CARD_PATTERN.finditer(html):
        href, pid, _data_name, card_body = m.groups()

        name_match = re.search(
            r'<div class="catalog-item-name[^"]*"><span>([^<]+)</span></div>',
            card_body,
        )
        price_match = re.search(
            r'<div class="catalog-item-price[^"]*">\s*<span>\$([0-9.]+)</span>',
            card_body,
        )
        if not name_match or not price_match:
            continue

        image = extract_image(card_body)
        products.append(
            {
                "id": pid,
                "name": name_match.group(1).strip(),
                "price": f"${float(price_match.group(1)):.2f}",
                "category": category,
                "href": f"{BASE}{href.replace('&amp;', '&')}",
                "image": image or "",
            }
        )

    return products


def parse_departments(html: str) -> list[dict]:
    deps: list[dict] = []
    dep_block = re.search(r"Departments.*?<ul>(.*?)</ul>", html, re.S)
    if not dep_block:
        return deps
    for m in re.finditer(
        r'href="(/doglegsolutions/normas-cafe[^"]*)"[^>]*>([^<]+)</a>',
        dep_block.group(1),
    ):
        href, label = m.groups()
        label = label.strip()
        if label and label.lower() not in ("normas cafe", "all"):
            deps.append({"name": label, "href": f"{BASE}{href}"})
    return deps


def write_shop_ts(out: dict, out_path: Path) -> None:
    ts = f'''export const shopStore = {json.dumps(out, indent=2)} as const;

export type ShopProduct = (typeof shopStore.products)[number];
export type ShopDepartment = (typeof shopStore.departments)[number];

export const shopCategories = [
  {{ id: "all", label: "All Products" }},
  {{ id: "t-shirts", label: "T-Shirts", match: "T-Shirts" }},
  {{ id: "sweatshirts", label: "Sweatshirts & Hoodies", match: "Sweatshirts & Hoodies" }},
  {{ id: "outerwear", label: "Outerwear", match: "Outerwear" }},
  {{ id: "drinkware", label: "Drinkware & Mugs", match: "drinkware" }},
] as const;

export type ShopCategoryId = (typeof shopCategories)[number]["id"];

export function filterShopProducts(categoryId: ShopCategoryId): ShopProduct[] {{
  if (categoryId === "all") return [...shopStore.products];
  if (categoryId === "drinkware") {{
    return shopStore.products.filter((p) =>
      (shopStore.drinkwareIds as readonly string[]).includes(p.id),
    );
  }}
  const cat = shopCategories.find((c) => c.id === categoryId);
  const match = cat && "match" in cat ? cat.match : undefined;
  if (!match || match === "drinkware") return [...shopStore.products];
  return shopStore.products.filter((p) => p.category === match);
}}

export function productHref(href: string) {{
  return href.replace(/&amp;/g, "&");
}}
'''
    out_path.write_text(ts, encoding="utf-8")


def main() -> None:
    all_products: list[dict] = []
    by_id: dict[str, dict] = {}
    departments: list[dict] = []

    for filename, category in PAGES:
        path = SCRIPTS / filename
        html = path.read_text(encoding="utf-8", errors="ignore")
        if "The request is blocked" in html:
            print(f"blocked: {filename}")
            continue
        if not departments:
            departments = parse_departments(html)
        for p in parse_products(html, category):
            existing = by_id.get(p["id"])
            if not existing:
                by_id[p["id"]] = p
                continue
            # Prefer category-specific listing and keep best image
            if existing["category"] == "All" and category != "All":
                p["image"] = p["image"] or existing["image"]
                by_id[p["id"]] = p
            elif not existing["image"] and p["image"]:
                existing["image"] = p["image"]

    all_products = list(by_id.values())
    drinkware = [
        p for p in all_products if any(k in p["name"].lower() for k in ("mug", "tumbler"))
    ]
    with_images = sum(1 for p in all_products if p["image"])

    out = {
        "storeUrl": f"{BASE}{STORE}",
        "tagline": "Buy more, save more! Savings start at just 4 units.",
        "description": "The official Norma's Cafe custom apparel and merchandise store — tees, hoodies, outerwear, drinkware, and more. Powered by MOQ1 on-demand printing.",
        "departments": departments
        or [
            {"name": "T-Shirts", "href": f"{BASE}{STORE}/t-shirts"},
            {"name": "Sweatshirts & Hoodies", "href": f"{BASE}{STORE}/sweatshirts"},
            {"name": "Outerwear", "href": f"{BASE}{STORE}/outerwear"},
            {"name": "Drinkware & Mugs", "href": f"{BASE}{STORE}"},
        ],
        "products": all_products,
        "drinkwareIds": [p["id"] for p in drinkware],
    }

    out_path = SCRIPTS.parent / "src" / "lib" / "data" / "shop.ts"
    write_shop_ts(out, out_path)
    print(f"Wrote {len(all_products)} products ({with_images} with images) to {out_path}")


if __name__ == "__main__":
    main()
