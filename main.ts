import { mkdirSync as ladderMk, writeFileSync as ladderWr } from "node:fs";

const ladderCall =
  "BTC $55,000 on Christmas Day (range $50,000–$59,000, 55%). The ladder is the trade: the Dec 5 low at $40,833 printed 2022's capitulation discount, 22% under the $52,087 realized price, after Dec 3's record $4B realized losses — and price has reclaimed the long-term-holder basis at $47,926. Next rungs: realized price $52,462, then Dec 11/18 weekly max pains at $55,000. The Dec 25 quarterly max pain at $64,000+ is too far: Friday settlements land a median 7% from max pain; Dec 4 settled 16% below. Fuel: funding is negative, OI fell 23% into the low, $121M of shorts liquidate per +5% above $50,000, and the Dec 9 hike is 96% priced while futures price two 2027 hikes vs September's zero — the dot plot skews dovish. Invalid on a daily close below $45,000 or an end-2027 dot above 4.375%.";

const ladderDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ladderMk(ladderDir, { recursive: true });
ladderWr(ladderDir + "/entry.txt", ladderCall + "\n", "utf8");
