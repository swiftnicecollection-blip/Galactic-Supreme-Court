import type { CaseDataset } from './types';

/**
 * Data-driven trial dataset matching cases_data_schema.json.
 * Judges, students, and reviewers can easily customize charges,
 * jokes, cross-examination keywords, or juror weights right here.
 */
export const CASE_DATA: CaseDataset = {
  title: 'Galactic Supreme Court: The Cosmos v. Planet Earth',
  caseNumber: 'CASE NO. 4.5-BILLION-B',
  startingMood: {
    jupiter: 50,
    pluto: 50,
    blackhole: 50,
  },
  jurorWeights: {
    jupiter: 0.35,
    pluto: 0.35,
    blackhole: 0.3,
  },
  counts: [
    {
      id: 1,
      code: 'COUNT 01',
      title: 'Orbital Littering',
      chargeText:
        'Your Honor! Earth left 36,000+ tracked pieces of space junk spinning overhead like a cosmic landfill—zero regard for pristine rings!',
      crossExamineWord: 'pristine rings',
      crossExamineRetort:
        'Counselor Saturn, your own rings are literally billions of icy rocks crashing together! Objection to the hypocrisy!',
      crossExamineBonus: {
        jupiter: 10,
        pluto: 10,
        blackhole: 10,
      },
      scienceBadge:
        'LEO debris orbits at ~7.61 km/s (27,400 km/h). A 100g bolt carries ~2.90 MJ of kinetic energy!',
      formulaKey: 'debris',
      cards: [
        {
          type: 'SCIENCE',
          label: 'Active Debris Cleanup',
          text: 'Present ClearSpace harpoons, drag sails, and laser-deorbit plans proving Earth is cleaning up.',
          banner: 'SUSTAINED!',
          saturnReply: 'Hmph. At least somebody owns a vacuum cleaner.',
          deltas: {
            jupiter: 25,
            pluto: 5,
            blackhole: 0,
          },
        },
        {
          type: 'CULTURE',
          label: 'Cricket & Google Maps',
          text: 'Point out that those satellites deliver live cricket broadcasts, weather alerts, and directions home.',
          banner: 'OBJECTION!',
          saturnReply: 'Are you defending orbital clutter with sports highlights?!',
          deltas: {
            jupiter: 5,
            pluto: 15,
            blackhole: 10,
          },
        },
        {
          type: 'WILDCARD',
          label: 'DIY Planetary Ring',
          text: 'Claim it is not trash at all—Earth is just jealous and building its own budget-friendly ring like Saturn.',
          banner: 'OVERRULED!',
          saturnReply: 'HOW DARE YOU COMPARE MY ICY MAJESTY TO SCRAP METAL!',
          deltas: {
            jupiter: -10,
            pluto: 15,
            blackhole: 30,
          },
        },
      ],
    },
    {
      id: 2,
      code: 'COUNT 02',
      title: 'Unsolicited Cosmic Mixtape',
      chargeText:
        'In 1977, humans launched the Voyager Golden Record straight past the outer planets with no noise permit!',
      crossExamineWord: 'noise permit',
      crossExamineRetort:
        'Space is a vacuum, Counselor! Nobody can even hear the record without physically catching it first!',
      crossExamineBonus: {
        jupiter: 15,
        pluto: 5,
        blackhole: 10,
      },
      scienceBadge:
        'At ~165 AU away, a light-speed signal from Voyager takes ~22.9 hours just to reach Earth!',
      formulaKey: 'voyager',
      cards: [
        {
          type: 'SCIENCE',
          label: 'Peaceful Map & Greetings',
          text: 'Show the pulsar map, math diagrams, and 55 languages sent purely as a message of scientific peace.',
          banner: 'SUSTAINED!',
          saturnReply: 'Fine. The hydrogen hyperfine line diagram is... mildly clever.',
          deltas: {
            jupiter: 20,
            pluto: 15,
            blackhole: 5,
          },
        },
        {
          type: 'CULTURE',
          label: 'No 3 AM Voice Notes',
          text: 'Remind the court they should be grateful we sent Bach and greetings instead of a 6-minute WhatsApp voice note.',
          banner: 'OBJECTION!',
          saturnReply: "Wait... what is a WhatsApp voice note? Actually, don't answer that.",
          deltas: {
            jupiter: 5,
            pluto: 15,
            blackhole: 25,
          },
        },
        {
          type: 'WILDCARD',
          label: 'Honor Pluto Track',
          text: 'Offer to add a bonus track on Voyager 3 officially declaring Pluto a full planet forever.',
          banner: 'SUSTAINED!',
          saturnReply: 'That is shameless pandering to the jury! ...Look at Pluto crying happy tears!',
          deltas: {
            jupiter: -10,
            pluto: 40,
            blackhole: 5,
          },
        },
      ],
    },
    {
      id: 3,
      code: 'COUNT 03',
      title: 'Reckless Interplanetary Driving',
      chargeText:
        'Earth launched a cherry-red Tesla Roadster toward Mars with zero license plates and an unauthorized mannequin!',
      crossExamineWord: 'zero license plates',
      crossExamineRetort:
        "Who issues interplanetary license plates? The Milky Way DMV doesn't even exist yet!",
      crossExamineBonus: {
        jupiter: 10,
        pluto: 10,
        blackhole: 10,
      },
      scienceBadge: 'Earth escape velocity: 11.19 km/s. A Hohmann transfer to Mars takes ~259 days.',
      formulaKey: 'mars',
      cards: [
        {
          type: 'SCIENCE',
          label: 'Mass Simulator Proof',
          text: 'Explain that Falcon Heavy needed a test payload anyway instead of boring concrete blocks.',
          banner: 'SUSTAINED!',
          saturnReply: 'Concrete would have had much less dramatic upholstery.',
          deltas: {
            jupiter: 25,
            pluto: 5,
            blackhole: 0,
          },
        },
        {
          type: 'CULTURE',
          label: 'Lahore Rush Hour Defense',
          text: 'Argue that one car cruising near Mars is practically empty compared to Liberty Chowk at 6 PM.',
          banner: 'OBJECTION!',
          saturnReply: 'Traffic jam on Mars? Do not give them ideas!',
          deltas: {
            jupiter: 5,
            pluto: 20,
            blackhole: 20,
          },
        },
        {
          type: 'WILDCARD',
          label: 'Blame Asteroid Belt',
          text: 'Accuse the Solar System of never installing turn signals or speed breakers in the Asteroid Belt.',
          banner: 'OVERRULED!',
          saturnReply: 'My client—er, the Asteroid Belt—takes zero liability for human joyrides!',
          deltas: {
            jupiter: -10,
            pluto: 10,
            blackhole: 25,
          },
        },
      ],
    },
    {
      id: 4,
      code: 'COUNT 04',
      title: 'The Final Cosmic Verdict',
      chargeText:
        'Even after all this chaos—why should the Universe spare one tiny blue rock from cosmic eviction?',
      crossExamineWord: 'tiny blue rock',
      crossExamineRetort:
        'We may be small, Saturn, but if Earth were compressed into a black hole its radius would only be 8.87 mm—and we still figured out gravity!',
      crossExamineBonus: {
        jupiter: 15,
        pluto: 10,
        blackhole: 15,
      },
      scienceBadge:
        "Sagittarius A* event horizon radius: ~12.3 million km. Earth's Schwarzschild radius: just 8.87 mm!",
      formulaKey: 'blackhole',
      cards: [
        {
          type: 'SCIENCE',
          label: 'The Universe Looking Back',
          text: 'Cite JWST, LIGO, and Voyager: Earth is the only world we know that learned to understand the stars.',
          banner: 'SUSTAINED!',
          saturnReply: '...Okay, fine. That line actually got me.',
          deltas: {
            jupiter: 30,
            pluto: 15,
            blackhole: 10,
          },
        },
        {
          type: 'CULTURE',
          label: 'Chai, Samosas & Stargazing',
          text: "Rest your case on humanity's greatest cosmic inventions: warm chai, rooftop stargazing, and sharing food.",
          banner: 'OBJECTION!',
          saturnReply: 'Food cannot outweigh physics! ...Wait, is that cardamom?',
          deltas: {
            jupiter: 5,
            pluto: 25,
            blackhole: 20,
          },
        },
        {
          type: 'WILDCARD',
          label: 'Slide Samosas to Pluto',
          text: 'Casually slide a hot plate of samosas with mint chutney across the orbital bench directly to Pluto.',
          banner: 'OVERRULED!',
          saturnReply: 'STOP! THAT IS BRIBERY! ...Hey, Sagittarius A* just ate the plate!',
          deltas: {
            jupiter: -15,
            pluto: 35,
            blackhole: 25,
          },
        },
      ],
    },
  ],
  endings: [
    {
      min: 85,
      id: 'acquittal',
      stamp: 'UNANIMOUS ACQUITTAL',
      title: 'Honorary Cosmic Citizen',
      color: '#FFD166',
      verdictText:
        'Chief Justice Sol slams the gavel in triumph! Earth is officially acquitted, Saturn owes an apology, and Pluto asks for your autograph.',
    },
    {
      min: 60,
      id: 'probation',
      stamp: 'SUSPENDED SENTENCE',
      title: '100 Years Cosmic Probation',
      color: '#00F0FF',
      verdictText:
        'Earth survives—on condition that humanity cleans up its orbital junk, stops firing sports cars at Mars, and shares the chai recipe.',
    },
    {
      min: 35,
      id: 'service',
      stamp: 'COMMUNITY SERVICE',
      title: "500 Years Sweeping Saturn's Rings",
      color: '#FF9F1C',
      verdictText:
        "You saved Earth from evaporation, barely. Grab a cosmic broom—every weekend for the next five centuries belongs to Saturn's driveway.",
    },
    {
      min: 0,
      id: 'vaporized',
      stamp: 'GUILTY & VAPORIZED',
      title: 'Swallowed by Sagittarius A*',
      color: '#FF2A54',
      verdictText:
        "The Black Hole got bored and swallowed the gavel, the desk, and Earth's Wi-Fi. Time dilation says you still have time to click Retry Appeal!",
    },
  ],
};

export const JUROR_META = {
  jupiter: {
    id: 'jupiter' as const,
    name: 'Jupiter',
    role: 'Strict Realist',
    weightLabel: '35%',
    color: '#FF9F1C',
  },
  pluto: {
    id: 'pluto' as const,
    name: 'Pluto',
    role: 'Bitter Underdog',
    weightLabel: '35%',
    color: '#7DD3FC',
  },
  blackhole: {
    id: 'blackhole' as const,
    name: 'Sagittarius A*',
    role: 'Cosmic Wildcard',
    weightLabel: '30%',
    color: '#C084FC',
  },
};

export const OPENING_LINES = [
  'All rise in the Orbital Tribunal! Docket 4.5-Billion-B is now in session.',
  'Counselor Saturn brings 4 severe counts against Planet Earth. Defend your rock—wisely, scientifically, or shamelessly.',
];
