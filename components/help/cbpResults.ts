// Before & after X-rays for the CBP Corrective Care section.
// Every image must have patient names, DOB, IDs and accession numbers
// cropped out before it is added to /public/images/cbp.
export type CbpResult = {
  id: string;
  title: string;
  area: string;
  before: { src: string; width: number; height: number };
  after: { src: string; width: number; height: number };
};

export const cbpResults: CbpResult[] = [
  {
    id: "neck-case-1",
    title: "Restoring the Neck Curve",
    area: "Cervical spine (neck)",
    before: { src: "/images/cbp/neck-case-1-before.webp", width: 1400, height: 1720 },
    after: { src: "/images/cbp/neck-case-1-after.webp", width: 1400, height: 1689 },
  },
  {
    id: "neck-case-2",
    title: "Straight Neck to Healthy Curve",
    area: "Cervical spine (neck)",
    before: { src: "/images/cbp/neck-case-2-before.webp", width: 1400, height: 1404 },
    after: { src: "/images/cbp/neck-case-2-after.webp", width: 1400, height: 1513 },
  },
  {
    id: "low-back-case-1",
    title: "Improved Lower Back Alignment",
    area: "Lumbar spine (lower back)",
    before: { src: "/images/cbp/low-back-case-1-before.webp", width: 916, height: 750 },
    after: { src: "/images/cbp/low-back-case-1-after.webp", width: 972, height: 740 },
  },
];
