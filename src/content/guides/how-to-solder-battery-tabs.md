---
title: 'How to Solder Battery Tabs (18650 and Pack Building Safely)'
seoTitle: 'How to Solder Battery Tabs Safely'
description: 'How to solder tabs and wires to 18650 and lithium cells safely: why heat is the enemy, when to spot-weld instead, and a safe step-by-step method.'
quickAnswer: 'Spot-welding nickel strip is the safe way to tab lithium cells; soldering is a compromise because heat damages the cell. If you must solder, use a powerful (80–100W) iron, plenty of flux and pure nickel strip, pre-tin both surfaces and make the joint in a second or two — or buy cells with pre-welded tabs and solder your wire to the tab instead of the cell.'
takeaways:
  - 'Short, hot contact beats long, gentle contact — a weak iron cooks the cell.'
  - 'Pure nickel strip wets quickly and carries current; nickel-plated steel does neither well.'
  - 'Match cell voltages with a multimeter before connecting them and wear safety glasses.'
pubDate: 2026-06-23
updatedDate: 2026-12-25
category: 'Technique'
heroImage: '/images/guides/how-to-solder-battery-tabs.svg'
set: 'battery-pack-tabbing-kit'
relatedList: 'flux'
relatedProducts:
  - fnirsi-hs-02a-soldering-iron
  - hgmzzq-60-40-rosin-core-solder
  - kaisiking-helping-hands-magnifier
faqs:
  - question: 'Is it safe to solder directly to a battery?'
    answer: 'It can be done but it carries real risk: too much heat can damage a lithium cell internally and, in the worst case, cause venting or fire. Spot-welding nickel strip is the safer, preferred method for cells. If you must solder, work fast, use plenty of power and flux, and never overheat the cell.'
  - question: 'Why is spot-welding preferred over soldering for battery packs?'
    answer: 'Spot-welding bonds nickel strip to the cell in milliseconds with almost no heat reaching the internals, while soldering requires holding heat against the cell for seconds. Less heat means less risk of damaging the chemistry, so commercial packs are almost always spot-welded.'
  - question: 'What iron do I need to solder battery tabs?'
    answer: 'A high-wattage iron (60–100W) with a large tip. Counter-intuitively, more power is safer here: it lets you make the joint quickly before heat soaks into the cell. A low-power iron forces you to hold heat on the battery longer, which is exactly what you want to avoid.'
  - question: 'Can you solder directly to an 18650 battery?'
    answer: 'It is possible with a powerful iron, plenty of flux and very short contact, but heat can damage the cell. Buying cells with pre-welded tabs, or spot-welding nickel strip, is the safer approach.'
  - question: 'What nickel strip should I use for battery packs?'
    answer: 'Pure nickel strip is preferred because it has lower resistance than nickel-plated steel. Choose a thickness and width that suit the pack''s current, and check the seller''s current rating.'
---

Soldering to batteries is one of the few jobs where the usual advice flips on its head. Normally you control heat carefully and take your time. With cells — especially lithium 18650s — heat is the enemy, and the goal is to get on and off as fast as possible. Done carelessly, it is genuinely dangerous; done correctly, it is manageable. Here is how to approach it safely.

> **Safety first:** Lithium cells can vent toxic gas or catch fire if internally damaged by heat. If you are building anything beyond a simple pack, spot-welding is strongly preferred. Work in a safe area, away from flammables, and never solder a damaged, swollen or unknown cell.

## Why heat is the danger

A lithium cell is a tightly wound chemistry that does not tolerate high internal temperatures. When you hold a soldering iron against the terminal, heat soaks through the case into the cell. Too much, for too long, and you risk damaging the separator inside — which can lead to internal short circuits, venting, or thermal runaway. The visible terminal may look fine while the damage is internal and invisible, much like [ESD damage](/guides/esd-safety-for-soldering).

That is why the entire technique is built around **minimising heat and time**.

## Spot-welding: the safer default

For building battery packs, the professional method is **spot-welding** nickel strip onto the cells. A spot welder delivers a huge current for a few milliseconds, fusing the strip to the terminal almost instantly with negligible heat reaching the internals. If you plan to build packs regularly, a spot welder is the right tool — soldering is the compromise, not the goal.

## If you must solder: the safe method

When spot-welding is not an option and you are soldering a tab or wire to a single cell:

1. **Use a powerful iron.** A 60–100W iron like the [FNIRSI HS-02A](/reviews/fnirsi-hs-02a-soldering-iron) with a large tip stores enough heat to make the joint fast. A weak iron forces you to dwell on the cell — the opposite of what you want.
2. **Prep both surfaces.** Lightly abrade the terminal, add [flux](/guides/how-to-use-flux), and **pre-tin both the terminal and the tab** separately and quickly.
3. **Hold the cell securely** in [helping hands](/reviews/kaisiking-helping-hands-magnifier) so you are not fighting it.
4. **Join fast.** Place the tinned tab on the tinned terminal, touch the iron, let the solder flow, and lift off — aim for two to three seconds, not ten.
5. **Let it cool naturally** and inspect. If the cell got hot enough to be uncomfortable to touch, you took too long.

## What not to do

- Do not repeatedly reheat the same terminal — each attempt adds heat.
- Do not solder swollen, damaged or salvaged cells of unknown history.
- Do not work near anything flammable, and keep a way to deal with a fire nearby.
- Do not solder the negative and positive ends in a way that risks shorting across the cell.

## Choosing nickel strip and wire

- **Pure nickel strip** is the standard for tabbing cells; nickel-plated steel is cheaper but has higher resistance and heats up more under load.
- **Strip thickness and width** set how much current a connection can carry — thicker and wider strip for higher-current packs.
- **Silicone wire** of a suitable gauge for the pack's current, as used in [RC soldering](/guides/soldering-for-rc-and-drones).

## Safety checklist before you start

- Work on a non-flammable surface, away from anything that can catch fire.
- Wear safety glasses.
- Keep cells from shorting: cover the terminals you are not working on, and never let a metal tool bridge them.
- Check each cell's voltage with a [multimeter](/best-multimeters-for-electronics) and only combine cells at similar voltages.
- Have a plan for a cell that overheats — a metal container or a sand bucket away from the bench.

## Tabbed cells: the easy alternative

Many cells are sold **with tabs already spot-welded** to the terminals. Soldering a wire to a pre-welded tab keeps the heat away from the cell itself and is far safer than soldering directly to the terminal — it is the best option if you do not own a spot welder.

## Soldering vs spot-welding vs brazing

Spot-welding is a form of resistance welding and is the professional way to tab cells; soldering is the compromise; brazing and flame welding are never appropriate near a lithium cell. Our [soldering vs welding vs brazing guide](/guides/soldering-vs-welding-vs-brazing) explains the differences.

## The honest takeaway

For a one-off tab or a simple connection, careful fast soldering with a powerful iron and good flux is workable. For real pack building, invest in a spot welder — it is safer and produces better joints. Either way, respect lithium cells: the risk is real, but so is your ability to manage it with the right tool and technique. Newer to soldering generally? Build confidence first with a [practice kit](/best-soldering-practice-kits) and our [beginner guide](/guides/how-to-solder-for-beginners).

## Sources

- Oscar Liang, [Soldering Li-Ion Battery Cells](https://oscarliang.com/solder-li-ion-battery-18650/): the risks, and why spot welding puts less heat into the cell.
- Battery University, [BU-304a: Safety Concerns with Li-ion](https://batteryuniversity.com/article/bu-304a-safety-concerns-with-li-ion): how internal shorts lead to thermal runaway.

Read in December 2026. This guide is based on published guidance, not on our own bench tests.
