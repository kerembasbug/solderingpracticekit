---
title: 'How to Use a Multimeter (Voltage, Continuity, Resistance, Current)'
seoTitle: 'How to Use a Multimeter: Beginner Guide for Electronics'
description: 'How to use a multimeter on electronics projects: what the dial symbols mean, where the probes go, and how to read voltage, continuity, resistance and current.'
quickAnswer: 'Plug the black probe into COM and the red probe into the jack marked V or VΩ. Turn the dial to what you want to measure: DC voltage for batteries and kits, continuity to check that two points are joined, resistance for resistors. Touch the probes to the two points and read the display. Voltage is measured with the circuit powered; continuity and resistance are measured with the power off.'
takeaways:
  - 'Black to COM, red to VΩ. The red probe moves only for current.'
  - 'Power on for voltage. Power off for continuity and resistance.'
  - 'After measuring current, put the red probe back before you do anything else.'
pubDate: 2026-12-11
updatedDate: 2026-12-25
category: 'Tools'
heroImage: '/images/guides/how-to-use-a-multimeter.svg'
relatedList: 'multimeters'
boxTitle: 'Multimeters for a first bench'
relatedProducts:
  - astroai-am33d-digital-multimeter
  - klein-tools-mm325-multimeter
  - fluke-17b-plus-digital-multimeter
faqs:
  - question: 'What do the symbols on a multimeter mean?'
    answer: 'V with a straight line is DC voltage, V with a wavy line is AC voltage, the omega sign (Ω) is resistance, the sound-wave symbol is continuity, the arrow-and-bar symbol is diode test, and A is current. Some meters add capacitance, frequency and temperature.'
  - question: 'Which hole does the red probe go in?'
    answer: 'The jack marked V, VΩ or VΩmA for almost every measurement. The separate jack marked 10A (or 20A) is only for measuring larger currents. The black probe always stays in COM.'
  - question: 'How do I test continuity with a multimeter?'
    answer: 'Turn the power off, set the dial to the continuity symbol and touch the probes to the two points. A beep means they are electrically joined. Touch the probes together first to confirm the meter beeps.'
  - question: 'What does OL or 1 on the display mean?'
    answer: 'Over limit: the value is higher than the selected range can show. On a resistance or continuity setting it usually means an open circuit, so there is no connection between the probes. On a manual-ranging meter, try the next range up.'
  - question: 'Why did my multimeter stop measuring current?'
    answer: 'Most likely the fuse blew. That happens when the probes are placed across a power source while the meter is set to measure current, or the red probe is left in the current jack. The other functions keep working, which is why a blown fuse can go unnoticed.'
  - question: 'Can I check a soldered kit with a multimeter before powering it?'
    answer: 'Yes. With no battery or power connected, use continuity between the positive and negative power pads. A steady beep means a short, often a solder bridge, and it should be found before power is applied.'
---

A multimeter tells you three things a soldered board cannot show by looking: whether power is reaching a point, whether two points are connected, and how much resistance sits between them. This guide covers the measurements you need for kits, repairs and wiring on low-voltage DC projects, the kind that run from batteries, USB or a bench supply.

## The dial and the jacks

Meters look different, but the symbols are standard.

| Symbol | Measures | Use it for |
| --- | --- | --- |
| V with a straight line (and a dashed line under it) | DC voltage | Batteries, USB power, the power rails of a kit |
| V with a wavy line | AC voltage | Mains and transformers. Not a job to start with |
| Ω | Resistance | Resistors, switch contacts, long wires |
| Sound waves | Continuity | "Are these two points joined?" The meter beeps for yes |
| Arrow and bar | Diode test | Diodes and LEDs: which way round, and whether they conduct |
| A | Current | How much current a circuit draws |

The probes follow one rule. Black goes in **COM** and stays there. Red goes in the jack marked **V**, **VΩ** or **VΩmA** for everything except larger currents, which use the separate **10A** jack.

### Auto-ranging and manual-ranging meters

An auto-ranging meter has one position per function and picks the scale itself. A manual-ranging meter has several positions for each function, such as 2 V, 20 V and 200 V. Choose the first range above the value you expect: 20 V for a 9 V battery. If the display shows `OL` or a lone `1`, the value is over the range, so go up one step. If you have no idea what to expect, start at the highest range and work down.

## Measuring DC voltage

Voltage is measured across two points, with the circuit powered.

1. Set the dial to DC voltage. On a manual meter, pick the range above what you expect.
2. Touch the black probe to ground or the negative side.
3. Touch the red probe to the point you want to check.
4. Read the display. A minus sign only means the probes are the other way round.

A fresh AA alkaline cell reads about 1.5 to 1.6 V and a 9 V battery a little over 9 V. A reading with nothing connected to the battery is a rough guide, because a tired battery can show a healthy voltage until it has to deliver current.

On a kit, voltage answers the first fault-finding question: is power getting there? Check across the battery clip, then across the power pins of the main chip, then further along. The point where the voltage disappears is where to look for a bad joint or a part fitted the wrong way round. Our guide to [reading a schematic](/guides/how-to-read-a-schematic) helps you find those points on the diagram.

## Testing continuity

Continuity is the measurement a kit builder uses most. It checks whether two points are electrically joined.

1. Disconnect the power. Remove the battery or unplug the supply.
2. Set the dial to continuity and touch the probes together. The meter should beep.
3. Touch the probes to the two points.

A beep means the points are connected through a low resistance. Most meters beep below a few tens of ohms; the manual gives the exact figure.

Two checks are worth doing on every board you solder:

- **Before first power-up:** probe the positive and negative power pads. A steady beep means a short somewhere, and a [solder bridge](/guides/common-soldering-mistakes) is the usual cause. A very short chirp that stops is normally a capacitor charging and is not a fault.
- **When something does not work:** put one probe on a component leg and the other on the next point the track leads to. No beep across a joint that should connect means a [cold or open joint](/guides/how-to-fix-a-cold-solder-joint).

## Measuring resistance

1. Power off, as with continuity.
2. Set the dial to Ω. On a manual meter, pick the range above the expected value.
3. Hold a probe on each end of the part and read the value.

Do not hold both probe tips with your fingers on a high-value resistor: your skin becomes a second path and the reading drops.

A resistor measured on the board often reads lower than its marked value, because the meter also sees every other path between those two points. For a true reading, lift one leg out of the board or measure the part before fitting it. To check what a resistor should read, use the [resistor color code calculator](/tools/resistor-color-code-calculator).

## Checking diodes and LEDs

On the diode setting the meter passes a small current through the part and shows the voltage across it.

- A silicon diode shows roughly 0.5 to 0.8 V in one direction and `OL` in the other.
- A red or green LED usually shows a higher figure and may glow faintly. That tells you which leg is positive: the one under the red probe.
- Blue and white LEDs need more voltage than some meters supply, so `OL` both ways does not prove the LED is dead.

The same reading both ways, or a beep, means the part is shorted.

## Measuring current

Current is the measurement that damages meters, because the meter has to become part of the circuit.

1. Power off. Break the circuit at one point, for example by unplugging one battery lead.
2. If you do not know the current, move the red probe to the **10A** jack and set the dial to the matching A range.
3. Connect the meter across the break, so the current flows in one probe and out the other.
4. Power on and read the display.
5. Power off, remove the meter, and **move the red probe back to the VΩ jack**.

Step 5 matters. In current mode the meter is close to a plain piece of wire. If the red probe is left in the current jack and you then touch the probes across a battery to "measure voltage", you short the battery through the meter and blow its fuse. On a bench, a [power supply with a current display](/best-bench-power-supplies) often removes the need to measure current with the meter at all.

## Staying safe

- Stay with low-voltage DC while you learn: batteries, USB and bench supplies.
- Mains voltage can kill. Measuring it calls for a meter with a suitable CAT safety rating, intact probes and proper training. It is outside the scope of this guide.
- Never measure resistance or continuity on a powered circuit.
- Check the probe leads for cracked insulation now and then.
- Large capacitors hold charge after the power is off. Let them discharge before probing around them.

## Common mistakes

| What happened | Likely cause |
| --- | --- |
| Reads 0 V on a working circuit | Dial on AC instead of DC, or a probe not making contact through flux residue or lacquer |
| Minus sign in front of the reading | Probes reversed. The value is still correct |
| `OL` when measuring voltage | Range too low on a manual meter |
| Resistance reads lower than the color code | Measured in circuit, or fingers on both probe tips |
| Continuity beeps everywhere | Power still connected, or probing two points on the same track |
| Current reads zero on every range | Blown fuse inside the meter |

## Choosing a first meter

For kits and repairs you need DC voltage, continuity with a beeper, resistance and a diode test. Almost every meter has them. Things worth paying for later are auto-ranging, a faster continuity beep, a safety rating that matches the work you do and a backlit display. Our [multimeter list](/best-multimeters-for-electronics) compares four meters at different levels, from a first meter for kit building upwards. To identify unmarked transistors or measure inductors, which a multimeter cannot do, see our [component testers and LCR meters](/best-component-testers).

A meter earns its place the first time a finished kit does nothing. Check the supply voltage, then check continuity joint by joint, and the fault usually turns up within minutes. If you are still building up your bench, the [tools checklist](/guides/soldering-tools-checklist-for-beginners) shows where a meter sits among the other first purchases.

## Sources

- Fluke, [How to Test for Continuity](https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-test-for-continuity): power off first, then listen for the beep.
- Fluke, [How to Test Diodes](https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-test-diodes): normal readings in each direction.
- SparkFun, [How to Use a Multimeter](https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter/all): voltage, resistance and current.

Read in December 2026. This guide is based on published guidance, not on our own bench tests.
