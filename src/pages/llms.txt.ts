import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/config/site';
import { getProducts } from '@/lib/products';
import { getSets, setHref } from '@/lib/sets';

/**
 * llms.txt — a Markdown guide for AI assistants (ChatGPT, Perplexity, Claude,
 * Google AI Overviews) describing the site and linking its key pages.
 * Spec: https://llmstxt.org
 */
export async function GET(context: APIContext) {
  const origin = (context.site ?? new URL(SITE.url)).origin;

  const guides = (await getCollection('guides', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
  const products = await getProducts();
  const sets = await getSets();
  const setLines = sets
    .map((s) => `- [${s.title}](${origin}${setHref(s.id)}): ${s.tagline}`)
    .join('\n');

  const guideLines = guides
    .map((g) => `- [${g.data.title}](${origin}/guides/${g.id}): ${g.data.description}`)
    .join('\n');

  const reviewLines = products
    .map((p) => `- [${p.title} review](${origin}/reviews/${p.slug}): ${p.tagline}`)
    .join('\n');

  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is an independent review and buying-guide site for soldering practice kits, project kits, and beginner soldering tools. Product picks are researched and ranked editorially — we compare specifications, included accessories, instructions and owner feedback rather than lab-testing each unit; every product links to Amazon (affiliate). Content is written for hobbyists, students, parents, and makers learning to solder.

## Buying guides

- [Best Soldering Practice Kits](${origin}/best-soldering-practice-kits): Ranked beginner-friendly practice kits with pros, cons, and a buying guide.
- [Best Soldering Project Kits](${origin}/best-soldering-project-kits): Kits that finish as a working gadget — radios, clocks, game consoles.
- [Best Soldering Irons & Stations](${origin}/best-soldering-irons): Temperature-controlled irons and stations for learning to solder.
- [Best Soldering Stations](${origin}/best-soldering-stations): Beginner station kits, Hakko and Weller pro benches, and a 2-in-1 hot air station.
- [Best Cordless Soldering Irons](${origin}/best-cordless-soldering-irons): Battery, USB-C and butane irons for repairs away from the bench.
- [Best Soldering Accessories](${origin}/best-soldering-accessories): Desoldering pumps, wick and flux, helping hands, and fume extractors.
- [Best Solder Wire for Electronics](${origin}/best-solder-wire-for-electronics): Solder wire chosen by job, with alloy, diameter, flux content and iron setting for each.
- [Best Flux for Soldering](${origin}/best-flux-for-soldering): Paste, syringe, pen, tack and liquid flux matched to the job, with which residue to clean.
- [Best Desoldering Tools](${origin}/best-desoldering-tools): Pumps, braid, a heated pump and a desoldering gun, matched to the kind of joint.
- [Best Solder Fume Extractors](${origin}/best-solder-fume-extractors): Carbon fans, bench absorbers and hose units with HEPA filters, chosen by how much you solder.
- [Best Helping Hands for Soldering](${origin}/best-helping-hands-for-soldering): Helping hands, a rotating PCB frame, a low PCB vise and a level board holder, matched to what you hold.
- [Best Soldering Microscopes and Magnifiers](${origin}/best-soldering-microscopes-and-magnifiers): Head magnifier, magnifying lamp, USB and screen microscopes and a stereo microscope, chosen by part size.
- [Best Soldering Mats and ESD Protection](${origin}/best-soldering-mats-and-esd-protection): Silicone mats for heat, ESD mats and wrist straps for static, and why they are not the same thing.
- [Best Soldering Iron Tips, Stands and Tip Cleaners](${origin}/best-soldering-iron-tips-and-tip-cleaners): Brass wool, tip tinner, stands, and replacement tips matched to the iron series they fit.
- [Best Wire Strippers for Electronics](${origin}/best-wire-strippers-for-electronics): Wire strippers sorted by gauge range, from 30 AWG jumper wire to 10 AWG power leads.
- [Best Flush Cutters and Tweezers](${origin}/best-flush-cutters-and-tweezers): Flush cutters for trimming leads and tweezers for placing small parts, with the limits each listing states.
- [Best Hot Air Rework Stations](${origin}/best-hot-air-rework-stations): Hot-air-only and 2-in-1 iron + hot air stations for surface-mount rework, by how much rework you do.
- [Best Solder Paste and Hot Plates](${origin}/best-solder-paste-and-hot-plates): Low-temperature, tin-lead and SAC305 solder paste, and PCB hot plates sized to the board.
- [Best Electronic Component Kits and Perfboards](${origin}/best-electronic-component-kits): Resistor and capacitor kits, an all-in-one parts box, perfboards and solderable breadboards.
- [Best Soldering Kits for Kids](${origin}/best-soldering-kits-for-kids): Safe first builds by age, a kid-safe iron setup and science fair ideas.
- [Best Soldering Kits for Teens](${origin}/best-soldering-kits-for-teens): Harder builds for 13–17-year-olds — game consoles, speakers, radios and surface-mount practice.
- [Best Electronics Kits for Adults](${origin}/best-electronics-kits-for-adults): Ten soldering builds for adults that are worth finishing.
- [Best Soldering Irons for Hobbyists](${origin}/best-soldering-irons-for-hobbyists): Soldering irons for electronics hobbyists, picked by how often you solder.
- [Best Complete Soldering Kits for Beginners](${origin}/best-complete-soldering-kits): Kits that bundle the iron, solder and basic tools in one box.
- [Soldering Gift Guide](${origin}/soldering-gift-guide): STEM soldering and electronics gifts matched to the recipient, from first kits for children to upgrades for makers.
- [Electronics Workbench Essentials](${origin}/electronics-workbench-essentials): Which test and bench tools to buy after a soldering iron, and in what order.
- [Best Multimeters for Electronics](${origin}/best-multimeters-for-electronics): Budget to professional multimeters for soldering and hobby electronics.
- [Best Bench Power Supplies](${origin}/best-bench-power-supplies): Current-limited adjustable supplies for safely powering new builds.
- [Best Component Testers and LCR Meters](${origin}/best-component-testers): Transistor testers, an LCR meter, SMD tweezers and a capacitor ESR meter, by the job.
- [Best Logic Analyzers](${origin}/best-logic-analyzers): 24 MHz starter analyzers to 16-channel and professional models, by bus speed and budget.
- [Best Arduino Starter Kits](${origin}/best-arduino-starter-kits): Official Arduino, ELEGOO and SunFounder starter kits and a robot car, by how you like to learn.
- [Best Oscilloscopes for Beginners](${origin}/best-oscilloscopes-for-beginners): Handheld and benchtop scopes for hobby electronics debugging.
- [All Reviews](${origin}/reviews): Every individual product review.

## Comparisons (X vs Y)

- [Practice Kit vs Project Kit](${origin}/practice-kit-vs-project-kit): Which type of soldering kit a beginner should start with.
- [Soldering Station vs Cordless Iron](${origin}/soldering-station-vs-cordless-iron): Bench station versus battery-powered iron.
- [YIHUA 926 III vs FNIRSI HS-02A](${origin}/yihua-926-iii-vs-fnirsi-hs-02a): Full soldering station versus a smart pencil iron.
- [FNIRSI HS-02A vs HS-03](${origin}/fnirsi-hs-02a-vs-fnirsi-hs-03): Corded 100W smart iron versus cordless battery iron.
- [FNIRSI HS-03 vs Fanttik T1 Max](${origin}/fnirsi-hs-03-vs-fanttik-t1-max): Two top cordless soldering irons head to head.
- [Solder Sucker vs Solder Wick](${origin}/solder-sucker-vs-solder-wick): Which desoldering tool to use, and why most benches need both.
- [Jitterbug vs Robot Car Kit](${origin}/jitterbug-vs-robot-car-kit): The best first soldering kit for kids, by age and joint count.
- [YIHUA 926 III vs Weller WE1010NA](${origin}/yihua-926-iii-vs-weller-we1010na): Budget station bundle versus the premium, professional-grade Weller brand.
- [Hakko FX-888DX vs Weller WE1010NA](${origin}/hakko-fx888dx-vs-weller-we1010na): The two trusted pro station brands compared on tips, control and value.
- [Soldering Gun vs Soldering Iron](${origin}/soldering-gun-vs-soldering-iron): Which tool suits which job, by the size of what you are joining.

## Shopping sets (complete kit lists by job)

- [All shopping sets](${origin}/sets): Every set, from a beginner bench to a full electronics workbench.
${setLines}

## Tools

- [Calculators & Reference Charts](${origin}/tools): Every free calculator and reference chart in one place.
- [Resistor Color Code Calculator](${origin}/tools/resistor-color-code-calculator): 4- and 5-band resistor values and tolerance from their colors, with a color chart.
- [LED Resistor Calculator](${origin}/tools/led-resistor-calculator): Resistor value, standard part and wattage for an LED from supply voltage, LED type and current.

## Guides

- [All Guides](${origin}/guides): Every how-to and technique guide.
${guideLines}

## Product reviews

${reviewLines}

## About

- [About](${origin}/about): Who we are and how we research and rank.
- [How We Rank](${origin}/how-we-rank): Our editorial method, what our scores mean, and what our reviews are not.
- [Kerem Başbuğ, Founder & Editor](${origin}/author/kerem-basbug): Who is responsible for the site's guides, reviews and rankings.
- [Affiliate Disclosure](${origin}/affiliate-disclosure): As an Amazon Associate we earn from qualifying purchases.
- [Contact](${origin}/contact)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
