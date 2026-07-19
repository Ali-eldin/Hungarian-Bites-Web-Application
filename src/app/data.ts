type Menu = {
  id: number;
  slug: string;
  title: string;
  desc?: string;
  img?: string;
  color: string;
}[];

export const menu: Menu = [
  {
    id: 1,
    slug: "soups",
    title: " Hungarian Food",
    desc: "Hearty and flavorful soups, often made with paprika, fresh vegetables, and traditional meats.",
    img: "/temporary/s1.png",
    color: "white",
  },
  {
    id: 2,
    slug: "sides",
    title: "Sides",
    desc: "Traditional accompaniments like dumplings and fried breads, perfect for soaking up rich sauces.",
    img: "/temporary/s2.png",
    color: "white",
  },
  {
    id: 3,
    slug: "desserts",
    title: "Desserts",
    desc: "Sweet treats and pastries, from creamy cakes to cinnamon-coated chimney cakes, full of traditional flavor.",
    img: "/temporary/s3.png",
    color: "white",
  },
];