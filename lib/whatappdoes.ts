export type Feature = {
  id: number;
  title: string;
  description: string;
  icon: string;
  offset: string;
};

export const WhatAppDoesArray: Feature[] = [
  {
    id: 1,
    title: "Expiry tracking",
    description:
      "Every delivery is logged with its batch code and expiry date, then counted down automatically. You see the date months before a shelf sweep finds it.",
    icon: "/whatitdoes/expired.svg",
    offset: "lg:pt-51",
  },
  {
    id: 2,
    title: "All stock in one place",
    description:
      "Every branch reports into the same list. When Branch 2 is short of an item Branch 1 is sitting on, you move stock instead of buying more.",
    icon: "/whatitdoes/stock.svg",
    offset: "lg:pt-73",
  },
  {
    id: 3,
    title: "SMS messages & digests",
    description:
      "A message grouped by expiry window, so the order you place this week can account for what is about to age out next month.",
    icon: "/whatitdoes/messages.svg",
    offset: "lg:pt-4.5",
  },
  {
    id: 4,
    title: "Low stock reorder alerts",
    description:
      "Set a minimum for each product, per branch. When a fast mover drops below it you are told the same day, before a customer asks for it.",
    icon: "/whatitdoes/low-stock.svg",
    offset: "lg:pt-26",
  },
];