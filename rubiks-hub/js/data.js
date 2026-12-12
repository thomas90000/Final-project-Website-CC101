/* Algorithm data. Notation: standard WCA (x = rotate cube like R, M = middle slice like L). */
const OLL_2LOOK = [
  { name: "Line (edges)",  group: "Edges",   alg: "F R U R' U' F'",        tip: "Horizontal line of yellow edges." },
  { name: "L shape (edges)", group: "Edges", alg: "F U R U' R' F'",        tip: "Hold the L at the back-left." },
  { name: "Dot (edges)",   group: "Edges",   alg: "F R U R' U' F' f R U R' U' f'", tip: "Do the dot alg, then the line." },
  { name: "Sune",          group: "Corners", alg: "R U R' U R U2 R'",      tip: "One yellow corner on top. Yellow on the left of the front-left corner." },
  { name: "Anti-Sune",     group: "Corners", alg: "R U2 R' U' R U' R'",    tip: "Mirror of the Sune." },
  { name: "H",             group: "Corners", alg: "F R U R' U' R U R' U' R U R' U' F'", tip: "Yellow on the sides of both front and back corners." },
  { name: "Pi",            group: "Corners", alg: "R U2 R2 U' R2 U' R2 U2 R", tip: "Two yellow corners face the same side." },
  { name: "T",             group: "Corners", alg: "r U R' U' r' F R F'",   tip: "One pair of headlights on the side." },
  { name: "U",             group: "Corners", alg: "R2 D R' U2 R D' R' U2 R'", tip: "Hold with yellow on the right." },
  { name: "L (corners)",   group: "Corners", alg: "F R' F' r U R U' r'",   tip: "A diagonal pair is oriented." }
];

const PLL = [
  { name: "Aa", group: "Corners", alg: "x R' U R' D2 R U' R' D2 R2 x'", tip: "Corner 3-cycle. Headlights on the back." },
  { name: "Ab", group: "Corners", alg: "x R2 D2 R U R' D2 R U' R x'",   tip: "Inverse of Aa." },
  { name: "Ua", group: "Edges",   alg: "R U' R U R U R U' R' U' R2",    tip: "3 edges cycle. Solved block at the back." },
  { name: "Ub", group: "Edges",   alg: "R2 U R U R' U' R' U' R' U R'",  tip: "Inverse of Ua." },
  { name: "H",  group: "Edges",   alg: "M2 U M2 U2 M2 U M2",            tip: "Swaps two opposite pairs of edges." },
  { name: "Z",  group: "Edges",   alg: "M' U M2 U M2 U M' U2 M2",       tip: "Swaps two adjacent pairs of edges." },
  { name: "T",  group: "Swaps",   alg: "R U R' U' R' F R2 U' R' U' R U R' F'", tip: "Swaps two corners and two edges. Headlights on the left." },
  { name: "Y",  group: "Swaps",   alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'", tip: "Diagonal corner swap and adjacent edge swap." },
  { name: "Ja", group: "Swaps",   alg: "R' U L' U2 R U' R' U2 R L",      tip: "Headlights on the left, swaps right side." },
  { name: "Jb", group: "Swaps",   alg: "R U R' F' R U R' U' R' F R2 U' R'", tip: "Headlights on the left, same chunk as T-perm." },
  { name: "Ra", group: "Swaps",   alg: "R U' R' U' R U R D R' U' R D' R' U2 R'", tip: "Block of 2 on the left." },
  { name: "F",  group: "Swaps",   alg: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R", tip: "Headlights on the right and a swapped pair." }
];

/* T-perm chunks for memorization */
const T_CHUNKS = [
  { moves: "R U R' U'", tip: "The 'sexy move'. You already know it." },
  { moves: "R' F R2",   tip: "R-prime, F, then R twice. Think: 'back, forward, double'." },
  { moves: "U' R' U' R", tip: "U-prime and R-prime, again, then R. Alternate the primes." },
  { moves: "U R' F'",   tip: "Finish: U, R-prime, F-prime." }
];
