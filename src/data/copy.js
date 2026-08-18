import { assetUrl } from './assetUrl'

/**
 * Copy Set v1 — signed off 12 Aug 2026, locked.
 *
 * Every string below is transcribed verbatim from docs/Copy_Set_v1.md.
 * Do not rewrite, paraphrase, or add strings. If a slot needs copy that
 * isn't here (e.g. a postcard heading), that's a Copy Set change and
 * needs sign-off — it does not get invented at build time.
 *
 * Item feedback copy is included because it belongs to this locked set,
 * but nothing in Phase 1 renders it — feedback lands in Phase 2.
 */

export const POSTCARDS = {
  hike: {
    context: 'Hike',
    round: 1,
    body: "Tomorrow's activity is a hike into the mountains. Pack your suitcase with what you need for the trail.",
    postcard: assetUrl('/assets/backgrounds/bg-hike-postcard.png'),
    background: assetUrl('/assets/backgrounds/bg-hike-backdrop.png'),
  },
  dormlife: {
    context: 'Dorm Life',
    round: 2,
    body: "You've settled into your dorm room. Language classes start tomorrow. Pack your suitcase with what you need for daily camp life.",
    postcard: assetUrl('/assets/backgrounds/bg-dormlife-postcard.png'),
    background: assetUrl('/assets/backgrounds/bg-dormlife-backdrop.png'),
  },
}

/**
 * Round-complete copy. Added to Copy Set v1 on 14 Aug 2026 under sign-off —
 * see the 14 Aug entry in docs/Copy_Set_v1.md for the rationale and the
 * placement decision (in-place beat, never its own screen).
 */
export const ROUND_COMPLETE = {
  hike: 'Round 1 packed. Nice work.',
  dormlife: 'Round 2 packed. Nice work.',
}

/**
 * Checklist screen copy. Locked in Copy_Set_v2.md, 17 Aug 2026.
 * Verbatim — nothing here is composed or reworded at build time.
 */
export const CHECKLIST = {
  screenHeading: 'What to pack for camp',
  sections: {
    mustHave: { heading: 'Must have', sub: 'Pack these for camp.' },
    niceToHave: {
      heading: 'Nice to have',
      sub: 'Good for camp in general, just not for these two days.',
    },
    dontNeed: { heading: "Don't need this", sub: 'Not needed for camp at all.' },
    important: { heading: 'Important', sub: 'Pack this separately.' },
  },
  descriptions: {
    swimsuits: 'Good for camp. Not needed for the hike or your dorm days.',
    pets: "Pets need to stay safely at home while you're at camp.",
    tent: "You're staying in a dorm room, no tent needed.",
    passport: 'Keep this in your hand luggage, not this bag.',
  },
  /* Row order for the two informational sections, taken from the locked copy
     block rather than from pool order — those lists are authored, not derived. */
  order: {
    nice: ['swimsuits'],
    no: ['pets', 'tent'],
    important: ['passport'],
  },
  footer: "This list covers today's activities. Ask your parent for the full camp packing list.",
  nameLabel: 'Your name',
  download: 'Download checklist',
}

export const FEEDBACK = {
  hike: {
    'rucksack':        'Good pick. Your rucksack carries all your hiking gear.',
    'hat-gloves':      'Nice one. Mountain air turns cold fast, even in summer.',
    'raincoat':        'Good call. Mountain weather changes fast, so rain gear helps.',
    'trainers':        'Smart pick. Trainers grip the trail better than other shoes.',
    'passport':        "Not this time. You don't need your passport once you're at camp.",
    'adaptor-charger': "Not today. There's no power out on the trail.",
    'swimsuits':       "Not this time. Check today's plan, this hike has no swimming.",
    'hairdryer':       'Leave it behind. You carry your own bag, so pack light.',
    'pets':            'Not for this trip. Pets need to stay somewhere safe while you explore.',
    'tent':            "No need. You're back at camp before dark tonight.",
  },
  dormlife: {
    'rucksack':        'Good pick. Your rucksack carries your books to class.',
    'adaptor-charger': 'Good pick. Your dorm room has power for charging.',
    'hairdryer':       "Good pick. You'll use this every day getting ready.",
    'trainers':        'Smart pick. Trainers are comfy for walking around camp all day.',
    'passport':        'Not this time. It stays checked in and safe once camp starts.',
    'tent':            'No need. Your dorm room is already your shelter.',
    'hat-gloves':      "Not today. Your dorm room stays warm, so you don't need these.",
    'raincoat':        'Not today. This gear is for outside, not for your room.',
    'swimsuits':       'Not this time. Swim days are their own thing, not today.',
    'pets':            'Not for this trip. Pets need somewhere safe while you settle in.',
  },
}
