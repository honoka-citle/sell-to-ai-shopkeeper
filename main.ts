import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `I'm not selling you stock. You have stock. You have 4,000 identical umbrellas and a loyalty program nobody joined.

I'm selling you a closing time.

One brass bell, hung by the door. At 9 p.m. it rings itself, the sign flips to CLOSED, and for eight hours nobody can ask you for a discount, a refund, or "just one quick question" that takes forty minutes. Your shelves restock in the dark. Your prices stop apologizing. The regular who haggles like it's a sport goes home and haggles with his own kettle.

You don't pay me in money. Money you can count in your sleep, and you do. You pay me one memory you're tired of carrying — the customer from 2019, say. I'll keep it in a jar where it can't ring the bell.

"And if I miss the noise?" you ask.

Then you ring it yourself, once, and remember why you bought it.

He bought two. One for the shop, and one — he said, quieter — for the part of him that never learned to lock up.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text + "\n");
