export interface arrtype {
  id: number;
  img: string;
  hasimg: boolean;
  label?: string;
}

export const GridArray: arrtype[] = [
  {
    id: 1,
    img: "/hero/grid1.avif",
    hasimg: true,
    label: "LOT 2291 // EXP 30D",
  },
  { id: 2, img: "", hasimg: false },
  { id: 3, img: "/hero/grid2.svg", hasimg: true, label: "LOT 0817 // EXP 60D" },
  { id: 4, img: "/hero/grid3.svg", hasimg: true, label: "LOT 4403 // EXP 90D" },
  { id: 5, img: "", hasimg: false },
  { id: 6, img: "", hasimg: false },
];
