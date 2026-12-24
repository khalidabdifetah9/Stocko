interface qtype {
  question: string;
  answer: string;
  highlight: boolean;
}

export const questions: qtype[] = [
  {
    question: "Do I need a scanner or laptop?",
    answer:
      "No. There is no scanning required. Staff select products from the dashboard dropdown or type the name so AI pulls the details and enter the expiry date from any phone or computer with a browser.",
    highlight: false,
  },
  {
    question: "What happens to my data if I cancel?",
    answer:
      "It stays yours. Export your products, batches, and stock counts to a spreadsheet anytime, and ask us to delete your account with no exit fees.",
    highlight: false,
  },
  {
    question: "Is weak branch internet a problem?",
    answer:
      "No. Stocko runs in a standard browser on the phones or computers your staff already use, so there is no local server to buy. It needs a connection to save entries or pull product details, and if it drops, you can retry once it returns.",
    highlight: false,
  },
  {
    question: "Can I import my existing Excel sheet?",
    answer:
      "Yes. Send your spreadsheet during setup and we import your products and quantities so you don't start from scratch. After that, staff just pick items from the dropdown or type a new one for AI lookup and set the expiry date.",
    highlight: true,
  },
  {
    question: "How do alerts work, and does SMS cost extra?",
    answer:
      "Alerts go out by email and SMS there is no Telegram integration. Email digests are included, each plan comes with monthly SMS credits for urgent alerts, and you can buy small extra credit packs if a month runs heavy.",
    highlight: false,
  },
  {
    question: "Can I add another branch later?",
    answer:
      "Yes. Pricing is per branch, so you can add another anytime and your bill updates from the next cycle with no reinstall or migration.",
    highlight: false,
  },
];
