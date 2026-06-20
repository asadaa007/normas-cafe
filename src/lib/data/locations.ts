export type LocationType = "dine-in" | "pickup-delivery";

export interface Location {
  id: string;
  name: string;
  slug: string;
  type: LocationType;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  hours: string;
  hoursNote?: string;
  mapUrl: string;
  isFlagship?: boolean;
  description: string;
  image: string;
  giftCardUrl?: string;
}

export const locations: Location[] = [
  {
    id: "oak-cliff",
    name: "Oak Cliff",
    slug: "oak-cliff",
    type: "dine-in",
    address: "1123 W. Davis St.",
    city: "Dallas",
    state: "TX",
    zip: "75208",
    phone: "(214) 946-4711",
    hours: "7am – 8pm daily",
    mapUrl:
      "http://maps.google.com/maps?q=Norma's+Cafe+oak+cliff+tx&hl=en&sll=32.877281,-96.805344&sspn=0.536876,0.568542&vpsrc=0&z=14",
    isFlagship: true,
    description:
      "Our original home since 1956 — the Oak Cliff institution on historic Davis Street where generations have gathered for scratch-made comfort food.",
    image:
      "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/IMG_1549.webp",
    giftCardUrl:
      "https://egiftcards.spoton.com/9370/6297e2ea24b4c4338bb359d8?source=olo-web",
  },
  {
    id: "north-dallas",
    name: "North Dallas",
    slug: "north-dallas",
    type: "dine-in",
    address: "17721 N. Dallas Parkway #130",
    city: "Dallas",
    state: "TX",
    zip: "75287",
    phone: "(972) 380-8646",
    hours: "7am – 8pm daily",
    mapUrl:
      "http://maps.google.com/maps?q=Norma's+Cafe,+Dallas+Parkway,+Dallas,+TX&hl=en&view=map&cid=12915383388714548914&z=17&vpsrc=0&iwloc=A",
    description:
      "Serving North Dallas families and office lunch crowds with the same Texas-size plates and warm hospitality since 2009.",
    image:
      "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery5.webp",
    giftCardUrl:
      "https://egiftcards.spoton.com/9370/6297e30024b4c4334f46fe6b?source=olo-web",
  },
  {
    id: "frisco",
    name: "Frisco",
    slug: "frisco",
    type: "dine-in",
    address: "8300 Gaylord Parkway #19",
    city: "Frisco",
    state: "TX",
    zip: "75034",
    phone: "(972) 712-2233",
    hours: "7am – 8pm daily",
    mapUrl:
      "https://www.google.com/maps/place/Norma's+Cafe/@33.1036893,-96.8139839,17z",
    description:
      "Comfort food steps from Stonebriar Mall — breakfast all day, blue plate specials, and Mile-High Pies for the whole family.",
    image:
      "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery8.webp",
    giftCardUrl:
      "https://egiftcards.spoton.com/9370/6297e3c824b4c4334f46fe96?source=olo-web",
  },
  {
    id: "park-lane",
    name: "Park Lane",
    slug: "park-lane",
    type: "dine-in",
    address: "9100 N. Central Expressway, Suite 151",
    city: "Dallas",
    state: "TX",
    zip: "75231",
    phone: "(214) 361-8646",
    hours: "7am – 8pm daily",
    mapUrl:
      "https://www.google.com/maps/place/Norma's+Cafe/@32.872618,-96.7709317,17z",
    description:
      "A neighborhood cafe across from NorthPark — perfect for breakfast meetings, family dinners, and legendary chicken fried steak.",
    image:
      "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery15.webp",
    giftCardUrl:
      "https://egiftcards.spoton.com/9370/6297e23a24b4c4334f46fdff?source=olo-web",
  },
  {
    id: "plano",
    name: "Plano",
    slug: "plano",
    type: "dine-in",
    address: "605 W 15th St",
    city: "Plano",
    state: "TX",
    zip: "75075",
    phone: "(214) 440-2748",
    hours: "7am – 8pm daily",
    mapUrl:
      "https://www.google.com/maps/place/Norma's+Cafe/@33.0203426,-96.7150085,17z",
    description:
      "Plano's home for homestyle cooking — just off 75 and Alma, with all-day breakfast and scratch-made sides.",
    image:
      "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery12.webp",
    giftCardUrl:
      "https://egiftcards.spoton.com/9370/6297e13b9adef397d19907f9?source=olo-web",
  },
  {
    id: "garland",
    name: "Garland On-The-Go",
    slug: "garland",
    type: "pickup-delivery",
    address: "520 Shepherd Drive",
    city: "Garland",
    state: "TX",
    zip: "75042",
    phone: "(972) 820-5871",
    hours: "7am – 8pm daily",
    mapUrl: "https://maps.app.goo.gl/Qa13UfWXQVnFLjks9",
    description:
      "Pickup and delivery only inside Revolving Kitchen — classic Norma's favorites via DoorDash, Uber Eats, and Grubhub.",
    image:
      "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery20.webp",
  },
  {
    id: "fairview",
    name: "Fairview",
    slug: "fairview",
    type: "pickup-delivery",
    address: "146 Town Place",
    city: "Fairview",
    state: "TX",
    zip: "75069",
    phone: "(972) 820-5871",
    hours: "7am – 8pm daily",
    hoursNote: "Sun–Thu until 9pm · Fri–Sat until 9pm",
    mapUrl: "https://maps.app.goo.gl/b7hsw64zZ87Fr8zv6",
    description:
      "Revolving Kitchen pickup and delivery serving Heath, Rockwall, and surrounding communities.",
    image:
      "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery25.webp",
  },
];

export function getLocationBySlug(slug: string) {
  return locations.find((l) => l.slug === slug);
}
