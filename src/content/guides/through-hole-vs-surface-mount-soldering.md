---
heroImage: '/images/guides/through-hole-vs-surface-mount-soldering.jpg'
title: 'Through-Hole vs. Surface-Mount Soldering Explained'
seoTitle: 'Through-Hole vs Surface-Mount (SMD) Soldering Explained'
description: 'Through-hole (THT) and surface-mount (SMD/SMT) soldering explained: the differences, which to learn first, and the tools and practice kits for each.'
quickAnswer: 'Through-hole (THT) components have leads that pass through holes in the board and are soldered on the other side; surface-mount (SMD) components sit on pads on the same side and are much smaller. Learn through-hole first — the joints are bigger and more forgiving — then move to SMD with a fine tip, flux, tweezers and a graded practice board.'
takeaways:
  - 'Almost all beginner kits are through-hole; almost all modern products are surface-mount.'
  - 'SMD needs flux, magnification and a steady board holder more than it needs a special iron.'
  - 'Package sizes 1206 and 0805 are hand-solderable; 0402 and below is where hot air and skill matter.'
pubDate: 2026-02-10
updatedDate: 2026-12-25
category: 'Technique'
set: 'smd-rework-bench'
relatedList: 'cutters-tweezers'
relatedProducts:
  - gikfun-smd-smt-welding-practice-board-ek7028
  - dzrcoxi-smd-smt-practice-kit-3-pack
  - elenco-practical-soldering-project-kit
faqs:
  - question: 'Should I learn through-hole or surface-mount first?'
    answer: 'Start with through-hole. The components are larger and more forgiving, so you can focus on the fundamentals of a clean joint. Once you''re confident, move to a surface-mount practice board to learn the finer technique.'
  - question: 'Is surface-mount soldering harder?'
    answer: 'It''s fiddlier because the parts are tiny, but the core skill is the same. With a fine-tip iron, good flux, tweezers and a steady hand — plus a magnifier — most hobbyists pick up basic SMD work quickly.'
  - question: 'Can I do surface-mount soldering with a normal iron?'
    answer: 'Yes, for most passive components and many chips. You need a fine conical or chisel tip, plenty of flux, and tweezers. Very fine-pitch or bottom-terminal parts (like QFN) are easier with hot air, but you can learn a lot with just an iron.'
  - question: 'What size SMD parts should a beginner start with?'
    answer: 'Start with 1206 parts, which are large enough to hold with ordinary tweezers. Move down to 0805 and 0603 once your joints are consistent; 0402 is hard to hand-solder without good magnification.'
  - question: 'Do I need hot air for surface-mount soldering?'
    answer: 'Not to start. Resistors, capacitors and many chips can be soldered with a fine tip, flux and tweezers. Hot air becomes valuable for removing multi-pin chips and for leadless packages such as QFN.'
---

If you've looked at any modern circuit board, you've seen two very different kinds of components: ones with legs poking through holes, and tiny ones sitting flat on the surface. These represent the two families of soldering — and knowing the difference shapes which kit and tools you should buy.

## Through-hole (THT)

Through-hole technology uses components with wire leads that pass *through* holes in the board and are soldered on the other side.

**Pros for learners:**

- Larger, easier to handle
- Forgiving — there's room for error
- The mechanical grip of the leads holds parts in place while you solder
- Perfect for understanding what a good joint looks and feels like

Almost every beginner [practice kit](/best-soldering-practice-kits) and project kit is through-hole for exactly these reasons. The [Elenco SP-1A](/reviews/elenco-practical-soldering-project-kit) is a textbook example.

## Surface-mount (SMD / SMT)

Surface-mount devices (SMD), assembled using surface-mount technology (SMT), sit directly on pads on the board's surface. They're how nearly all modern electronics are built because they're smaller and cheaper to manufacture.

**What's different for the solderer:**

- Parts are small — sometimes the size of a grain of rice or less
- You hold the part with [tweezers](/best-flush-cutters-and-tweezers) while you tack one pad, then solder the rest
- Flux matters much more
- A fine tip and a [magnifier or microscope](/best-soldering-microscopes-and-magnifiers) help enormously

It's a real step up, which is why dedicated [SMD/SMT practice boards](/reviews/gikfun-smd-smt-welding-practice-board-ek7028) exist. They give you rows of footprints to practice on cheaply.

## Which should you learn first?

**Through-hole, without question.** It teaches the fundamentals — heat the joint, feed the solder, watch it flow — with components you can actually see and grip. Build a couple of through-hole kits until clean joints feel automatic.

Then graduate to surface-mount. Buy an inexpensive board (a [multi-pack](/reviews/dzrcoxi-smd-smt-practice-kit-3-pack) gives you several attempts), add a fine tip, good flux and tweezers, and practice placing and reflowing the smallest parts you can.

## Tools that bridge the gap

To move into SMD work you'll want:

- A **fine conical or small chisel tip** for your iron
- **Liquid or gel flux** — it makes solder flow exactly where you want
- **Fine-tip tweezers** for placing parts
- **A magnifier or USB microscope** — your eyes will thank you
- **Thin solder** (0.5 mm or finer)

## Through-hole vs surface-mount at a glance

| | Through-hole (THT) | Surface-mount (SMD/SMT) |
| --- | --- | --- |
| **How parts attach** | Legs pass through holes and are soldered underneath | Parts sit on pads on the surface |
| **Part size** | Large, easy to handle | Small to tiny |
| **Tools** | Iron, solder, cutters | Fine tip, flux, tweezers, magnification; hot air helps |
| **Mechanical strength** | High — good for connectors and switches | Lower — relies on the solder alone |
| **Learning curve** | Gentle | Steeper |
| **Rework** | Pump and wick | Wick, tweezers, hot air |
| **Where you see it** | Kits, connectors, power parts | Almost all modern electronics |

## Common SMD package sizes

Surface-mount passive parts are named by their size in hundredths of an inch:

| Package | Size (approx.) | Hand-soldering difficulty |
| --- | --- | --- |
| **1206** | 3.2 × 1.6 mm | Easy — the best place to start |
| **0805** | 2.0 × 1.25 mm | Comfortable with tweezers |
| **0603** | 1.6 × 0.8 mm | Needs magnification |
| **0402** | 1.0 × 0.5 mm | Hard by hand; good light and steady tweezers essential |

Chips are described by pin spacing (pitch): SOIC parts at 1.27 mm are manageable by hand, finer TSSOP and QFP parts need drag soldering with plenty of flux, and leadless QFN parts are easiest with hot air.

## How to hand-solder an SMD resistor

1. Add a little flux to both pads.
2. Tin **one** pad with a small amount of solder.
3. Hold the part with tweezers, reheat the tinned pad and slide the part into it. Remove the iron and let it set — the part is now tacked.
4. Solder the other end normally.
5. Reflow the first end with a touch of flux so both joints are clean.

Start at 1206 and step down only when the larger parts come out flat and shiny every time. A graded board such as the [Gikfun EK7028](/reviews/gikfun-smd-smt-welding-practice-board-ek7028) or the [QLOUNI kit with iron](/reviews/qlouni-100w-smd-soldering-practice-kit-with-iron) is designed for exactly that progression.


Master both families and there's almost no electronics project you can't tackle. Start with our [beginner soldering guide](/guides/how-to-solder-for-beginners), then pick the right board for the skill you're building.

## Sources

- SparkFun, [Integrated Circuits](https://learn.sparkfun.com/tutorials/integrated-circuits/all): chip packages and pin spacing.
- Wikipedia, [List of electronic component packaging types](https://en.wikipedia.org/wiki/List_of_integrated_circuit_packaging_types): size codes such as 0603 and 0805.

Read in December 2026. This guide is based on published guidance, not on our own bench tests.
