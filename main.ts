// Gold or Bitcoin: One Line, One Year Out
// One line of plain text: a year from today, will gold or Bitcoin be
// the better store of value, and why?
//
// My pick is gold, on the demand side rather than the supply side.
// Bitcoin's issuance schedule is the cleaner scarcity story, but over
// a single year the marginal buyer matters more than the issuance
// rate. Central banks have been buying roughly a thousand tonnes of
// gold a year to hold as reserves. That bid is price-insensitive in a
// way no Bitcoin buyer is: reserve managers buy for strategic
// reasons, on a programme, largely regardless of where the price
// sits this quarter. A standing buyer like that puts a floor under
// gold that Bitcoin simply does not have — Bitcoin's marginal buyer
// is still a discretionary investor who can step away.
//
// The honest risk to this pick is real yields. Gold pays nothing, so
// if inflation-adjusted Treasury yields climb, the opportunity cost
// of holding it rises and gold usually sags. The line concedes that
// risk head-on and argues the reserve bid cushions it: even in a
// rising-real-yield year, a thousand tonnes of programmatic buying
// absorbs supply that would otherwise need a price-sensitive buyer.
// Bitcoin faces the same real-yield headwind with no equivalent
// floor, plus its own custody and volatility drag over a one-year
// horizon. So: gold, because the buyer who cannot walk away is on
// gold's side of the book.

import { mkdirSync, writeFileSync } from "node:fs";

// The final line, tightened so every word earns its place: the pick
// and the word "because" up front, the concrete flow (~1,000 tonnes
// a year) and its price-insensitive character in the middle, the
// conceded risk (rising real yields) faced directly, and the
// contrast that decides it — Bitcoin has no reserve bid — to close.
const entry =
  "Gold, because ~1,000 tonnes a year of price-insensitive central-bank buying floors it even if real yields rise; Bitcoin has no reserve bid.";

const length = [...entry].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
