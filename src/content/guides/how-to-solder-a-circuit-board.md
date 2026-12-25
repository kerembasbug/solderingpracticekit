---
title: 'How to Solder a Circuit Board: Assembling a Kit, Part by Part'
seoTitle: 'How to Solder a Circuit Board (Through-Hole Kit Assembly)'
description: 'How to solder a circuit board from bare board to first power-up: the order to fit parts, which go one way round, holding the board, and checks before power.'
quickAnswer: 'Fit and solder the parts from the lowest to the tallest: resistors and diodes first, then IC sockets and small capacitors, then transistors and LEDs, then electrolytic capacitors, switches and connectors last. Check the orientation of every polarized part before soldering it. Heat the pad and lead together, feed solder until it forms a small cone, then trim the lead. Before connecting power, inspect every joint and check for a short across the power pads.'
takeaways:
  - 'Lowest parts first, tallest last, so every part sits flat when the board is upside down.'
  - 'Diodes, LEDs, electrolytic capacitors, chips and transistors only work one way round.'
  - 'Check for a short across the power pads before the first battery goes in.'
pubDate: 2026-12-11
updatedDate: 2026-12-25
category: 'Technique'
heroImage: '/images/guides/how-to-solder-a-circuit-board.svg'
relatedList: 'holders'
boxTitle: 'Tools for assembling a board'
relatedProducts:
  - stickvise-pcb-vise
  - noah-rotating-pcb-holder
  - klein-d275-5-flush-cutter
faqs:
  - question: 'What order should I solder components on a PCB?'
    answer: 'By height, lowest first: resistors and diodes, then IC sockets and small ceramic capacitors, then transistors and LEDs, then electrolytic capacitors, and finally switches, connectors and anything mounted off the board. Each part then rests flat on the bench when you turn the board over.'
  - question: 'Which side of the board do I solder on?'
    answer: 'Parts go in from the side with the printed outlines and labels (the component side). You solder on the other side, where the leads come through to the pads.'
  - question: 'How long should I hold the iron on a joint?'
    answer: 'About two to four seconds in total for a normal through-hole joint at the right temperature. If the solder will not flow in that time, the tip is dirty, too small or too cool. Holding longer risks lifting the pad.'
  - question: 'Should I use an IC socket?'
    answer: 'For a first kit, yes. Solder the socket, not the chip, then press the chip in once soldering is finished. The chip never sees the iron, and it can be replaced or turned round if it went in backwards.'
  - question: 'What do I do if a kit does nothing when powered?'
    answer: 'Disconnect power, then check in this order: battery voltage, parts fitted the wrong way round, joints that are dull or have a gap around the lead, solder bridges between neighbouring pads, and any part in the wrong position. A multimeter on continuity finds most of these in minutes.'
  - question: 'Do I need flux to solder a circuit board?'
    answer: 'Not usually. The flux in rosin-core solder wire is enough for a clean kit board. Extra flux helps when a pad is dull or old, and when fixing a joint that did not flow the first time.'
---

A kit board arrives as a bag of parts, a bare board and a sheet of instructions. Soldering each joint is one skill; assembling the whole board without a part in the wrong place or the wrong way round is another. This guide covers the second. For the joint itself, start with [how to solder for beginners](/guides/how-to-solder-for-beginners).

## Before you start

- **Sort the parts.** Tip the bag into a tray or onto a sheet of paper and group them: resistors, capacitors, diodes, chips. Kits often include one or two spares, so a leftover resistor is not always a mistake.
- **Identify the resistors.** Read each one with the [resistor color code calculator](/tools/resistor-color-code-calculator) and write the value on the paper next to it. Resistors are the parts most often swapped by mistake.
- **Read the board.** The component side carries outlines and labels: R1, C3, D2, U1. Match each label to the parts list before you fit anything.
- **Set up.** Iron at about 320–340°C for leaded solder (see the [temperature chart](/guides/soldering-iron-temperature-guide)), tip cleaned and tinned, [flush cutters](/best-flush-cutters-and-tweezers) and a holder within reach.

## The order: lowest to tallest

When you turn the board over to solder, every unsoldered part has to stay pressed against it. Fitting the low parts first lets each batch rest flat on the bench.

| Order | Parts | Why here |
| --- | --- | --- |
| 1 | Resistors, small diodes, wire links | Flattest parts, and the most of them |
| 2 | IC sockets | Low, and every pin must sit flush |
| 3 | Small ceramic and film capacitors | Short and light |
| 4 | Transistors, voltage regulators, LEDs | Taller, often set at a height |
| 5 | Electrolytic capacitors | Tall and polarized |
| 6 | Switches, buttons, potentiometers, connectors, battery holder | Tallest and handled most |
| 7 | Wires off the board | Last, so they are not in the way |

Kit instructions sometimes give a different order for a reason, such as a part that sits under another. Follow the instructions where they say so.

## Parts that have a right way round

Getting one of these backwards is the most common reason a finished kit does nothing.

| Part | How to tell which way | Marking on the board |
| --- | --- | --- |
| Diode | Band at one end | Outline with a band, or a bar on the symbol |
| LED | Longer leg is positive; flat edge on the rim is negative | Outline with a flat side |
| Electrolytic capacitor | Stripe of minus signs down the side; longer leg is positive | "+" by one hole, or a shaded half |
| Chip or IC socket | Notch or dot at one end marks pin 1 | Notch in the outline |
| Transistor, regulator | Flat face or metal tab | Outline showing the flat face |

Resistors and small ceramic capacitors work either way round. Turning resistors so their bands all read the same direction makes checking them easier later.

## Fitting and holding each part

1. **Bend the leads** of axial parts, such as resistors, so they drop straight into the holes. Bend close to the body but not right at it.
2. **Push the part through** from the component side until it sits flat on the board.
3. **Splay the leads** on the underside outwards slightly, about 30 degrees. That holds the part when the board is turned over. Do not fold them flat against the pads; that makes desoldering hard if the part is wrong.
4. **Hold the board** with the solder side up. A [PCB holder](/best-helping-hands-for-soldering) or vise keeps it level and frees both hands. Holding the board in one hand and soldering with the other is how parts drop out and joints move while cooling.

For chips and sockets, solder two opposite corner pins first, check the part is flush, then do the rest.

## Making each joint

1. Touch the tip so it heats **the pad and the lead together**.
2. After about a second, feed solder into the point where pad, lead and tip meet. Not onto the tip.
3. Stop feeding once the solder has flowed around the lead and covers the pad.
4. Remove the solder, then the iron. Do not move the board until the joint has set.
5. Trim the lead just above the joint with flush cutters, pointing the offcut away from you.

A good joint is shiny (dull if you use lead-free solder) and shaped like a small cone or volcano that hugs the lead. A ball sitting on the pad, a gap around the lead, or a grainy surface means the joint needs reheating with a little flux. The [cold joint guide](/guides/how-to-fix-a-cold-solder-joint) shows the faults in detail.

Work in batches: fit five or six parts, solder them, trim them, check them, then fit the next batch.

## Before you connect power

Five minutes of checks here saves an hour of fault-finding.

1. **Look at every joint** under good light, or a [magnifier](/best-soldering-microscopes-and-magnifiers). Look for dull joints, unsoldered pins and blobs bridging two pads.
2. **Check orientation** of every diode, LED, electrolytic capacitor and chip against the board markings, one more time.
3. **Check for a short.** With a [multimeter](/guides/how-to-use-a-multimeter) on continuity, probe the positive and negative power pads. A steady beep means a short to find before power goes on. A brief chirp that stops is normally a capacitor charging.
4. **Clean the board** if you used extra flux or rosin solder and want it tidy: [how to clean a circuit board](/guides/how-to-clean-a-circuit-board).
5. **Fit the chips** into their sockets, notch matching the outline.
6. **Power up** with a battery or supply of the voltage the instructions give. Watch for heat or a smell in the first seconds, and disconnect if either appears.

## When it does not work

Disconnect power and go through the board in this order:

| Check | What you are looking for |
| --- | --- |
| Supply | Battery flat or in backwards; wrong voltage |
| Orientation | A diode, LED, capacitor or chip turned round |
| Joints | A dull or cracked joint, or a pin never soldered |
| Bridges | Solder joining two neighbouring pads |
| Placement | Two resistors of different values swapped |

To remove a part fitted wrongly, see [how to desolder](/guides/how-to-desolder). If the board is your first, a [practice kit](/best-soldering-practice-kits) with plenty of resistor pads is a cheap way to get the joint right before the parts that matter.

## Sources

- Adafruit, [Making a Good Solder Joint](https://learn.adafruit.com/adafruit-guide-excellent-soldering/making-a-good-solder-joint): heat the pad and the lead, then add solder.
- SparkFun, [How to Solder: Through-Hole Soldering](https://learn.sparkfun.com/tutorials/how-to-solder-through-hole-soldering/all).

Read in December 2026. This guide is based on published guidance, not on our own bench tests.
