export type Testimonial = {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  quote: string;
};

export const TestimonialsArray: Testimonial[] = [
  {
    id: 1,
    name: "Enael Pata",
    handle: "@enaelPa",
    avatar: "/testimonials/c1.jpg",
    quote:
      "We used to find expired syrups on the back shelf during audits. Now my staff pick the product from the dropdown, set the expiry date, and I get an email before anything gets close to 30 days.",
  },
  {
    id: 2,
    name: "David M",
    handle: "@davidmiller_rx",
    avatar: "/testimonials/c2.jpg",
    quote: "Zero expired stock last month. That’s a first for us.",
  },
  {
    id: 3,
    name: "Kevin R",
    handle: "@kevinross_ops",
    avatar: "/testimonials/c3.jpg",
    quote:
      "No scanner, no complicated setup. My cashier just types a new product name, the AI fills in the details, sets the date, and we’re done in seconds.",
  },
  {
    id: 4,
    name: "Tyler B.",
    handle: "@tylerbrooks",
    avatar: "/testimonials/c4.jpg",
    quote: "Type the name, set the date, done. My staff picked it up in five minutes.",
  },
  {
    id: 5,
    name: "Selam T.",
    handle: "@selamt_shops",
    avatar: "/testimonials/c5.jpg",
    quote:
      "I run three shops and used to drive between them to check the shelves. Now I read one message on Monday and know which branch to call first.",
  },
];