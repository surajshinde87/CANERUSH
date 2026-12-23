import type { TintName } from "./site";

export const FLAVOURS: { tint: TintName; name: string; label: string; line: string; status: string; about: string; notes: [string, string][] }[] = [
  { tint: "original", name: "The Original", label: "The Original", line: "Just cane, doing its thing.", status: "Lead recipe", about: "The one that started it all. Clean, grassy and softly sweet, the way it tastes when it runs straight off the press.",
    notes: [["Tastes like", "Fresh-cut cane, light honey, a hint of green"], ["Pour it", "Very cold, straight from the bottle"], ["Good with", "Salted peanuts, samosas, a long walk"]] },
  { tint: "ginger", name: "Ginger", label: "Ginger", line: "Sweet first, then a kick.", status: "Flavour concept", about: "Ginger is a juice-stand favourite for good reason. It cuts through the sweetness and leaves a warm glow behind.",
    notes: [["Tastes like", "Mellow cane with a peppery finish"], ["Pour it", "Over plenty of ice"], ["Good with", "Grilled corn, spicy noodles, rainy evenings"]] },
  { tint: "lime", name: "Lime", label: "Lime", line: "Sharp, bright and wide awake.", status: "Flavour concept", about: "A squeeze of lime is how many people order their cane juice already. It lifts everything and keeps each sip crisp.",
    notes: [["Tastes like", "Zesty citrus over a rounded sweetness"], ["Pour it", "With mint and a pinch of black salt"], ["Good with", "Street tacos, chaat, the hottest day of the year"]] },
];

export const STEPS = [
  { title: "Choose", text: "It begins with ripe stalks: firm, heavy for their size and full of juice. Cane loses quality once it is cut, so the gap between field and press should be as short as possible.", confirm: "Growing partners and cane variety" },
  { title: "Clean", text: "Leaves come off and the stalks are washed and scraped. A clean stalk makes a brighter juice, with less of the earthy taste that comes from the rind.", confirm: "Washing and peeling method" },
  { title: "Press", text: "Heavy rollers crush the stalk and the juice runs out. No blades and no added water, just pressure. What is left is a dry fibre called bagasse.", confirm: "Press type, temperature and yield" },
  { title: "Filter", text: "A fine filter catches stray fibre so the juice pours smooth and looks clear in the glass, while keeping the body that makes cane juice satisfying.", confirm: "Filter size and final texture" },
  { title: "Protect", text: "Raw cane juice darkens and ferments quickly. Keeping it safe and fresh-tasting in a sealed bottle is the hardest part of the job, and the recipe depends on getting it right.", confirm: "Preservation method, food-safety testing and shelf life" },
  { title: "Seal", text: "The juice goes into clear 250 ml glass, and is capped, labelled and chilled. Then it is ready for a lunch bag, a fridge door or a very good afternoon.", confirm: "Filling line, cap and storage advice" },
];

export const FAQS: { group: string; items: [string, string][] }[] = [
  { group: "The brand", items: [
    ["What is CANERUSH?", "CANERUSH is a brand concept for bottled sugarcane juice. It explores how a much-loved street drink could look, feel and taste as a modern everyday bottle."],
    ["Can I buy it?", "Not yet. There is no product on sale and no launch date. This website shows the idea and the design direction."],
    ["Who is behind it?", "The concept and this website were created by SunPar Technologies as a digital brand experience."],
  ] },
  { group: "The juice", items: [
    ["What will be in the bottle?", "The plan for The Original is sugarcane juice as the hero ingredient. The full recipe, including anything needed to keep it safe and stable, will be confirmed during product development."],
    ["Does it contain sugar?", "Yes. Sugarcane juice is naturally high in sugar, mostly sucrose. The aim is to avoid adding more, but it is still a sweet drink and best enjoyed as a treat. Nutrition figures will come from lab testing of the final recipe."],
    ["Is it cold-pressed?", "Pressing is central to the idea, but the exact process has not been chosen. We will only use a term like cold-pressed on the label once it is accurate."],
    ["Why does fresh cane juice go brown?", "Natural enzymes react with air as soon as the stalk is crushed, much like a cut apple. It is why juice stands press to order, and why bottling it well takes care."],
  ] },
  { group: "The bottle", items: [
    ["How big is it?", "The design is based on a 250 ml bottle, about one generous glass."],
    ["Why glass?", "Clear glass shows off the natural colour of the juice, and it can be recycled where facilities exist. The final material and supplier are still to be confirmed."],
    ["Which flavours are planned?", "The Original leads the range. Ginger and Lime are concepts we would like to develop next."],
  ] },
  { group: "Working together", items: [
    ["I grow cane, bottle drinks or run a shop. Can we talk?", "Please do. Use the contact page and tell us a little about what you do."],
    ["Can I use images from this site?", "Get in touch first and tell us where they will appear."],
  ] },
];
