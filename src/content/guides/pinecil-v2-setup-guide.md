---
title: 'Pinecil V2 Setup Guide: First Power-On, Settings and Tips'
seoTitle: 'Pinecil V2 Setup: Power Supply, Settings & First Use'
description: 'Pinecil V2 setup from box to first joint: fitting the tip, choosing a USB-C power supply, the buttons and menu, settings worth changing and firmware.'
quickAnswer: 'To set up a Pinecil V2, wipe the tip contacts with isopropyl alcohol, slide the tip fully into the handle and snug the top screw, then plug in a USB-C Power Delivery charger that can supply 20 V at 3 A or more. Press the front button to heat; the firmware starts at 320 °C. A phone charger or laptop port at 5 V will light the screen but will not heat the tip.'
takeaways:
  - 'The charger decides how the iron feels: PINE64 recommends a 65 W, 20 V USB-C PD supply.'
  - 'Front button heats and adjusts; rear button opens the menu and exits.'
  - 'Use one power port at a time. Never the barrel jack and USB-C together.'
pubDate: 2026-12-04
category: 'Tools'
relatedList: 'tip-care'
relatedProducts:
  - pinecil-smart-mini-portable-soldering-iron
  - hgmzzq-60-40-rosin-core-solder
  - kaisiking-helping-hands-magnifier
faqs:
  - question: 'What power supply does the Pinecil V2 need?'
    answer: 'PINE64 lists 12 V at 3 A as the bare minimum and recommends a USB-C Power Delivery charger rated 65 W at 20 V with 3 A or more for good performance. The V2 is rated for 12 to 24 V. A 5 V USB port shows the screen but cannot heat the tip.'
  - question: 'Why does my Pinecil say DC Low?'
    answer: 'The supply is only giving 5 V. That is enough to browse the menu or update firmware, but not to heat. Use a USB-C PD charger that offers 20 V, and a USB-C to USB-C cable rated for the wattage.'
  - question: 'What is the default temperature on a Pinecil?'
    answer: 'IronOS starts soldering mode at 320 °C. Press either button while heating to change it. The iron drops to a sleep temperature of 150 °C by default when it has not moved for a while.'
  - question: 'Do I need to update the Pinecil V2 firmware?'
    answer: 'The IronOS documentation recommends updating to the newest stable release when you first receive the iron. It is optional for basic soldering. The V2 is updated over USB-C with the Blisp flasher, following the instructions on the PINE64 wiki.'
  - question: 'Do I need to calibrate a new Pinecil?'
    answer: 'Usually not. PINE64 says tip calibration is only worth doing if the reading is off by more than about 5 °C or the temperature behaves oddly.'
  - question: 'How do I tell a Pinecil V2 from a V1 or a copy?'
    answer: 'According to PINE64, the V2 has a black handle with a green silicone grip and comes in a white box; the discontinued V1 had a light blue grip and a black box. PINE64 also runs an online authenticity checker for the V2 and says it does not sell through AliExpress.'
  - question: 'Can the Pinecil run from a power bank?'
    answer: 'Yes, if the power bank supports USB-C Power Delivery at a high enough voltage and wattage. The firmware has a power pulse setting that briefly draws power so a power bank does not switch itself off while the iron is idle.'
---

The Pinecil V2 is sold as a handle and a tip, without a power supply. Everything it needs is documented, but the information is spread across the PINE64 wiki and the IronOS firmware docs. This guide puts the first hour in order: fit the tip, power it correctly, learn the two buttons, change a handful of settings and decide whether to update the firmware.

It is written from PINE64's and IronOS's own documentation, linked at the end. Our [Pinecil review](/reviews/pinecil-smart-mini-portable-soldering-iron) covers who the iron suits.

## Check what you have

PINE64 has sold only the V2 since August 2022. Its wiki describes a genuine V2 as:

- a black handle with a **green** silicone grip (the older V1 had a light blue grip),
- supplied in a **white** box,
- fitted with one short ST-B2 tip.

The V2 has a unique internal serial number, and PINE64 links an online **authenticity checker** from its wiki. The wiki also states that PINE64 does not sell Pinecils on AliExpress.

You will also need things that are not in the box: a USB-C power supply and cable, solder, a stand, and something to clean the tip. Our [tools checklist](/guides/soldering-tools-checklist-for-beginners) lists the basics.

## Step 1: Clean and fit the tip

1. **Wipe the tip's contacts.** PINE64 advises cleaning a new tip with isopropyl alcohol before fitting it, especially the white end with the two silver contacts. This prevents jumping temperature readings and a false "no tip" symbol caused by poor contact. Do not use water.
2. **Remove the screw** on the top front of the handle.
3. **Slide the tip in** until its wide collar touches the front of the plastic.
4. **Refit the screw gently.** It is small and breaks if overtightened. If the tip does not fall out, it is tight enough.

Always unplug the iron before swapping tips. Do not bend the two spring contacts inside the handle.

## Step 2: Choose the power supply

This is the decision that most affects how the iron performs.

| Supply | What happens |
| --- | --- |
| USB port or charger at 5 V | Screen works and shows **DC Low**. Fine for menus and firmware updates. Will not heat |
| 12 V QC phone charger | PINE64 says these are too weak |
| 12 V at 3 A | The bare minimum. Heats slowly |
| USB-C PD, 65 W, 20 V, 3 A or more | PINE64's recommendation for most users |
| DC barrel jack, 12 to 24 V, 3 A or more | Supported on the V2. Centre positive, 5.5 mm × 2.5 mm plug |

Points to check:

- **The cable matters.** Power Delivery needs a USB-C to USB-C cable, and the cable must be rated to carry the wattage.
- **Stay within the voltage rating.** PINE64 rates the V2 for 12 to 24 V. The maximum is printed on the side of the handle.
- **One port at a time.** PINE64 warns never to connect the barrel jack and USB-C together, and to use only the USB-C cable during firmware updates.
- **Barrel supplies vary.** Check polarity, plug size and voltage before using an unknown adapter.

The wiki notes tentative, unofficial support for newer 28 V chargers. If you are setting up for the first time, a 20 V PD charger is the simple choice.

When the iron is powered, the screen shows the supply voltage. Seeing about 20 V there confirms that the charger and cable negotiated correctly.

## Step 3: First power-on

Plug in the supply. The home screen shows two icons, one for each button:

- The **front button** (nearest the tip, marked + or A) starts soldering mode.
- The **rear button** (marked − or B) opens the settings menu.

If the firmware has just been installed or updated, it may warn that settings were reset. The IronOS docs say this is normal.

Press the front button. The tip starts heating at once, to **320 °C** by default.

### Controls while soldering

| Action | Result |
| --- | --- |
| Press either button | Open the temperature screen; then front and rear raise or lower it |
| Hold the front button | Boost mode: a temporary jump to the boost temperature |
| Hold the rear button | Stop heating and return to the home screen |
| Hold both buttons | Lock or unlock the buttons, if locking is enabled in settings |

### Sleep and shutdown

The iron has a motion sensor. If it sits still, it drops to a **sleep temperature of 150 °C** by default and shows a Zzz graphic. Picking it up or pressing a button wakes it. If it stays still much longer (10 minutes by default), the heater shuts off and the iron returns to the home screen.

Sleep protects the tip, but it is not a safety device. Unplug the iron when you are finished or when you leave the bench.

## Step 4: Learn the menu

From the home screen, press the **rear button** to enter the menu and step through the categories. Press the **front button** to enter a category or change the selected option. Pause on any item for a few seconds and a description scrolls across the screen. Keep pressing the rear button, or hold it, to exit.

Exit the menu before unplugging. The IronOS docs note that settings are not saved if power is removed while the menu is open.

The categories are:

- **Power settings**: power source, battery cell limits, USB-PD behaviour.
- **Soldering settings**: boost temperature, temperature step sizes, button locking.
- **Sleep mode**: sleep temperature, sleep and shutdown timeouts, motion sensitivity.
- **User interface**: °C or °F, display orientation, brightness, detailed screens.
- **Advanced settings**: calibration options and restore defaults.

## Step 5: Settings worth changing first

IronOS exposes far more than most people need. These are the ones a new owner is most likely to touch.

| Setting | Where | Why you might change it |
| --- | --- | --- |
| Soldering temperature | Temperature screen | 320 °C suits leaded solder. Lead-free usually needs more: see our [temperature guide](/guides/soldering-iron-temperature-guide) |
| Temperature unit | User interface | Switch between °C and °F |
| Display orientation | User interface | Flip the screen for left-handed use |
| Sleep timeout and sleep temperature | Sleep mode | Shorter timeout is kinder to the tip; longer suits slow, careful work |
| Shutdown timeout | Sleep mode | How long before the heater turns off completely |
| Motion sensitivity | Sleep mode | Raise it if the iron sleeps while you are working; 0 turns motion detection off |
| Boost temperature | Soldering settings | The temperature the iron jumps to while you hold the front button. It sets the value; it does not add to it |
| Allow locking buttons | Soldering settings | Stops accidental temperature changes |
| Detailed idle and solder screens | User interface | Shows voltage, power draw and time to sleep as text |
| Power pulse | Power settings | Keeps a power bank awake by drawing a brief pulse |
| Power source | Power settings | Leave on DC unless you run from a battery pack; it sets a low-voltage cutoff |

To undo everything, use **Advanced settings → Restore default settings**. It resets the menu and keeps the installed firmware version.

### What to leave alone

- **Calibration.** PINE64 says it is usually unnecessary and only worth doing if the reading is off by more than about 5 °C.
- **USB-PD mode and timeout.** These exist for difficult chargers. The defaults suit a normal PD supply.

## Step 6: Firmware

Hold the **rear button** on the home screen to see the installed version and build date.

The IronOS docs recommend updating to the newest stable release when you first receive the iron. For soldering alone it is optional. If you do update:

- The V2 uses the **Blisp** flasher and a `.bin` file. The V1 method does not apply.
- Follow the firmware instructions on the PINE64 wiki for your operating system.
- Use a good, short USB-C cable and plug directly into the computer. The IronOS docs describe failures with thin cables and some hubs.
- Only the USB-C cable should be connected.
- A failed update can leave the iron temporarily unusable, but the docs state it cannot be permanently damaged this way: flash again with a working file.
- After a major update, re-check your settings; they may have been reset.

Bluetooth features on the V2 need IronOS 2.21 or newer.

## First-joint tips

- **Tin the tip straight away.** As it first heats, melt fresh solder onto the working face. A bare tip oxidizes quickly. See [how to clean and tin a tip](/guides/how-to-clean-and-tin-a-soldering-iron-tip).
- **Give it a stand.** The handle is light and the tip is hot. Do not rest it on the bench.
- **Mind the cable.** A stiff USB-C cable can drag a light iron around. A flexible cable makes it easier to control.
- **Start with something low-stakes.** A [practice kit](/best-soldering-practice-kits) lets you get used to the size and the buttons before a real repair.
- **Let it sleep.** Leave the sleep function on. Heat is what wears tips out.
- **New to soldering?** Our [beginner guide](/guides/how-to-solder-for-beginners) covers the joint itself.

## Troubleshooting the first power-on

| What you see | Likely cause | What to do |
| --- | --- | --- |
| **DC Low** | 5 V supply | Use a 20 V USB-C PD charger and a suitable cable |
| An X where the tip icon should be, or a no-tip symbol | Tip not detected | Remove the tip, clean the contacts with isopropyl alcohol, reseat it fully |
| Temperature jumps around | Poor contact at the tip | Clean the contacts; check the tip is fully home |
| Heats, but slowly | Supply voltage too low | Check the voltage on screen; use a 20 V supply |
| Sleeps while you are working | Motion sensitivity too low | Raise motion sensitivity or lengthen the sleep timeout |
| Power bank turns off | Draw too low at idle | Enable power pulse |
| Warning about the accelerometer or USB-PD not detected | Covered in the IronOS troubleshooting pages | Follow the hardware-issues steps in the docs |

If the iron still misbehaves, PINE64 runs a community chat for Pinecil support, linked from its wiki.

## Sources

- PINE64 wiki, [Pinecil](https://wiki.pine64.org/wiki/Pinecil): authenticity, tip fitting, power supplies, specifications, firmware.
- IronOS documentation: [Getting Started](https://ralim.github.io/IronOS/GettingStarted/), [Main Menu](https://ralim.github.io/IronOS/Menu/), [Settings](https://ralim.github.io/IronOS/Settings/), [Flashing: Pinecil V2](https://ralim.github.io/IronOS/Flashing/Pinecil%20V2/), [Troubleshooting](https://ralim.github.io/IronOS/Troubleshooting/).

Read in December 2026. Menu names and defaults can change between firmware versions; the on-screen descriptions on your own iron are the final word. This guide is based on that documentation, not on our own bench testing.
