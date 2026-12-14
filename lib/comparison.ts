type Cell = string | boolean;

export const ComparisonColumns = [
  { title: "A full ERP", subtitle: "Runs everything, if you can afford it" },
  { title: "Stocko", subtitle: "Batches, expiry and stock, nothing else" },
];

export const ComparisonRows: { id: number; label: string; values: Cell[] }[] = [
  {
    id: 1,
    label: "Set up time",
    values: ["Weeks to months, with a consultant", "One afternoon, branch by branch"],
  },
  { id: 2, label: "Monthly cost", values: [true, true] },
  { id: 3, label: "What staff must learn", values: [true, false] },
  { id: 4, label: "Where it runs", values: [true, false] },
  {
    id: 5,
    label: "Expiry warnings",
    values: ["Only if someone builds the reports", "Automatic at 30, 60 and 90 days"],
  },
  {
    id: 6,
    label: "All branches in one view",
    values: ["Yes, at enterprise pricing", "Yes, on every plan"],
  },
];