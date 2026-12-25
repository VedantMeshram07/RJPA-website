// Per-branch details that the brochure does not contain. Fill these in as the client sends them;
// every field is optional and the branch page simply hides what is missing.
// Key = the branch number in directory.ts. Example:
//   9: { address: "Plot 12, Besa Road, Nagpur 440037", lat: 21.0661, lng: 79.1166, timings: "6 am to 10 pm",
//        seats: 40, established: "2019", photos: ["/images/branches/jayanti-niwas-1.jpg"] },
export type BranchDetail = {
  address?: string;
  lat?: number; lng?: number;        // exact pin: enables the embedded map
  mapUrl?: string;                    // or paste a Google Maps share link instead
  timings?: string;
  seats?: number;
  established?: string;
  photos?: string[];                  // high-resolution photos supplied by the branch (shown on the page)
  brochurePhoto?: string;             // low-resolution brochure crop, kept as a reference only and NOT shown
};
// brochurePhoto = crop from the Dashakpurti issue (pp. 15-26), matched by caption. Only ~530 px wide, so it is not shown;
// ask the branch for the original photo and put it in `photos` instead.
export const branchDetails: Record<number, BranchDetail> = {
  1: { brochurePhoto: "/images/branches/b1.jpg" },
  5: { brochurePhoto: "/images/branches/b5.jpg" },
  15: { brochurePhoto: "/images/branches/b15.jpg" },
  16: { brochurePhoto: "/images/branches/b16.jpg" },
  18: { brochurePhoto: "/images/branches/b18.jpg" },
  19: { brochurePhoto: "/images/branches/b19.jpg" },
  20: { brochurePhoto: "/images/branches/b20.jpg" },
  24: { brochurePhoto: "/images/branches/b24.jpg" },
  25: { brochurePhoto: "/images/branches/b25.jpg" },
  28: { brochurePhoto: "/images/branches/b28.jpg" },
  29: { brochurePhoto: "/images/branches/b29.jpg" },
  32: { brochurePhoto: "/images/branches/b32.jpg" },
  33: { brochurePhoto: "/images/branches/b33.jpg" },
  35: { brochurePhoto: "/images/branches/b35.jpg" },
  36: { brochurePhoto: "/images/branches/b36.jpg" },
  42: { brochurePhoto: "/images/branches/b42.jpg" },
  43: { brochurePhoto: "/images/branches/b43.jpg" },
  44: { brochurePhoto: "/images/branches/b44.jpg" },
  46: { brochurePhoto: "/images/branches/b46.jpg" },
  48: { brochurePhoto: "/images/branches/b48.jpg" },
  49: { brochurePhoto: "/images/branches/b49.jpg" },
  50: { brochurePhoto: "/images/branches/b50.jpg" },
  53: { brochurePhoto: "/images/branches/b53.jpg" },
  55: { brochurePhoto: "/images/branches/b55.jpg" },
  57: { brochurePhoto: "/images/branches/b57.jpg" },
  58: { brochurePhoto: "/images/branches/b58.jpg" },
  59: { brochurePhoto: "/images/branches/b59.jpg" },
  60: { brochurePhoto: "/images/branches/b60.jpg" },
  62: { brochurePhoto: "/images/branches/b62.jpg" },
  63: { brochurePhoto: "/images/branches/b63.jpg" },
  67: { brochurePhoto: "/images/branches/b67.jpg" },
};
