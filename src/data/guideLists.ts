import { ACCESSORY_GROUPS } from '@/data/accessoryGroups';
import { TEST_GEAR_GROUPS } from '@/data/testGear';

/** Products on /best-soldering-stations. Shared so guides can show the list's size. */
export const STATION_SLUGS = [
  'hakko-fx888dx-digital-soldering-station',
  'weller-we1010na-soldering-station',
  'yihua-926-iii-soldering-station',
  'yihua-939d-plus-digital-soldering-station',
  'wep-882d-hot-air-rework-soldering-station',
  'crtsweker-100w-digital-soldering-station-kit',
] as const;

export interface GuideList {
  href: string;
  /** Lower-case noun phrase that reads after "our", e.g. "soldering flux". */
  noun: string;
  count: number;
}

const NOUNS: Record<string, string> = {
  'solder-wire': 'solder wire',
  flux: 'soldering flux',
  desoldering: 'desoldering tool',
  'fume-extractors': 'fume extractor',
  holders: 'helping hands and PCB holder',
  magnifiers: 'microscope and magnifier',
  'mats-esd': 'soldering mat and ESD',
  'tip-care': 'tip, stand and tip cleaner',
  'wire-strippers': 'wire stripper',
  'cutters-tweezers': 'flush cutter and tweezers',
  'hot-air': 'hot air rework station',
  'paste-plates': 'solder paste and hot plate',
  'arduino-kits': 'Arduino starter kit',
  'parts-boards': 'component kit and perfboard',
  essentials: 'soldering accessory',
  multimeters: 'multimeter',
  oscilloscopes: 'oscilloscope',
  'power-supplies': 'bench power supply',
  'component-testers': 'component tester and LCR meter',
  'logic-analyzers': 'logic analyzer',
  stations: 'soldering station',
};

/**
 * The buying list a guide points to (frontmatter `relatedList`). Counts come from
 * the same slug lists the roundup pages render, so "See All {n}" cannot drift.
 */
export function guideList(key: string): GuideList | undefined {
  if (key === 'stations') {
    return { href: '/best-soldering-stations', noun: NOUNS.stations, count: STATION_SLUGS.length };
  }
  const group = [...ACCESSORY_GROUPS, ...TEST_GEAR_GROUPS].find((g) => g.key === key);
  return group && { href: group.href, noun: NOUNS[group.key] ?? group.label.toLowerCase(), count: group.slugs.length };
}
