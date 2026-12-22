import type { Product } from '@/lib/types';

/**
 * Curated catalog of soldering practice kits and the tools that go with them.
 *
 * ASINs, brands and images are real Amazon catalog entries (sourced from the
 * Amazon catalog), so affiliate links resolve correctly. Editorial fields
 * (scores, pros/cons, verdicts) are our own. Live price & availability are
 * layered on top at build time via the Product Advertising API when enabled —
 * see `src/lib/products.ts`. We never display a hard-coded price as the current
 * price, which keeps the site compliant with the Associates Operating Agreement.
 */
const UPDATED = '2026-06-19';

export const PRODUCTS: Product[] = [
  {
    asin: 'B0DWMFM1BT',
    slug: 'amomii-testudo-soldering-practice-kit',
    title: 'amomii Testudo Soldering Practice Kit',
    fullTitle:
      'amomii Testudo: Soldering Practice Kit. Build 3 Gadgets: Digital Piano, Game Console & Keypad. With Arduino Compatible microcontroller, PDF and video tutorials.',
    brand: 'amomii',
    category: 'practice',
    award: 'Best Overall',
    rank: 1,
    ourScore: 9.5,
    priceTier: '$$',
    featured: true,
    tagline: 'Three real gadgets, guided tutorials, and an Arduino-compatible brain.',
    excerpt:
      'The most rewarding way to learn soldering today: build a digital piano, a mini game console, and a keypad on one Arduino-compatible board, with step-by-step PDF and video tutorials.',
    bestFor: 'Beginners and gift-givers who want a kit that actually does something fun.',
    pros: [
      'Builds three working gadgets, not just a scrap board',
      'Arduino-compatible microcontroller you can reprogram later',
      'Clear PDF and video tutorials aimed at first-timers',
      'Mix of through-hole joints that teach real technique',
    ],
    cons: [
      'You still need to supply your own soldering iron and solder',
      'A little pricier than bare practice boards',
    ],
    features: [
      'Build 3 projects: digital piano, game console, keypad',
      'Arduino-compatible microcontroller included',
      'Beginner-friendly PDF + video tutorials',
      'Through-hole components for fundamentals practice',
    ],
    verdict:
      'If you only buy one soldering practice kit, make it this one. The Testudo turns practice joints into three gadgets you will actually keep, and because the board is Arduino-compatible you can reprogram it long after the soldering is done. The tutorials are genuinely beginner-grade, which is what separates a kit people finish from one that ends up in a drawer.',
    roundupNote:
      'Ranked first because it solves the problem that ends most soldering attempts: boredom. Three finished gadgets and genuinely beginner-grade tutorials keep people at the bench long enough for the technique to stick.',
    inTheBox: [
      'Testudo PCB with an Arduino-compatible microcontroller',
      'Components for the digital piano, game console and keypad builds',
      'Step-by-step PDF and video tutorials',
      'No soldering iron or solder — you supply those',
    ],
    firstSteps:
      'Read the tutorial for your first build all the way through before heating the iron, then lay the components out by value so you are not hunting for parts mid-joint. Solder the lowest-profile parts first — resistors and diodes sit flat and stay put when you flip the board — and leave the microcontroller header until your joints look consistent. Power it up after each section rather than at the very end; finding a dull joint after three components is far easier than after thirty.',
    alternatives: [
      {
        slug: 'elenco-practical-soldering-project-kit',
        why: 'Costs far less and has the clearest manual of any kit here, if you would rather learn on one simple project than three gadgets.',
      },
      {
        slug: 'pemenol-retro-game-console-soldering-kit',
        why: 'A better gift for a teenager who mainly wants a playable console at the end, with difficulty levels instead of three separate builds.',
      },
    ],
    faqs: [
      {
        question: 'Does the amomii Testudo come with a soldering iron?',
        answer:
          'No. The kit includes the board, the components and the tutorials, but you supply the iron and solder. A temperature-controlled station is the easiest pairing; if you have no tools at all, a complete iron kit covers everything else you need.',
      },
      {
        question: 'Can you reprogram the Testudo after building it?',
        answer:
          'Yes — the board is Arduino-compatible, so once the soldering is done you can load your own sketches and change how the piano, console and keypad behave. That is what keeps it useful after the build, unlike kits that do one fixed thing.',
      },
      {
        question: 'Is the Testudo suitable for a complete beginner?',
        answer:
          'It is, provided you take the tutorials in order. The joints are through-hole and forgiving, and the guides are written for first-timers. If you have never held an iron, practise a few joints on a scrap board first.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51+IGiK2DFL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0002LUAL6',
    slug: 'elenco-practical-soldering-project-kit',
    title: 'Elenco Practical Soldering Project Kit (SP-1A)',
    fullTitle: 'Elenco Practical Soldering Project Kit',
    brand: 'Elenco',
    category: 'practice',
    award: 'Best for Absolute Beginners',
    rank: 2,
    ourScore: 9.1,
    priceTier: '$',
    featured: true,
    tagline: 'The classic learn-to-solder kit that builds a working device.',
    excerpt:
      "Elenco's SP-1A has taught soldering in classrooms for years. You assemble a working electronic project while a clear manual walks you through every joint.",
    bestFor: 'Students, classrooms, and anyone who wants a proven, low-cost starting point.',
    pros: [
      'Time-tested, classroom-trusted instructions',
      'Builds a functioning electronic device',
      'Inexpensive and widely available',
      'Great for teaching the fundamentals of a clean joint',
    ],
    cons: [
      'Through-hole only — no surface-mount practice',
      'Plain project compared with modern gadget kits',
    ],
    features: [
      'Step-by-step illustrated assembly manual',
      'All components included to build the project',
      'Through-hole soldering fundamentals',
      'Designed for education and self-teaching',
    ],
    verdict:
      'Elenco has been the default classroom soldering kit for a reason: the manual is clear, the project works when you finish, and it costs very little. It will not teach you surface-mount work, but for learning to make a clean, reliable through-hole joint there is no safer first purchase.',
    roundupNote:
      'The safest first purchase on this page. It has taught soldering in classrooms for years, and the illustrated manual explains not just what to do but why each joint should look the way it does.',
    inTheBox: [
      'SP-1A printed circuit board',
      'All components needed to complete the project',
      'Illustrated step-by-step assembly and instruction manual',
      'Iron and solder are not included',
    ],
    firstSteps:
      'Work through the manual in order rather than skipping to the assembly diagram — the early pages explain joint quality, which is the part most beginners get wrong. Bend the component leads before inserting so parts sit flush, solder one joint, then stop and compare it with the manual photo of a good joint. Trim leads only after the solder has cooled, and keep the offcuts: they make excellent material for testing your iron temperature.',
    alternatives: [
      {
        slug: 'amomii-testudo-soldering-practice-kit',
        why: 'Costs more but finishes as three reprogrammable gadgets, which keeps learners engaged for longer than a single project.',
      },
      {
        slug: 'tingbowie-soldering-practice-kit',
        why: 'Even cheaper and has no finished device to ruin, so you can solder and desolder the same joints repeatedly.',
      },
    ],
    faqs: [
      {
        question: 'What do you build with the Elenco SP-1A?',
        answer:
          'You assemble a working electronic project from the included board and components while the manual teaches soldering technique step by step. The point is the skill rather than the gadget, which is why it has been a classroom staple for so long.',
      },
      {
        question: 'Is the Elenco kit good for classrooms?',
        answer:
          'It is one of the most widely used education kits for exactly that reason: the instructions are clear enough for students to follow with light supervision, the cost per student is low, and every kit teaches the same fundamentals.',
      },
      {
        question: 'Does the Elenco SP-1A teach surface-mount soldering?',
        answer:
          'No, it is through-hole only. That is the right place to start, because through-hole joints are far more forgiving. When you are ready for surface-mount work, move to a dedicated SMD practice board.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/512KBowQQ1L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B00VWB8F8K',
    slug: 'gikfun-smd-smt-welding-practice-board-ek7028',
    title: 'Gikfun SMD/SMT Welding Practice Board (EK7028)',
    fullTitle: 'Gikfun DIY SMD SMT Welding Practice Soldering Skill Training Board Ek7028',
    brand: 'Gikfun',
    category: 'practice',
    award: 'Best for SMD/SMT Skills',
    rank: 3,
    ourScore: 8.9,
    priceTier: '$',
    featured: true,
    tagline: 'Step up from through-hole to surface-mount with a dedicated training board.',
    excerpt:
      'A purpose-built board packed with surface-mount footprints and components so you can practice the fine, tweezer-and-flux work that modern electronics demand.',
    bestFor: 'Hobbyists ready to graduate from through-hole to surface-mount soldering.',
    pros: [
      'Real SMD/SMT footprints across multiple sizes',
      'Cheap enough to practice on repeatedly',
      'Lights up to confirm a successful build',
      'Excellent skill bridge before working on real PCBs',
    ],
    cons: [
      'Surface-mount is harder — expect a learning curve',
      'Needs fine-tip iron, flux, and tweezers (not all included)',
    ],
    features: [
      'Surface-mount (SMD/SMT) practice footprints',
      'Multiple component sizes for graduated difficulty',
      'Functional indicator circuit when assembled',
      'Compact training board format',
    ],
    verdict:
      'Once you can make a clean through-hole joint, this is the board that teaches the next skill: placing and reflowing tiny surface-mount parts. It is inexpensive, so you can buy two and not panic about ruining the first. Pair it with a fine tip, good flux, and tweezers.',
    roundupNote:
      'The board we point people to the first time they try surface-mount work. The footprints step down in size as you go, and the indicator circuit lights up when you get it right, so you get a pass-or-fail answer on your own joints.',
    inTheBox: [
      'EK7028 SMD/SMT practice PCB',
      'Assorted surface-mount components in several sizes',
      'Indicator circuit parts so the finished board lights up',
      'Tweezers, flux and a fine tip are not included',
    ],
    firstSteps:
      'Surface-mount work rewards preparation more than speed. Add flux to the pads, tin one pad only, then hold the part with tweezers and reflow that single joint to tack it in place before soldering the other side. Start with the largest footprints and work down in size — by the time you reach the small parts your hands will have found the right rhythm. If a part shifts, add flux and reflow rather than adding more solder.',
    alternatives: [
      {
        slug: 'dzrcoxi-smd-smt-practice-kit-3-pack',
        why: 'Three boards instead of one, so you can repeat the same joints until the technique is automatic.',
      },
      {
        slug: 'qlouni-100w-smd-soldering-practice-kit-with-iron',
        why: 'Includes a digital iron with the boards, which makes it the better buy if you do not own a temperature-controlled iron yet.',
      },
    ],
    faqs: [
      {
        question: 'What tools do you need for the Gikfun EK7028?',
        answer:
          'A fine conical or small chisel tip, fine tweezers, flux and good light are the practical minimum. Surface-mount parts are too small to hold by hand, and without flux the solder will not wet the pads cleanly.',
      },
      {
        question: 'Is SMD soldering too hard for a beginner?',
        answer:
          'It is harder than through-hole, but it is a technique rather than a talent. Most people manage the larger footprints on this board in their first session. Learn clean through-hole joints first, then treat this board as the next step up.',
      },
      {
        question: 'How do you know if the Gikfun board is soldered correctly?',
        answer:
          'The board includes an indicator circuit, so a correct build lights up when powered. If it does not, the most common causes are a part that is not actually bonded to its pad, a solder bridge between pads, or a component fitted the wrong way round.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/61WCERsPyXL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B08KDLR6P6',
    slug: 'dzrcoxi-smd-smt-practice-kit-3-pack',
    title: 'DZRCOXI SMD/SMT Practice Kit (3 Boards)',
    fullTitle: 'Soldering Practice Kit, 3 Kits SMD SMT Weldering Skills Training Board (Soldering-All)',
    brand: 'DZRCOXI',
    category: 'practice',
    award: 'Best Value Multi-Pack',
    rank: 4,
    ourScore: 8.6,
    priceTier: '$',
    featured: true,
    tagline: 'Three boards means three attempts — the fastest way to build muscle memory.',
    excerpt:
      'A three-board set of surface-mount training kits. Repetition is how soldering skill sticks, and a multi-pack lets you practice the same joints until they are second nature.',
    bestFor: 'Self-learners who want volume practice without buying boards one at a time.',
    pros: [
      'Three boards for repeated practice',
      'Strong value per board',
      'Good range of component types to solder',
      'Forgiving way to learn through repetition',
    ],
    cons: [
      'Instructions are basic',
      'Component quality is budget-grade',
    ],
    features: [
      '3 surface-mount training boards',
      'Assorted SMD/SMT components',
      'Repeatable practice format',
      'Budget-friendly per-board cost',
    ],
    verdict:
      'Skill comes from reps, and this pack gives you three. The components are budget-grade and the instructions are thin, but for the price you get enough practice surface to genuinely improve. Buy it as a companion to a more guided kit.',
    roundupNote:
      'Picked purely on repetition value. Skill comes from doing the same joint until it stops being a decision, and three boards for the price of one gives you the reps without a second order.',
    inTheBox: [
      'Three SMD/SMT training boards',
      'Assorted surface-mount components for each board',
      'Basic assembly instructions',
      'No iron, flux or tweezers included',
    ],
    firstSteps:
      'Treat the first board as a throwaway. Use it to find the temperature and tip that work for you, and deliberately practise removing parts as well as fitting them — desoldering is the skill that rescues every later mistake. Build the second board carefully, and save the third for a session a week later, when you can see how much of the technique actually stuck.',
    alternatives: [
      {
        slug: 'gikfun-smd-smt-welding-practice-board-ek7028',
        why: 'A single board with graduated footprints and an indicator circuit that confirms a correct build.',
      },
      {
        slug: 'gikfun-smd-smt-practice-board-ae1173',
        why: 'The cheapest way to drill surface-mount joints if you only want one more board rather than three.',
      },
    ],
    faqs: [
      {
        question: 'Are three practice boards worth it?',
        answer:
          'For surface-mount work, yes. The first attempt is usually about learning the tool and the second about learning the technique; the third is where joints start to look consistent. Buying a multi-pack removes the temptation to stop after one.',
      },
      {
        question: 'What are the instructions like?',
        answer:
          'Basic. The kit is aimed at people who already understand the idea of soldering and want practice surface, not a guided tutorial. Pair it with our beginner guide if you want the technique explained alongside.',
      },
      {
        question: 'Do these boards do anything when finished?',
        answer:
          'They are training boards rather than gadgets, so treat the finished result as evidence of technique rather than something to keep. If you want a working device at the end, a project kit is a better fit.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/61ZNeinUdnS.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B01HPSRXJ0',
    slug: 'gikfun-smd-smt-practice-board-ae1173',
    title: 'Gikfun SMD/SMT Components Practice Board (AE1173)',
    fullTitle: 'Gikfun DIY SMD/SMT Components Practice Board Soldering Skill Training Kit AE1173',
    brand: 'Gikfun',
    category: 'practice',
    award: 'Best Budget Practice Board',
    rank: 5,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'A no-frills surface-mount board at a pocket-money price.',
    excerpt:
      'A simple, affordable surface-mount practice board from Gikfun. Nothing fancy — just footprints to solder until your hands are steady.',
    bestFor: 'Anyone who wants the cheapest legitimate way to practice SMD work.',
    pros: [
      'Very low cost',
      'Good for drilling a single skill',
      'Compact and easy to store',
      'From a known hobby-electronics brand',
    ],
    cons: [
      'Minimal instructions',
      'Single board, limited reuse',
    ],
    features: [
      'Surface-mount practice footprints',
      'Assorted SMD components',
      'Compact training board',
      'Entry-level price point',
    ],
    verdict:
      'A barebones board for drilling surface-mount technique on the cheap. There is little hand-holding, so it suits someone who already understands the basics and just wants more reps without spending much.',
    roundupNote:
      'The budget option when you simply need more surface-mount reps. No tutorial, no gadget, no frills — just another board of footprints for very little money.',
    inTheBox: [
      'AE1173 surface-mount practice PCB',
      'Assorted SMD components',
      'Minimal printed instructions',
      'Tools and consumables not included',
    ],
    firstSteps:
      'Because there is little hand-holding, set your own goal before you start: consistent joints on one component size, then move down. Flux every pad, tack one side of each part first, and check your work under magnification — at these sizes a joint that looks fine to the naked eye can be sitting on the pad rather than bonded to it.',
    alternatives: [
      {
        slug: 'gikfun-smd-smt-welding-practice-board-ek7028',
        why: 'The better first SMD board: graduated sizes and an indicator circuit that tells you whether the build works.',
      },
      {
        slug: 'dzrcoxi-smd-smt-practice-kit-3-pack',
        why: 'Three boards for repetition, which is what actually builds surface-mount confidence.',
      },
    ],
    faqs: [
      {
        question: 'Is this board suitable as a first SMD kit?',
        answer:
          'It works, but the instructions are minimal, so it suits someone who already knows the basics and wants cheap practice surface. A board with graduated footprints and a working indicator circuit is a friendlier introduction.',
      },
      {
        question: 'What magnification do you need?',
        answer:
          'A helping-hands magnifier is enough for the larger footprints. For the smallest parts and any fine-pitch work, a head-mounted magnifier or an inexpensive USB microscope makes a noticeable difference to joint quality.',
      },
      {
        question: 'Can you reuse the board after soldering it?',
        answer:
          'Partly. You can desolder parts with wick and refit them a few times, which is useful practice in itself, but pads eventually lift with repeated heat. At this price most people simply buy another board.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51GcjGLJmVL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0F66V2YJ4',
    slug: 'pemenol-retro-game-console-soldering-kit',
    title: 'PEMENOL 7-in-1 Retro Game Console Soldering Kit',
    fullTitle:
      'PEMENOL 7-in-1 Game Soldering Project Kit, DIY Retro Handheld Game Console Electronics Kit for STEM Learning, 3 Difficulty Levels',
    brand: 'PEMENOL',
    category: 'project',
    award: 'Best for Teens',
    rank: 6,
    ourScore: 8.8,
    priceTier: '$$',
    featured: true,
    tagline: 'Solder a working handheld game console — with three difficulty levels.',
    excerpt:
      'Build a retro handheld that plays classic games when you finish. With three difficulty levels, it grows with the learner — making it a standout STEM gift.',
    bestFor: 'Teens, students, and gamers who want a payoff they can play.',
    pros: [
      'Finished kit is a playable game console',
      'Three difficulty levels for graduated learning',
      'Excellent motivation for younger learners',
      'Solid STEM classroom or gift choice',
    ],
    cons: [
      'More components means a longer build',
      'Iron and solder not included',
    ],
    features: [
      'Builds a 7-in-1 retro handheld game console',
      'Three selectable difficulty levels',
      'STEM-focused instructions',
      'Through-hole soldering practice',
    ],
    verdict:
      'Nothing motivates a young solderer like a console they can actually play afterwards. The three difficulty levels mean it suits a nervous first-timer or a confident teen, and the finished gadget is good enough that it does not get abandoned. A genuinely great gift.',
    roundupNote:
      'The kit that gets teenagers to the last joint. Three difficulty levels mean the same box suits a nervous first-timer or a confident builder, and nobody abandons a console they are close to playing.',
    inTheBox: [
      'Handheld console PCB and through-hole components',
      'Display, controls and housing parts for the finished console',
      'STEM-focused assembly instructions with three difficulty levels',
      'Iron, solder and batteries not included',
    ],
    firstSteps:
      'Pick the difficulty level honestly — the easiest level still teaches every joint type, and finishing beats struggling. Fit the low components first and save the display and controls for last so nothing blocks your iron. Before closing the housing, power the console and test every button, because a button that does not respond is usually one unsoldered pin and is far easier to reach before assembly.',
    alternatives: [
      {
        slug: 'tkxec-7-game-handheld-soldering-kit',
        why: 'Another seven-game handheld that runs from USB or four AAA batteries, if you do not need the difficulty levels.',
      },
      {
        slug: 'mioyoow-line-following-robot-soldering-kit',
        why: 'A robot that senses and follows a line, which holds attention longer than a console for a curious kid.',
      },
    ],
    faqs: [
      {
        question: 'What age is the PEMENOL console kit suitable for?',
        answer:
          'It suits teenagers and adults, and younger children with an adult handling or closely supervising the iron. The build is longer than a first-solder kit, so it works best for someone who has soldered at least once before.',
      },
      {
        question: 'How long does the build take?',
        answer:
          'Most people spend a couple of unhurried sessions on it. Rushing is the main cause of problems, so treat it as two evenings rather than one and check your work as you go.',
      },
      {
        question: 'What games does it play?',
        answer:
          'It builds into a seven-in-one retro handheld — simple classic-style games rather than modern graphics. The appeal is that you soldered the console yourself, which is exactly what keeps learners motivated.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51JlI1PqsqL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B09MN6JCMC',
    slug: 'mioyoow-diy-digital-clock-soldering-kit',
    title: 'MiOYOOW DIY Digital Clock Soldering Kit',
    fullTitle:
      'MiOYOOW 4-Digit DIY Digital Clock Kit with Acrylic Shell, Electronics Alarm Clock Soldering Practice Kit with Adjustable Brightness',
    brand: 'MiOYOOW',
    category: 'project',
    award: 'Best Clock Project',
    rank: 7,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'A desk clock you built yourself — with an acrylic case to show it off.',
    excerpt:
      'Assemble a four-digit digital alarm clock with adjustable brightness and a clear acrylic shell. A practical project that ends up on your desk, not in a drawer.',
    bestFor: 'Learners who want a useful, display-worthy finished product.',
    pros: [
      'Genuinely useful finished clock',
      'Acrylic case makes a tidy result',
      'Adjustable brightness and alarm function',
      'Approachable component count',
    ],
    cons: [
      'Instructions can be terse',
      'Iron and solder sold separately',
    ],
    features: [
      '4-digit digital clock with alarm',
      'Adjustable display brightness',
      'Clear acrylic enclosure included',
      'Through-hole soldering project',
    ],
    verdict:
      'A clock is the perfect first project: not too many joints, and a result you will actually use. The acrylic case lifts it above the usual bare-board kit, and the brightness and alarm features make it a real desk gadget once assembled.',
    roundupNote:
      'The most practical first project here. A modest joint count, an acrylic case that makes the result look finished, and a clock that ends up on a desk instead of in a drawer.',
    inTheBox: [
      '4-digit digital clock PCB and components',
      'Clear acrylic enclosure with fixings',
      'Alarm and brightness control parts',
      'Iron, solder and power supply not included',
    ],
    firstSteps:
      'The display is the part people get wrong, so confirm its orientation against the silkscreen before any solder touches it. Solder resistors and small parts first, then the display, then any buttons. Test the clock before assembling the acrylic case — the panels are easy to fit but tedious to remove if you need to reach a joint underneath.',
    alternatives: [
      {
        slug: 'mioyoow-led-desk-lamp-soldering-kit',
        why: 'A similarly useful result with fewer joints, if you want a shorter build that still earns desk space.',
      },
      {
        slug: 'diymore-fm-radio-soldering-kit',
        why: 'A classic first project with a transparent case and an audible payoff rather than a display.',
      },
    ],
    faqs: [
      {
        question: 'Is the clock kit good for a first project?',
        answer:
          'Yes. The joint count is manageable, the parts are through-hole, and the finished clock is genuinely usable — which matters, because people take more care over something they intend to keep.',
      },
      {
        question: 'What are the instructions like?',
        answer:
          'Terse. The board is well marked, so most people manage by following the silkscreen, but if you want your hand held through each step, a kit with a fuller manual is a better first purchase.',
      },
      {
        question: 'Does the clock keep time without power?',
        answer:
          'Treat it as a mains or USB-powered desk clock rather than a battery-backed one; check the current listing for the exact power arrangement before ordering if that matters to you.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51FF4o7ESrL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0BFHGK7JQ',
    slug: 'gikfun-led-chaser-soldering-kit',
    title: 'Gikfun LED Chaser Soldering Kit (81 LEDs)',
    fullTitle:
      'Gikfun LED Chaser Soldering Practice Kit PCB Board 81 LEDs for STEM Electronics School Learning Project DIY EK1974',
    brand: 'Gikfun',
    category: 'project',
    award: 'Best LED Project',
    rank: 8,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: '81 LEDs and a lot of joints — repetition practice that ends in a light show.',
    excerpt:
      'An LED chaser board with 81 LEDs to solder. The sheer number of identical joints makes it superb repetition practice, and the running-light effect is a satisfying reward.',
    bestFor: 'Learners who want high-volume joint practice with a visual payoff.',
    pros: [
      '81 LEDs = lots of repetition practice',
      'Eye-catching running-light effect when done',
      'Reinforces consistent joint technique',
      'Affordable STEM project',
    ],
    cons: [
      'Repetitive build can feel long',
      'Polarity mistakes are easy if rushed',
    ],
    features: [
      '81-LED chaser PCB',
      'High joint count for repetition practice',
      'Animated running-light output',
      'STEM learning project',
    ],
    verdict:
      'Eighty-one LEDs is a lot of identical joints, and that is exactly the point — consistency comes from repetition. Mind the LED polarity and you will finish with a hypnotic running-light display and noticeably steadier hands.',
    roundupNote:
      'Eighty-one nearly identical joints is the entire point. Nothing builds consistent technique faster than repetition, and the running-light effect gives you something to watch at the end of it.',
    inTheBox: [
      'LED chaser PCB',
      '81 LEDs plus supporting components',
      'Basic assembly instructions',
      'Iron, solder and power source not included',
    ],
    firstSteps:
      'Check LED polarity once and then set up a rhythm: every LED goes in the same way round, so a single system — long leg toward the marked pad, every time — prevents the one mistake this kit punishes. Solder in rows of ten and inspect each row before moving on. If the chase pattern skips a position later, the fault is almost always that one LED reversed or one dull joint in that row.',
    alternatives: [
      {
        slug: 'tkxec-7-game-handheld-soldering-kit',
        why: 'Also LED-heavy, but the finished board is a playable handheld console rather than a light display.',
      },
      {
        slug: 'tingbowie-soldering-practice-kit',
        why: 'Cheaper repetition if you only want joint practice and do not need a finished effect.',
      },
    ],
    faqs: [
      {
        question: 'Is 81 LEDs too many for a beginner?',
        answer:
          'No — it is repetitive rather than difficult, and repetition is exactly what turns a shaky joint into a reliable one. Break it into sessions rather than trying to finish in one sitting.',
      },
      {
        question: 'What happens if one LED is backwards?',
        answer:
          'That position stays dark and the chase appears to skip it. Desolder the LED with wick or a pump, turn it round and reflow the joints; catching it early with row-by-row testing saves a lot of hunting.',
      },
      {
        question: 'Does it need programming?',
        answer:
          'No. The running-light pattern is built into the circuit, so it works as soon as the board is correctly assembled and powered.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51IGIe6pyWL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0DTFB3T6K',
    slug: 'lepanda-fm-radio-soldering-kit',
    title: 'LEPANDA DIY FM Radio Soldering Kit',
    fullTitle:
      'Radio with 2inch Speaker and Acrylic Case, DIY FM Radio Soldering Project, Electronic Soldering Practice Kit for High School STEM Education',
    brand: 'LEPANDA',
    category: 'project',
    award: 'Best Audio Project',
    rank: 9,
    ourScore: 8.2,
    priceTier: '$',
    featured: false,
    tagline: 'Build a working FM radio with a real speaker and acrylic case.',
    excerpt:
      'Solder together a functioning FM radio with a 2-inch speaker and acrylic enclosure. Hearing your build play actual stations is a uniquely satisfying first-project moment.',
    bestFor: 'STEM students and hobbyists who want an audio payoff.',
    pros: [
      'Finished radio actually receives FM stations',
      '2-inch speaker and acrylic case included',
      'Memorable, audible result',
      'Good high-school STEM project',
    ],
    cons: [
      'Tuning components need care',
      'Iron and solder not included',
    ],
    features: [
      'DIY FM radio with 2-inch speaker',
      'Acrylic case included',
      'Through-hole soldering project',
      'STEM education focus',
    ],
    verdict:
      'There is a particular thrill the moment your soldered radio crackles into a real station. With a proper speaker and a case to house it, this kit produces a result you can use, and the tuning section adds a slightly more advanced challenge than a plain LED board.',
    roundupNote:
      'Hearing a real station come out of a board you soldered is a genuinely memorable first payoff, and the 2-inch speaker and case make this one feel like a product rather than a project.',
    inTheBox: [
      'FM radio PCB and components',
      '2-inch speaker',
      'Acrylic case with fixings',
      'Iron, solder and power source not included',
    ],
    firstSteps:
      'Radio boards are sensitive to sloppy joints around the tuning section, so keep your iron time short and your joints neat there. Fit the speaker wires last and give them a little slack before closing the case. When you power it up, expect to hunt for stations — a weak signal is usually the aerial arrangement rather than a soldering fault.',
    alternatives: [
      {
        slug: 'diymore-fm-radio-soldering-kit',
        why: 'A cheaper FM build with a digital display and transparent case, if you want the same payoff for less.',
      },
      {
        slug: 'muxwell-bluetooth-speaker-soldering-kit',
        why: 'Costs more but adds Bluetooth and USB playback, so the finished unit gets used far more often.',
      },
    ],
    faqs: [
      {
        question: 'Is this a good STEM classroom project?',
        answer:
          'It works well for high-school groups: the build teaches ordinary through-hole technique, and the audible result makes it obvious to everyone in the room whether a board works.',
      },
      {
        question: 'How good is the sound?',
        answer:
          'It is a small mono speaker in a plastic case, so expect clear speech and listenable music rather than hi-fi. The appeal is that it works at all from a board you assembled.',
      },
      {
        question: 'What if it does not pick up stations?',
        answer:
          'Check the aerial connection first, then reflow the joints around the tuning components. Poor reception indoors is common; moving near a window is often enough to confirm the radio itself is fine.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41f-ZKGaUCL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B082F1WKP9',
    slug: 'yihua-926-iii-soldering-station',
    title: 'YIHUA 926 III 60W Soldering Station',
    fullTitle:
      'YIHUA 926 III 60W Digital Display Soldering Iron Station Kit w 2 Helping Hands, 6 Extra Iron Tips, Lead-Free Solder, Solder Sucker, Tweezers, °C/ºF Conversion, Auto Sleep & Calibration',
    brand: 'YIHUA',
    category: 'tool',
    award: 'Best Soldering Station',
    rank: 10,
    ourScore: 9.0,
    priceTier: '$$',
    featured: true,
    tagline: 'A temperature-controlled station bundled with everything to start.',
    excerpt:
      'A 60W digital soldering station that comes loaded: six spare tips, helping hands, solder, a solder sucker, and tweezers. The temperature control alone makes practice far easier.',
    bestFor: 'Anyone serious about learning — a real station beats a bare iron every time.',
    pros: [
      'Adjustable, stable temperature with digital display',
      'Generous bundle: 6 tips, helping hands, sucker, tweezers',
      'Auto-sleep and calibration support',
      '°C/°F switchable',
    ],
    cons: [
      'Bulkier than a portable iron',
      'Mains-powered — not for on-the-go work',
    ],
    features: [
      '60W temperature-controlled station',
      'Digital temperature display, °C/°F',
      'Includes 6 tips, 2 helping hands, solder, sucker, tweezers',
      'Auto-sleep and calibration support',
    ],
    verdict:
      'Most failed first attempts at soldering come down to a bad iron, not bad hands. A temperature-controlled station like the YIHUA 926 III removes that variable, and because it ships with tips, helping hands, and consumables, it is genuinely all you need to pair with any practice kit on this page.',
    roundupNote:
      'Our default recommendation for a first bench because of what arrives with it: helping hands, six tips, solder, a sucker and tweezers mean you can start the day it lands instead of placing a second order.',
    inTheBox: [
      '60W temperature-controlled station with digital display',
      'Six spare iron tips',
      'Two helping-hands holders',
      'Lead-free solder, desoldering pump and tweezers',
    ],
    firstSteps:
      'Calibrate expectations before you calibrate the station: set 315–340°C for leaded solder, tin the tip as soon as it reaches temperature, and leave the brass wool or sponge within reach. Fit the medium chisel tip rather than the fine conical one for general work — beginners usually blame the station when the real problem is a tip too small to move heat. Switch auto-sleep on so the tip is not idling hot between joints.',
    alternatives: [
      {
        slug: 'crtsweker-100w-digital-soldering-station-kit',
        why: 'More wattage and a similar accessory bundle for less money, if brand track record matters less to you.',
      },
      {
        slug: 'hakko-fx888dx-digital-soldering-station',
        why: 'Costs considerably more and comes with fewer extras, but it is the station people keep for a decade.',
      },
    ],
    faqs: [
      {
        question: 'Is the YIHUA 926 III good for beginners?',
        answer:
          'It is our top beginner pick. Stable regulated heat removes the most common cause of bad joints, and because the kit bundles helping hands and consumables, nothing essential is missing on day one.',
      },
      {
        question: 'What temperature should I set on the YIHUA 926 III?',
        answer:
          'Start at 315–340°C for leaded solder or 350–370°C for lead-free, and only raise it if the joint takes more than two or three seconds. Higher settings burn flux and shorten tip life rather than speeding you up.',
      },
      {
        question: 'Can you replace the tips?',
        answer:
          'Yes, and six spares come in the box. Keep a medium chisel tip for general through-hole work and a fine tip for small parts; swapping tips solves more heat problems than turning up the temperature.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/518z061SWZL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0D41ZMDPD',
    slug: 'fanttik-t1-max-cordless-soldering-iron',
    title: 'Fanttik T1 Max Cordless Soldering Iron',
    fullTitle:
      'Fanttik T1 Max Soldering Iron Kit, Cordless Soldering Iron, 7 Seconds Fast Heating (390°F–840°F), Auto Sleep, 4 Precision Tips (C210), 360° Swivel Stand',
    brand: 'Fanttik',
    category: 'tool',
    award: 'Best Portable Iron',
    rank: 11,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Cordless, heats in seconds, and goes wherever the repair is.',
    excerpt:
      'A cordless precision iron that hits temperature in about seven seconds, with four C210 tips and auto-sleep. Ideal for quick repairs and soldering away from the bench.',
    bestFor: 'Makers who need portability and fast heat-up for repairs on the go.',
    pros: [
      'Cordless freedom with ~7-second heat-up',
      'Wide 390–840°F range',
      'Four precision C210 tips included',
      'Auto-sleep preserves battery and tip life',
    ],
    cons: [
      'Battery runtime limits long sessions',
      'Precision tips suit small work more than heavy joints',
    ],
    features: [
      'Cordless, battery-powered operation',
      '~7-second fast heating, 390–840°F',
      '4 precision C210 tips, 360° swivel stand',
      'Auto-sleep function',
    ],
    verdict:
      'When the soldering has to happen somewhere other than your bench, a cordless iron earns its keep. The Fanttik T1 Max heats almost instantly and its C210 tips are great for fine work; just keep an eye on battery life for longer builds.',
    roundupNote:
      'The most refined cordless iron here. You pay for build quality and a genuinely pocketable design rather than headline specifications.',
    inTheBox: [
      'T1 Max cordless soldering iron',
      'Four C210 precision tips',
      '360° swivel stand',
      'USB charging cable and case (check the current listing)',
    ],
    firstSteps:
      'The C210 tips are made for fine work, so match the job to the tool: connectors, small pads and repairs rather than heavy cable. Let it reach temperature on the stand before the first joint, and use auto-sleep rather than switching it off between joints — it wakes quickly and the battery lasts longer than repeated full heat-ups.',
    alternatives: [
      {
        slug: 'fnirsi-hs-03-cordless-soldering-iron',
        why: 'A clearer display and more temperature levels for less money, if value beats finish for you.',
      },
      {
        slug: 'hoto-snapbloq-cordless-soldering-iron-kit',
        why: 'Another design-led cordless kit, part of a modular tool range if you like the ecosystem idea.',
      },
    ],
    faqs: [
      {
        question: 'How fast does the Fanttik T1 Max heat up?',
        answer:
          'It reaches working temperature in seconds, which is typical of current battery irons and one of the reasons cordless tools have become genuinely practical for repairs.',
      },
      {
        question: 'Are C210 tips a good choice?',
        answer:
          'They are precision tips aimed at fine electronics, so they excel on small joints and are less suited to thick wires. Four come in the box, covering most detailed work.',
      },
      {
        question: 'Is it suitable as a first iron?',
        answer:
          'It can be, if most of your soldering is small repairs away from a desk. For learning at a bench, a mains station holds heat more steadily and never interrupts you with a flat battery.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41ZVMABuiWL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B087767KNW',
    slug: 'q-ming-60w-soldering-iron-kit',
    title: 'Q-MING 60W Soldering Iron Kit',
    fullTitle:
      'Soldering Iron Kit, 60W Soldering Iron with 5pc Interchangeable Tips, 10-in-1 Adjustable Temperature Solder Welding Tools, Fast Heating, Electronic Repair, 110V',
    brand: 'Q-MING',
    category: 'tool',
    award: 'Best Budget Iron Kit',
    rank: 12,
    ourScore: 8.0,
    priceTier: '$',
    featured: false,
    tagline: 'A cheap, adjustable iron with tips and accessories to get started.',
    excerpt:
      'An inexpensive 60W adjustable-temperature iron that ships with five tips and a handful of accessories — a fine no-pressure way to find out if soldering is for you.',
    bestFor: 'First-timers on a tight budget who want a complete starter bundle.',
    pros: [
      'Very affordable entry point',
      'Adjustable temperature, fast heating',
      '5 interchangeable tips plus accessories',
      'Low risk if you are just testing the hobby',
    ],
    cons: [
      'No closed-loop temperature regulation like a station',
      'Build quality is budget-grade',
    ],
    features: [
      '60W adjustable-temperature iron',
      '5 interchangeable tips',
      '10-in-1 accessory bundle',
      '110V, fast heating',
    ],
    verdict:
      'Not everyone wants to spend station money before they know they enjoy soldering. This kit gets you a working, adjustable iron and the basic accessories for very little. Outgrow it and step up to a proper station — but as a toe in the water, it does the job.',
    roundupNote:
      'A no-pressure entry point: an adjustable iron with five tips and a handful of accessories, for people who are not yet sure the hobby will stick.',
    inTheBox: [
      '60W adjustable-temperature iron, 110V',
      'Five interchangeable tips',
      '10-in-1 accessory bundle',
      'Solder and practice board not included',
    ],
    firstSteps:
      'Adjustable is not the same as regulated, so give the iron a minute to settle after changing the dial and judge by how the solder flows. Tin the tip as soon as it is hot and re-tin before putting it down. Keep sessions short at first — without closed-loop control the tip runs hotter at idle than you might expect.',
    alternatives: [
      {
        slug: 'meakest-60w-soldering-iron-premium-kit',
        why: 'Similar price with solder, flux paste and a pump included, so there is less left to buy.',
      },
      {
        slug: 'yihua-926-iii-soldering-station',
        why: 'A station with a digital display and a proper stand for a little more, so temperature is something you set rather than estimate.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between adjustable and temperature-controlled?',
        answer:
          'An adjustable iron changes the power going into the element; a temperature-controlled iron measures the tip and holds a set figure. The second is far more consistent, which is why stations produce more reliable joints.',
      },
      {
        question: 'Is this enough for a practice kit?',
        answer:
          'Yes, for through-hole practice boards and simple project kits. Fine surface-mount work is where the lack of proper regulation starts to show.',
      },
      {
        question: 'What should I buy alongside it?',
        answer:
          'Thin rosin-core solder, a brass-wool tip cleaner and something to solder. A practice board costs very little and saves you learning on a project you care about.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41rapiHruXL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },

  // ---- Practice & SMD boards (expansion) ----
  {
    asin: 'B0BKFLFCWT',
    slug: 'tingbowie-soldering-practice-kit',
    title: 'Tingbowie DIY Soldering Practice Kit',
    fullTitle: 'Soldering Practice Kit – DIY Electronic Soldering Project Training Board for Beginners',
    brand: 'Tingbowie',
    category: 'practice',
    award: 'Best Bare-Bones Trainer',
    rank: 13,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: 'A no-frills training board for drilling clean through-hole joints.',
    excerpt:
      'A bare practice board with a mix of through-hole components, made for one thing: repetition. There is no working gadget at the end, just a cheap, forgiving surface to build muscle memory on.',
    bestFor: 'Self-learners who want cheap, high-volume through-hole practice.',
    pros: [
      'Inexpensive enough to buy several',
      'Good mix of component types and footprints',
      'Forgiving for a complete first-timer',
      'No fragile gadget to ruin if a joint goes wrong',
    ],
    cons: [
      'No working device at the end',
      'Instructions are minimal',
    ],
    features: [
      'Through-hole component practice board',
      'Assorted resistors, LEDs and headers',
      'Beginner-friendly footprints',
      'Low-cost, repeatable practice',
    ],
    verdict:
      'If a gadget kit feels like too much pressure for a first attempt, this is the gentler route. It is just a board and parts, but that is the point — you can solder, desolder and resolder the same joints until they look right, without worrying about breaking a finished product.',
    roundupNote:
      'Included for people who find gadget kits intimidating. There is nothing to break and nothing to finish, which makes it the lowest-pressure way to make your first hundred joints.',
    inTheBox: [
      'Through-hole practice PCB',
      'Assorted resistors, LEDs and header pins',
      'Basic assembly sheet',
      'No iron or solder included',
    ],
    firstSteps:
      'Use this board as a laboratory rather than a project. Solder ten joints, then cut them off and do them again; deliberately make one joint too cold and one too hot so you can recognise both on sight later. Practise fitting header pins straight, because crooked headers are the most common cosmetic mistake on real boards.',
    alternatives: [
      {
        slug: 'elenco-practical-soldering-project-kit',
        why: 'Similar price, but you finish with a working device and a much better manual.',
      },
      {
        slug: 'mioyoow-car-driving-simulator-soldering-kit',
        why: 'Adds a simple playable result for a small extra outlay, which helps if motivation is the problem.',
      },
    ],
    faqs: [
      {
        question: 'Does this kit build anything?',
        answer:
          'No — it is a bare trainer. That is the point: there is no finished gadget to ruin, so you can concentrate entirely on what a good joint looks and feels like.',
      },
      {
        question: 'How many joints can you practise on one board?',
        answer:
          'Enough for a full first session, and you can extend it by desoldering and refitting the same components. Each cycle of solder, remove and resolder teaches you as much as the original joint.',
      },
      {
        question: 'Is this enough to learn soldering on its own?',
        answer:
          'It will teach you the mechanics. Pair it with a guide that explains joint quality and temperature, and you will get far more from the board than by working through it blind.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51ynuTvs3bL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0DYV3J43B',
    slug: 'mioyoow-car-driving-simulator-soldering-kit',
    title: 'MiOYOOW Car Driving Simulator Soldering Kit',
    fullTitle:
      'MIOYOOW DIY Car Driving Simulation Soldering Practice Kit, Electronics Project Car Driver Simulator Solder Project Kit for High School & College Students Learning',
    brand: 'MiOYOOW',
    category: 'practice',
    award: null,
    rank: 14,
    ourScore: 8.2,
    priceTier: '$',
    featured: false,
    tagline: 'Practice soldering, finish with a playable driving mini-game.',
    excerpt:
      'A practice board that doubles as a tiny driving simulator once assembled. It bridges the gap between a bare trainer and a full gadget kit — enough payoff to stay motivated, simple enough for a first build.',
    bestFor: 'High-school and college students who want practice with a small reward.',
    pros: [
      'A playable result keeps learners engaged',
      'Mostly forgiving through-hole joints',
      'Inexpensive and classroom-friendly',
      'Good step up from a bare practice board',
    ],
    cons: [
      'The game itself is very simple',
      'You still supply your own iron and solder',
    ],
    features: [
      'Through-hole soldering practice board',
      'Finishes as a small driving mini-game',
      'Designed for student learning',
      'Clear assembly layout',
    ],
    verdict:
      'A nice middle ground: more rewarding than a blank trainer, less daunting than a full console kit. The driving game is basic, but having something that actually does something at the end is exactly what keeps a nervous beginner soldering to the last joint.',
    roundupNote:
      'A middle ground between a blank trainer and a full gadget kit: enough joints to be real practice, and a small playable game at the end that gives students a reason to finish.',
    inTheBox: [
      'Driving simulator PCB',
      'Through-hole components for the build',
      'Assembly diagram',
      'Iron, solder and batteries not included',
    ],
    firstSteps:
      'Sort the components against the parts list before starting — student kits often arrive with parts loose in one bag. Fit and solder the passive components first, keep the LEDs and any polarised parts until you have double-checked their orientation on the silkscreen, and test the game before trimming every lead flush, in case a joint needs reworking.',
    alternatives: [
      {
        slug: 'vogurtime-diy-piano-soldering-kit',
        why: 'Similar difficulty and price, but the payoff is a playable mini piano rather than a driving game.',
      },
      {
        slug: 'tingbowie-soldering-practice-kit',
        why: 'Cheaper and lower pressure if you would rather drill joints than build a working game.',
      },
    ],
    faqs: [
      {
        question: 'Who is this kit aimed at?',
        answer:
          'High-school and college students, and anyone who wants soldering practice with a small reward at the end. The joint count is modest and the layout is clear enough to follow without deep electronics knowledge.',
      },
      {
        question: 'How complicated is the game?',
        answer:
          'Very simple — it is a novelty rather than a console. Its value is motivational: a board that does something when powered is far more likely to get finished than a bare trainer.',
      },
      {
        question: 'What else do you need to complete it?',
        answer:
          'A temperature-controlled iron, thin rosin-core solder and side cutters for trimming leads. A helping-hands holder is worth having, because the board moves while you work if nothing is holding it.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51cl55wBt7L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0G12SNQJZ',
    slug: 'banria-color-recognition-soldering-kit',
    title: 'BANRIA Color Recognition Soldering Kit',
    fullTitle:
      "BANRIA DIY Color Recognition Soldering Kit with TCS34725 Sensor, STEM Electronics Project to Learn RGB & HSV, 1.69'' TFT Display, 4 Modes Color Learning Kit",
    brand: 'BANRIA',
    category: 'practice',
    award: 'Best for Sensors & SMD Step-Up',
    rank: 15,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'A real colour sensor and TFT screen — practice that teaches electronics.',
    excerpt:
      'This kit pairs soldering practice with a genuine TCS34725 colour sensor and a 1.69" TFT display. You learn finer joints and walk away understanding RGB/HSV colour — a proper step up from blinking-LED kits.',
    bestFor: 'Improvers ready for finer joints and a kit that teaches real electronics.',
    pros: [
      'Genuine colour sensor + TFT display, not just LEDs',
      'Teaches RGB/HSV concepts alongside soldering',
      'Denser board builds finer technique',
      'Satisfying, genuinely useful end result',
    ],
    cons: [
      'Tighter joints suit a second or third build, not a first',
      'Pricier than a plain practice board',
    ],
    features: [
      'TCS34725 colour-recognition sensor',
      '1.69-inch TFT display',
      'Four colour-learning modes',
      'Denser layout for intermediate practice',
    ],
    verdict:
      'Once clean through-hole joints feel easy, this is a brilliant next challenge. The denser board and real sensor push your technique while teaching genuine electronics — the kind of project that turns a beginner into someone who actually understands what they are building.',
    roundupNote:
      'The pick for improvers. The denser board and real TCS34725 sensor force tidier joints than a blinking-LED kit, and you come away understanding how colour is actually measured.',
    inTheBox: [
      'Colour recognition PCB with TCS34725 sensor',
      '1.69-inch TFT display module',
      'Supporting components for the four learning modes',
      'Iron, solder and tools not included',
    ],
    firstSteps:
      'Check the display and sensor orientation twice before soldering — both are awkward to remove once fitted. Solder the low-profile passives first, then the headers, and only then the modules, so the board sits flat while you work. Keep the iron time short around the sensor and give it a moment to cool between adjacent pins.',
    alternatives: [
      {
        slug: 'amomii-testudo-soldering-practice-kit',
        why: 'More guidance and three separate builds, which suits someone who is still learning rather than improving.',
      },
      {
        slug: 'gikfun-smd-smt-welding-practice-board-ek7028',
        why: 'A cheaper way to practise fine joints if you want technique drill rather than a finished instrument.',
      },
    ],
    faqs: [
      {
        question: 'Is this a good first soldering kit?',
        answer:
          'It is better as a second or third. The joints are tighter than on a beginner board and the modules are worth protecting, so it rewards someone who can already make a clean joint without thinking about it.',
      },
      {
        question: 'What does the finished kit actually do?',
        answer:
          'It reads colour with the TCS34725 sensor and shows the result on the TFT display across four modes, which is a practical way to see how RGB and HSV values relate to what your eye sees.',
      },
      {
        question: 'Does it need programming?',
        answer:
          'No — the modes are built in, so it works once assembled. The electronics are interesting enough that people often go on to experiment with the sensor in their own projects afterwards.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/518M1mf-BvL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },

  // ---- Project kits (expansion) ----
  {
    asin: 'B0G7ZGL6QV',
    slug: 'muxwell-bluetooth-speaker-soldering-kit',
    title: 'MUXWELL DIY Bluetooth Speaker Soldering Kit',
    fullTitle:
      'DIY Stereo Speaker Soldering Practice kit- BT, USB Player & FM Receiver- Complete Soldering Project kit with Components, PCB & Enclosure, Perfect for Electronics Enthusiasts & Beginners',
    brand: 'MUXWELL',
    category: 'project',
    award: 'Best Audio Build',
    rank: 16,
    ourScore: 8.9,
    priceTier: '$$',
    featured: true,
    tagline: 'Solder a real Bluetooth, USB and FM speaker you will actually use.',
    excerpt:
      'A complete kit — PCB, components and enclosure — that finishes as a working stereo speaker with Bluetooth, a USB player and an FM radio. The payoff is a gadget you keep on your desk, not in a drawer.',
    bestFor: 'Music lovers who want a build that earns a permanent spot on the desk.',
    pros: [
      'Finishes as a genuinely useful Bluetooth speaker',
      'Includes the enclosure, not just a bare board',
      'Bluetooth, USB and FM in one build',
      'Strong motivation to finish every joint',
    ],
    cons: [
      'More joints than a beginner blinky kit',
      'You supply the iron and solder',
    ],
    features: [
      'Bluetooth + USB + FM receiver board',
      'Complete with PCB, parts and enclosure',
      'Stereo speaker output',
      'Through-hole soldering throughout',
    ],
    verdict:
      'One of the most rewarding kits on the list because the result is something you genuinely use. Bluetooth, USB and FM in a case you soldered yourself is a real confidence builder — and a far better motivator than a board that just lights up.',
    roundupNote:
      'The build with the most useful end product on this page. Bluetooth, USB playback and FM in an enclosure you assembled yourself is a gadget people actually keep using after the soldering is done.',
    inTheBox: [
      'Bluetooth, USB and FM receiver PCB',
      'Speaker and audio components',
      'Enclosure parts and fixings',
      'Iron, solder and power source not included',
    ],
    firstSteps:
      'This has more joints than a beginner blinky kit, so work in stages and test between them. Complete the power section first and confirm the board powers up before adding the audio stages; that way a fault is isolated to the handful of joints you just made. Keep the speaker leads tidy inside the enclosure so they do not rattle against the driver.',
    alternatives: [
      {
        slug: 'lepanda-fm-radio-soldering-kit',
        why: 'Cheaper and simpler if you only want radio and a speaker rather than Bluetooth and USB playback.',
      },
      {
        slug: 'pemenol-retro-game-console-soldering-kit',
        why: 'A similar step up in build length, but the payoff is a playable console instead of audio.',
      },
    ],
    faqs: [
      {
        question: 'Is the MUXWELL kit suitable for beginners?',
        answer:
          'It is best as a second or third build. The joints themselves are ordinary through-hole work, but there are enough of them that a first-timer can lose track. Someone comfortable with a practice board will be fine.',
      },
      {
        question: 'Does it come with the enclosure?',
        answer:
          'Yes — the kit includes the case as well as the PCB and components, which is why the finished speaker looks like a product rather than a bare board.',
      },
      {
        question: 'What powers the finished speaker?',
        answer:
          'Check the current listing for the exact power and battery arrangement, as sellers revise these kits. Plan for a USB supply on the bench while you test it before final assembly.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41x4ORinbIL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0GSDVL8PK',
    slug: 'diymore-fm-radio-soldering-kit',
    title: 'Diymore DIY FM Radio Soldering Kit',
    fullTitle:
      'Diymore DIY FM Radio Kit, Soldering Practice Electronics Project, Transparent Case, with PCB, Speaker, Digital Display, for Beginners & STEM Learning',
    brand: 'diymore',
    category: 'project',
    award: null,
    rank: 17,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Build a working FM radio with a clear case and digital display.',
    excerpt:
      'A classic learn-to-solder project that ends in a working FM radio, complete with a speaker, digital display and a transparent case that shows off your joints. Approachable, useful and satisfying.',
    bestFor: 'Beginners who want a classic, useful first project with a clear payoff.',
    pros: [
      'Finishes as a working FM radio',
      'Transparent case shows your soldering',
      'Digital tuning display included',
      'Forgiving, well-documented build',
    ],
    cons: [
      'FM-only, no Bluetooth or DAB',
      'Speaker is small',
    ],
    features: [
      'FM radio receiver board',
      'Speaker and digital display included',
      'Transparent display case',
      'Beginner-friendly through-hole layout',
    ],
    verdict:
      'A radio is the quintessential first soldering project for good reason: enough components to teach you something, a clear payoff when it powers on, and a transparent case that lets you admire (or critique) every joint. A reliable, low-stress choice.',
    roundupNote:
      'A classic first project done cheaply: a working FM radio with a digital display, in a clear case that puts your own joints on show.',
    inTheBox: [
      'FM radio receiver PCB and components',
      'Speaker and digital tuning display',
      'Transparent case',
      'Iron, solder and power source not included',
    ],
    firstSteps:
      'Because the case is transparent, joint appearance matters more than usual — keep solder volumes small and trim leads flush. Solder the display module last so the board stays flat while you work on everything else, and test tuning before you screw the case together.',
    alternatives: [
      {
        slug: 'lepanda-fm-radio-soldering-kit',
        why: 'A larger 2-inch speaker and acrylic case, if you want better sound from the finished radio.',
      },
      {
        slug: 'mioyoow-diy-digital-clock-soldering-kit',
        why: 'A similar price and difficulty, with a desk clock instead of a radio as the result.',
      },
    ],
    faqs: [
      {
        question: 'Is this kit beginner-friendly?',
        answer:
          'Yes. The layout is forgiving through-hole work and the component count is modest, which makes it one of the easier ways to finish with a device that does something.',
      },
      {
        question: 'Does it receive DAB or only FM?',
        answer:
          'FM only. If you want digital radio or Bluetooth, a Bluetooth speaker kit is the better build.',
      },
      {
        question: 'Why does the transparent case matter?',
        answer:
          'Beyond looking good, it keeps your work visible — which is quietly motivating, because tidy joints stay on display instead of disappearing inside a plastic box.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51L-xvzc6rL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B08H872XCR',
    slug: 'vogurtime-diy-piano-soldering-kit',
    title: 'VOGURTIME DIY Piano Soldering Kit',
    fullTitle:
      'VOGURTIME DIY Piano Soldering Project Kit Electronics Solder Practice Kit, Great STEM Project and Gift, Multi-Function',
    brand: 'VOGURTIME',
    category: 'project',
    award: null,
    rank: 18,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: 'Solder a playable mini electronic piano.',
    excerpt:
      'A multi-function kit that finishes as a small playable piano. It is a fun, musical payoff that keeps beginners — and kids with supervision — engaged through a full board of through-hole joints.',
    bestFor: 'Musical beginners and gift-givers who want a playable result.',
    pros: [
      'Finishes as a playable mini piano',
      'Fun, multi-function end result',
      'Approachable through-hole build',
      'Inexpensive and giftable',
    ],
    cons: [
      'Sound quality is basic',
      'You supply the iron and solder',
    ],
    features: [
      'Playable electronic piano board',
      'Multi-function tones and modes',
      'Through-hole soldering practice',
      'Compact, giftable size',
    ],
    verdict:
      'A musical payoff is a great motivator, and this little piano delivers one cheaply. The sound is no concert grand, but pressing a key you wired yourself and hearing a note come out is exactly the kind of small win that turns a one-off attempt into a hobby.',
    roundupNote:
      'Cheap, quick and musical. Pressing a key you wired yourself and hearing a note is the kind of small win that turns a one-off attempt into a hobby.',
    inTheBox: [
      'Electronic piano PCB and components',
      'Key contacts and sounder',
      'Basic assembly instructions',
      'Iron, solder and batteries not included',
    ],
    firstSteps:
      'Solder the resistors and small components first, then the key contacts, keeping each one flat against the board — a key that sits proud feels unresponsive later. Test the tones before final assembly. If one key is silent, the fault is nearly always that key contact rather than the sound circuit.',
    alternatives: [
      {
        slug: 'mioyoow-car-driving-simulator-soldering-kit',
        why: 'Similar price and difficulty if you would rather finish with a small game than an instrument.',
      },
      {
        slug: 'tkxec-7-game-handheld-soldering-kit',
        why: 'A seven-game handheld for someone who would rather end up with a console than an instrument.',
      },
    ],
    faqs: [
      {
        question: 'Is the piano kit good for children?',
        answer:
          'With an adult on the iron, yes — the build is short and the musical result holds a child\'s attention. For a first solder with very few joints, a Jitterbug-style kit is simpler still.',
      },
      {
        question: 'How good does it sound?',
        answer:
          'Basic — simple tones from a small sounder rather than musical quality. The point is the connection between a joint you made and a note you hear.',
      },
      {
        question: 'What do you need besides the kit?',
        answer:
          'A temperature-controlled iron, thin rosin-core solder, side cutters and batteries. A helping-hands holder makes the key contacts easier to fit squarely.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51A-vtBDITL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0F42QYKP8',
    slug: 'tkxec-7-game-handheld-soldering-kit',
    title: 'TKXEC 7-Game Handheld Soldering Kit',
    fullTitle:
      'TKXEC DIY Soldering Project Game Kit Electronic Practice Solder Soldering Kit',
    brand: 'TKXEC',
    category: 'project',
    award: null,
    rank: 19,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Build a palm-sized console with seven retro games.',
    excerpt:
      'A handheld game console you solder yourself: an LED dot-matrix screen, a score display and seven built-in retro games. It runs from USB or four AAA batteries, so it works on a desk or in a pocket once the last joint is done.',
    bestFor: 'Teens and adults who want a playable handheld as the reward.',
    pros: [
      'Seven playable retro games once built',
      'Runs from 5V USB or four AAA batteries',
      'USB cable and battery case in the box',
      'Illustrated English manual plus a build video',
    ],
    cons: [
      'No adjustable difficulty levels',
      'AAA batteries are not included',
    ],
    features: [
      'LED dot-matrix game screen',
      'Seven built-in retro games',
      'USB or 4 × AAA power',
      'Clear acrylic case',
    ],
    verdict:
      'A straightforward game-console build: the listing covers the essentials (seven games, two ways to power it, a manual and a video), and the finished handheld is something a teen will keep using. Pick the PEMENOL console instead if you want selectable difficulty; pick this one if you want USB power and a simpler box.',
    roundupNote:
      'A seven-game handheld that runs from USB or AAA batteries, with a manual and a build video to follow. A good second option for a gamer once the build itself is the fun part.',
    inTheBox: [
      'Game console PCB and components',
      'Clear acrylic case',
      '5V USB power cable and AAA battery case',
      'English manual with pictures (the listing also mentions a build video)',
      'Iron, solder, tools and batteries not included',
    ],
    firstSteps:
      'Solder the lowest parts first and work up to the tallest, so the board sits flat while you work. Check the orientation of the chip socket, the displays and the transistor against the board markings before soldering more than two pins of each. Power it from USB for the first test; if a row or column of the screen stays dark, look for one unsoldered or bridged pin on the display.',
    alternatives: [
      {
        slug: 'pemenol-retro-game-console-soldering-kit',
        why: 'Three selectable difficulty levels, better suited to someone soldering for the first time.',
      },
      {
        slug: 'gikfun-led-chaser-soldering-kit',
        why: 'Cheaper LED repetition if you want the practice without the game at the end.',
      },
    ],
    faqs: [
      {
        question: 'How is the TKXEC game kit powered?',
        answer:
          'According to the listing, from a 5V USB supply (a power bank works) or four AAA batteries. A USB cable and a battery case are in the box; the batteries are not.',
      },
      {
        question: 'Does it come with instructions?',
        answer:
          'Yes. The listing describes an English manual with pictures and a soldering video that walks through the build.',
      },
      {
        question: 'Is it suitable for kids?',
        answer:
          'The listing pitches it at teens and adults. The joints are ordinary through-hole work, so a younger maker can manage it with an adult handling the iron safety and checking part orientation.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51IiePQwqmL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0BJDVDSTJ',
    slug: 'mioyoow-led-desk-lamp-soldering-kit',
    title: 'MiOYOOW DIY LED Desk Lamp Soldering Kit',
    fullTitle:
      'MIOYOOW Soldering Practice Kit – Build Your Own LED Desk Lamp, DIY Rechargeable Gooseneck Light with Adjustable Brightness, STEM Electronics Soldering Project for Students',
    brand: 'MiOYOOW',
    category: 'project',
    award: null,
    rank: 20,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Solder a rechargeable gooseneck desk lamp you will keep using.',
    excerpt:
      'A practice kit that finishes as a genuinely useful rechargeable LED desk lamp with adjustable brightness. The everyday usefulness of the result makes it one of the easier kits to actually finish.',
    bestFor: 'Students who want a practical gadget on the desk afterward.',
    pros: [
      'Finishes as a usable rechargeable desk lamp',
      'Adjustable brightness',
      'Practical, everyday payoff',
      'Approachable through-hole build',
    ],
    cons: [
      'Fewer joints than a gadget console',
      'Gooseneck is lightweight',
    ],
    features: [
      'Rechargeable LED gooseneck lamp',
      'Adjustable brightness control',
      'USB charging',
      'Student-friendly soldering project',
    ],
    verdict:
      'Usefulness is underrated as a motivator. A lamp you built yourself and keep on the desk is a daily reminder that you can solder — and that quiet confidence is worth more than another blinking board destined for a drawer.',
    roundupNote:
      'Chosen because usefulness is underrated as a motivator. A rechargeable lamp you built yourself sits on the desk as a daily reminder that you can solder.',
    inTheBox: [
      'LED gooseneck lamp PCB and components',
      'Gooseneck and base parts',
      'USB charging circuitry',
      'Iron and solder not included',
    ],
    firstSteps:
      'Fit the electronics before any mechanical assembly, and test the lamp on USB power while the board is still accessible. Keep solder away from the gooseneck fixing points so the mechanical parts still seat properly, and check the brightness control works through its full range before final assembly.',
    alternatives: [
      {
        slug: 'mioyoow-diy-digital-clock-soldering-kit',
        why: 'Another genuinely useful desk gadget, with a slightly longer build and an alarm function.',
      },
      {
        slug: 'vogurtime-diy-piano-soldering-kit',
        why: 'Cheaper and quicker, if you want a fun result rather than a practical one.',
      },
    ],
    faqs: [
      {
        question: 'How many joints does this kit involve?',
        answer:
          'Fewer than a console or arcade build, which makes it a good short project — an evening rather than a weekend — while still teaching proper through-hole technique.',
      },
      {
        question: 'Is the finished lamp actually usable?',
        answer:
          'Yes, that is the appeal: a rechargeable gooseneck lamp with adjustable brightness. The gooseneck is lightweight, so treat it as a desk lamp rather than a workshop light.',
      },
      {
        question: 'Is it a good kit for a student?',
        answer:
          'It suits students well — low cost, a manageable build, and a result that earns space in a dorm room or on a study desk.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41FdoL5sO4L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0D49N6JCZ',
    slug: 'pemenol-rotating-globe-soldering-kit',
    title: 'PEMENOL Rotating Planet Globe Soldering Kit',
    fullTitle:
      'PEMENOL DIY Soldering Kit, Rotating Planet Globe with LED Light & Music, Adjustable Brightness & Speed, Electronics Project for Teens & Adults Gift Homeschool',
    brand: 'PEMENOL',
    category: 'project',
    award: null,
    rank: 21,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'A rotating LED-lit globe with music — a showpiece build.',
    excerpt:
      'This kit finishes as a rotating planet globe with LED lighting and music, with adjustable brightness and speed. It is more of a decorative showpiece than a tool, and that display-worthy result is exactly the appeal.',
    bestFor: 'Teens and adults who want a display-worthy gift build.',
    pros: [
      'Eye-catching rotating, lit display',
      'Music and adjustable speed/brightness',
      'Great gift presentation',
      'Motivating, finish-it-to-see-it payoff',
    ],
    cons: [
      'Decorative rather than practical',
      'Moving parts need careful assembly',
    ],
    features: [
      'Rotating globe with LED lighting',
      'Built-in music',
      'Adjustable brightness and speed',
      'Through-hole soldering project',
    ],
    verdict:
      'Some kits earn their place by being beautiful rather than useful. The rotating, glowing globe is a genuine showpiece — the kind of finished build people pick up and ask about, which makes it a memorable gift and a strong motivator to get every joint right.',
    roundupNote:
      'The showpiece build. Moving parts and lighting make it the kit people pick up and ask about, which is exactly what you want from a gift.',
    inTheBox: [
      'Rotating globe kit with LED lighting',
      'Motor and music circuitry',
      'Brightness and speed controls',
      'Iron, solder and power source not included',
    ],
    firstSteps:
      'Mechanical kits punish rushed assembly, so dry-fit the moving parts before soldering anything permanent. Solder the electronics first and test the motor and lights on the bench; a globe that wobbles usually needs the mechanical fit corrected rather than the circuit reworked. Keep the wiring to the motor tidy so nothing catches as it turns.',
    alternatives: [
      {
        slug: 'mioyoow-line-following-robot-soldering-kit',
        why: 'Also has moving parts, but teaches sensors and motor control rather than being purely decorative.',
      },
      {
        slug: 'tkxec-7-game-handheld-soldering-kit',
        why: 'A playable result, if you want the recipient to keep using it rather than display it.',
      },
    ],
    faqs: [
      {
        question: 'Is this kit decorative or educational?',
        answer:
          'Mostly decorative. You learn the same through-hole technique as any kit, but the payoff is a display piece rather than a tool or a game — which makes it a strong gift build.',
      },
      {
        question: 'Can you adjust the lighting and speed?',
        answer:
          'Yes, brightness and rotation speed are both adjustable, and the kit includes built-in music. Test all three before final assembly while the board is still easy to reach.',
      },
      {
        question: 'What age is it suitable for?',
        answer:
          'Teenagers and adults. The moving parts need careful assembly, so younger children will want help with the mechanical stage as well as the iron.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51XwGGdAgzL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B078BYT8K2',
    slug: 'learn-to-solder-jitterbug-kit',
    title: 'Learn to Solder Jitterbug Kit',
    fullTitle:
      'Learn to Solder Kits Jitterbug Soldering Kit | DIY Electronics Projects for Beginners | STEM Practice Science Project | Electronic Vibration Motor Circuit Boards with Battery',
    brand: 'Learn to Solder Kits',
    category: 'project',
    award: 'Best for Kids',
    rank: 22,
    ourScore: 8.7,
    priceTier: '$',
    featured: true,
    tagline: 'A tiny vibrating bug — the classic first solder for kids.',
    excerpt:
      'The Jitterbug is a workshop staple: a handful of joints, a vibration motor and a battery, and it skitters across the table. With very few components, it is the safest, most rewarding first solder for a child (with supervision).',
    bestFor: 'Kids and classroom workshops doing their very first solder.',
    pros: [
      'Very few joints — finishable in one sitting',
      'Moving, playable result delights kids',
      'Includes the battery to run it',
      'Workshop-proven first project',
    ],
    cons: [
      'Outgrown quickly by older makers',
      'Adult supervision required for the iron',
    ],
    features: [
      'Vibration-motor circuit board',
      'Battery included',
      'Minimal joint count',
      'Classic STEM first-solder project',
    ],
    verdict:
      'If you are teaching a child to solder, start here. The Jitterbug has been the go-to first kit at maker workshops for years because it works: a few big, forgiving joints, then it buzzes to life and runs across the table. Nothing builds a kid’s confidence faster. Adult supervision with the hot iron is a must.',
    roundupNote:
      'The workshop staple for a first-ever solder. A handful of large joints, a battery in the box, and a bug that buzzes across the table within one sitting.',
    inTheBox: [
      'Jitterbug PCB with vibration motor',
      'Battery included',
      'Legs and small hardware',
      'Iron and solder not included',
    ],
    firstSteps:
      'This is the kit to hand a child, so set the bench up first: iron in a stand, board held in a clamp or helping hands, and an adult on the hot end. Solder the battery contacts and motor leads with a big enough tip that each joint takes two seconds rather than ten. Test on a smooth table — carpet stops the bug moving and looks like a fault.',
    alternatives: [
      {
        slug: 'mioyoow-line-following-robot-soldering-kit',
        why: 'The natural next step once a child has one successful build behind them, with sensors and a robot that follows a line.',
      },
      {
        slug: 'vogurtime-diy-piano-soldering-kit',
        why: 'Also short and cheap, with a musical result instead of a moving one.',
      },
    ],
    faqs: [
      {
        question: 'What age can a child build the Jitterbug?',
        answer:
          'With close adult supervision of the iron, many children manage it from around eight. The joint count is tiny and the pads are large, which is exactly why workshops have used it for years.',
      },
      {
        question: 'Does it include a battery?',
        answer:
          'Yes — the battery is in the box, so the bug can run the moment the last joint cools. That immediacy is a large part of why it works so well as a first project.',
      },
      {
        question: 'Will an older child find it too simple?',
        answer:
          'Probably. It is deliberately minimal. For a ten-year-old and up, a line-following robot or a console kit gives far more to do.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/411UnO-oQ3L.jpg',
    imageWidth: 400,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0732Z1FZC',
    slug: 'mioyoow-line-following-robot-soldering-kit',
    title: 'MiOYOOW Line-Following Robot Car Kit',
    fullTitle:
      'MiOYOOW Line Following Robot Car Kit, Beginners Smart Car Soldering Practice Kit STEM Educational Electronics Soldering Projects for School and Home Learning',
    brand: 'MiOYOOW',
    category: 'project',
    award: 'Best STEM Robot',
    rank: 23,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'Solder a robot car that follows a line on its own.',
    excerpt:
      'A smart-car kit that, once soldered, follows a drawn line by itself. It teaches sensors and motor control alongside soldering, making it a standout STEM project for curious kids and classrooms.',
    bestFor: 'STEM learners and classrooms who want a robotics payoff.',
    pros: [
      'Builds a working line-following robot',
      'Teaches sensors and motor control',
      'High engagement for STEM kids',
      'Great classroom or homeschool project',
    ],
    cons: [
      'More involved than a blinky kit',
      'Adult help useful for younger children',
    ],
    features: [
      'Line-following sensor car',
      'DC motor drive',
      'STEM-focused build',
      'Through-hole soldering practice',
    ],
    verdict:
      'A robot that follows a line is pure magic to a curious kid — and the fact that they soldered it themselves makes it stick. It is a step more involved than a buzzing bug, so it suits slightly older children, but the payoff in engagement and learning is hard to beat.',
    roundupNote:
      'Picked for lasting play value. A robot that follows a drawn line invites new tracks long after the soldering is finished, which keeps a curious child coming back to it.',
    inTheBox: [
      'Line-following robot car PCB and chassis parts',
      'Line sensors and DC motors',
      'Wheels and hardware',
      'Iron, solder and batteries not included',
    ],
    firstSteps:
      'Solder the sensor components carefully and at the specified height — sensors that sit too far from the floor read the line poorly, which looks like a circuit fault but is a mechanical one. Test the motors before fitting the wheels, and if the car veers off the line, check sensor spacing and the line width before suspecting your joints. Draw the first track with a thick black marker on white paper.',
    alternatives: [
      {
        slug: 'learn-to-solder-jitterbug-kit',
        why: 'Far fewer joints, so it is the better choice for a younger child or a genuine first solder.',
      },
      {
        slug: 'pemenol-retro-game-console-soldering-kit',
        why: 'A playable console instead of a robot, for a teenager more interested in games than mechanics.',
      },
    ],
    faqs: [
      {
        question: 'How does a line-following robot work?',
        answer:
          'Infrared sensors underneath look for the contrast between a dark line and a light surface, and the circuit steers the motors to keep the line centred. Building one is a tidy introduction to sensors and motor control.',
      },
      {
        question: 'What age is this kit for?',
        answer:
          'Around ten and up with supervision, or younger alongside an adult. It is a step up from a buzzing-bug kit in both joint count and assembly.',
      },
      {
        question: 'Why does the car not follow the line?',
        answer:
          'Usually the surface or the line itself: a thin, faint or glossy line confuses the sensors. Use a wide matte black line on white paper, then check sensor height and motor wiring before reworking joints.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41se1JnhstL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },

  // ---- Irons & stations (expansion) ----
  {
    asin: 'B0GXFTTGWZ',
    slug: 'fnirsi-hs-03-cordless-soldering-iron',
    title: 'FNIRSI HS-03 Cordless Soldering Iron',
    fullTitle:
      'FNIRSI HS-03 Cordless Soldering Iron Kit, 2600mAh Battery Portable Soldering Iron, 212-842°F, 3s Fast Heating, 5-Level Temp, 0.96" IPS Display Soldering Iron for Electronics Repair, DIY, PCB',
    brand: 'FNIRSI',
    category: 'tool',
    award: 'Best Cordless',
    rank: 24,
    ourScore: 9.0,
    priceTier: '$$',
    featured: true,
    tagline: 'Battery-powered, 3-second heat-up, and a screen that shows the temp.',
    excerpt:
      'A 2600mAh cordless iron that hits soldering temperature in about three seconds and shows it on a colour IPS screen. For repairs away from the bench — or just a tidy desk with no cable — it is hard to beat.',
    bestFor: 'Makers who want portability and fast, cable-free repairs.',
    pros: [
      'Truly cordless with a usable battery life',
      '3-second heat-up to working temperature',
      'Clear IPS display with five temp levels',
      'Great for field repairs and tidy desks',
    ],
    cons: [
      'Battery limits long bench sessions',
      'Rated at 10W, so big pads and thick wire are beyond it',
    ],
    features: [
      '10W, with a removable 2600mAh battery',
      '212–842°F, five temperature levels',
      '0.96" IPS display',
      '3-second fast heating',
    ],
    verdict:
      'Cordless irons used to be a compromise; this one mostly is not. The fast heat-up and clear temperature readout make it a genuinely capable tool for repairs and small projects, and the freedom from a cable is more liberating than it sounds. For heavy bench work a mains station still wins, but as a grab-and-go iron it is excellent.',
    roundupNote:
      'The cordless iron we recommend first. A 2600mAh battery, three-second heat-up and a colour display mean it behaves like a proper iron rather than a compromise you tolerate for portability.',
    inTheBox: [
      'HS-03 cordless soldering iron with 2600mAh battery',
      'Three tips: K, I and IS',
      'USB charging cable',
      'Storage case and accessories (check the current listing)',
    ],
    firstSteps:
      'Charge it fully before the first session, then set a level rather than defaulting to the maximum — battery irons drain far faster at high temperatures. Use it for what it is good at: connectors, small joints and repairs away from the bench. If it struggles on a thick wire, that is its 10W rating and not a fault; use a stronger corded iron for that joint.',
    alternatives: [
      {
        slug: 'fanttik-t1-max-cordless-soldering-iron',
        why: 'A more premium, pocketable build with C210 precision tips, if finish matters more than the display.',
      },
      {
        slug: 'pinecil-smart-mini-portable-soldering-iron',
        why: 'Cheaper and smaller, and runs from any capable USB-C power bank instead of an internal battery.',
      },
    ],
    faqs: [
      {
        question: 'How long does the FNIRSI HS-03 battery last?',
        answer:
          'Enough for a repair session or a short build rather than a full evening at the bench, and it drains faster at higher temperature settings. Use a moderate level and let auto-sleep work between joints.',
      },
      {
        question: 'Can you use the HS-03 while charging?',
        answer:
          'Yes. The listing says you can solder over USB-C while it charges, and that it also runs from USB-C with the battery taken out.',
      },
      {
        question: 'Is the HS-03 powerful enough as an only iron?',
        answer:
          'For light electronics, repairs and practice kits it is fine. It is a 10W iron, so for heavy joints or long bench sessions keep a mains station as the main iron and use this one for portability.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51Nbu2U06OL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-22',
  },
  {
    asin: 'B0F8HBFQ7S',
    slug: 'fnirsi-hs-02a-soldering-iron',
    title: 'FNIRSI HS-02A Smart Soldering Iron',
    fullTitle:
      'FNIRSI HS-02A 100W Portable Corded Soldering Iron Kit with Storage Case, 3S Fast Heating, 212-842℉, Pre-set 3 Groups Temperature, 6 F245 Soldering Tips, Smart Soldering Iron Pen for Electronics Repair',
    brand: 'FNIRSI',
    category: 'tool',
    award: 'Best Smart Pencil Iron',
    rank: 25,
    ourScore: 9.1,
    priceTier: '$$',
    featured: false,
    tagline: 'Up to 100W over USB-C, six tips, and proper temperature control.',
    excerpt:
      'A corded "smart" pencil iron with 100W on tap, three preset temperatures and six F245 tips in a case. It heats in seconds and holds temperature under load — a serious step up from a basic plug-in iron.',
    bestFor: 'Hobbyists who want station-class performance in a pencil form factor.',
    pros: [
      '100W heats fast and holds temp under load',
      'Six F245 tips cover most jobs',
      'Clear smart display and presets',
      'Comes in a tidy storage case',
    ],
    cons: [
      'Has no battery: needs the adapter or another USB-C supply',
      'F245 tips do not fit the HS-02B or HS-03',
    ],
    features: [
      'Up to 100W, 9–20V over USB-C',
      'Six F245 interchangeable tips',
      'Three preset temperature groups',
      '3-second fast heating, storage case',
    ],
    verdict:
      'A smart pencil iron like this blurs the line with a full station: the integrated display and presets give you proper temperature control, and 100W means it does not sag when you hit a big ground plane. With six tips and a case included, it is a complete, capable kit for anyone past the absolute-beginner stage.',
    roundupNote:
      'The compact iron that behaves like a station. Up to 100W over USB-C with presets and a display, in a pen that takes up almost no bench space.',
    inTheBox: [
      '100W corded smart soldering iron',
      'Six F245 interchangeable tips',
      '100W charging adapter',
      'Stand, brass tip cleaner, solder wire and storage case',
    ],
    firstSteps:
      'Set your three presets deliberately — one for fine work, one for general through-hole and one for heavy joints — so you can move between jobs without menu fiddling. Fit the tip shape to the joint rather than raising the temperature; with 100W behind it, a chisel tip at a moderate setting handles far more than a fine tip run hot.',
    alternatives: [
      {
        slug: 'fnirsi-hs-03-cordless-soldering-iron',
        why: 'The cordless sibling, for repairs away from an outlet at the cost of sustained power.',
      },
      {
        slug: 'hakko-fx888dx-digital-soldering-station',
        why: 'A full bench station with a far wider tip range, if desk space is not the constraint.',
      },
    ],
    faqs: [
      {
        question: 'Is the FNIRSI HS-02A better than a soldering station?',
        answer:
          'It is a different shape rather than a lesser tool: 100W with proper regulation in a compact pen. A station offers a sturdier stand, a wider tip range and often more accessories, but for a small desk this gives you station-class heat in far less space.',
      },
      {
        question: 'What tips does the HS-02A use?',
        answer:
          'F245-style tips, with six included. That covers most jobs out of the box, which is unusual at this price and part of why the kit represents good value.',
      },
      {
        question: 'Does it need a separate power supply?',
        answer:
          'Yes, and the listing includes one: a 100W charging adapter. The iron takes 9–20V over USB-C, so another USB-C supply can also run it, at lower power if the supply is smaller.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41LqndmUpuL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-22',
  },
  {
    asin: 'B077JDGY1J',
    slug: 'weller-we1010na-soldering-station',
    title: 'Weller WE1010NA 70W Digital Soldering Station',
    fullTitle: 'Weller 70 Watt Digital Soldering Station | WE1010NA, 5-Piece Kit',
    brand: 'Weller',
    category: 'tool',
    award: 'Best Premium Station',
    rank: 31,
    ourScore: 9.3,
    priceTier: '$$$',
    featured: true,
    tagline: 'The professional-grade station serious hobbyists eventually graduate to.',
    excerpt:
      'A 70W digital station from the brand most repair benches and electronics classrooms already trust. ESD-safe, precise to the degree, and built to run for years rather than seasons.',
    bestFor: 'Hobbyists who have outgrown a starter iron and want a trusted, professional-grade tool.',
    pros: [
      'Trusted, professional-grade brand with decades of reputation',
      'Precise digital temperature control, stable under load',
      'ESD-safe design protects sensitive components',
      'Built for years of regular use, not just a starter kit',
    ],
    cons: [
      'Noticeably pricier than budget and mid-range stations',
      'Overkill if you only solder occasionally',
    ],
    features: [
      '70W digital soldering station',
      'ESD-safe grounded design',
      'Precise, stable temperature control',
      '5-piece kit with stand and sponge',
    ],
    verdict:
      'This is the iron people buy once and keep for a decade. Weller has been the reference brand on professional and educational benches for generations, and the WE1010NA brings that reliability to a hobbyist desk with precise digital control and an ESD-safe build. It costs more than the budget and mid-range picks on this page, but if you have outgrown a starter iron and want something that will not need replacing, this is the upgrade.',
    roundupNote:
      'Here for buyers who want the brand that repair benches and classrooms have trusted for decades. You pay for ESD-safe build quality and longevity rather than a box full of accessories.',
    inTheBox: [
      '70W digital soldering station with WEP 70 iron',
      'Safety iron stand with sponge',
      'Starter tip fitted',
      'Solder and accessories not included',
    ],
    firstSteps:
      'Set the temperature for the solder you use rather than the maximum the station allows, and keep the supplied sponge damp rather than wet. Because the accessory bundle is minimal, order thin rosin-core solder, brass wool and a tip or two alongside it. If you work on modern electronics, pair the ESD-safe station with a grounded mat so the protection is not undone at the bench surface.',
    alternatives: [
      {
        slug: 'hakko-fx888dx-digital-soldering-station',
        why: 'The other buy-once station, with a wider tip range and quick dial control instead of button entry.',
      },
      {
        slug: 'yihua-926-iii-soldering-station',
        why: 'A fraction of the price with far more in the box, and enough for most hobby soldering.',
      },
    ],
    faqs: [
      {
        question: 'Is the Weller WE1010NA worth the money?',
        answer:
          'If you solder often, yes — you are buying reliability over years rather than a feature the cheap stations lack. For occasional hobby use, a well-reviewed budget station performs similarly for much less.',
      },
      {
        question: 'Does the WE1010NA come with extra tips?',
        answer:
          'It ships as a compact station-and-iron kit with a stand rather than a loaded accessory bundle, so plan to buy the tip shapes you need separately.',
      },
      {
        question: 'What does ESD-safe mean on this station?',
        answer:
          'It means the iron and station are designed to avoid static discharge that can damage sensitive components. It matters for board-level repair work, especially combined with a grounded mat or wrist strap.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41yRK+nzODL.jpg',
    imageWidth: 500,
    imageHeight: 362,
    updatedAt: '2026-07-17',
  },

  // ---- Accessories ----
  {
    asin: 'B07VWDN29F',
    slug: 'kotto-solder-fume-extractor',
    title: 'KOTTO Solder Fume Extractor',
    fullTitle:
      'KOTTO Solder Smoke Absorber Remover Fume Extractor Smoke Prevention Absorber DIY Working Fan for Soldering Station',
    brand: 'KOTTO',
    category: 'accessory',
    award: 'Best Fume Extractor',
    rank: 26,
    ourScore: 8.8,
    priceTier: '$',
    featured: false,
    tagline: 'Keep solder smoke out of your face for the price of a tip set.',
    excerpt:
      "A simple fan-and-carbon-filter unit that pulls solder fumes away from your face. It is the cheapest meaningful upgrade you can make to your bench — your lungs do not need to breathe flux smoke.",
    bestFor: 'Anyone soldering indoors who wants to stop breathing flux fumes.',
    pros: [
      'Genuinely reduces fumes at the bench',
      'Cheap, no-brainer health upgrade',
      'Replaceable activated-carbon filter',
      'Compact and quiet enough for a desk',
    ],
    cons: [
      'Carbon filter, not a fully ducted extractor',
      'Filters need occasional replacing',
    ],
    features: [
      'Fan with activated-carbon filter',
      'Pulls solder smoke from the work area',
      'Compact desktop footprint',
      'Replaceable filter',
    ],
    verdict:
      'Flux fumes are the one soldering hazard beginners most often ignore. A basic absorber like this will not replace real ventilation, but it pulls the smoke away from your face for next to nothing — and that makes it one of the easiest, smartest accessories to add to any bench.',
    roundupNote:
      'The cheapest meaningful health upgrade a bench can get. Solder smoke is vaporised flux, and this pulls it away from your face for the price of a tip set.',
    inTheBox: [
      'Desktop fume extractor fan',
      'Activated-carbon filter fitted',
      'Power lead',
      'Replacement filters sold separately',
    ],
    firstSteps:
      'Position matters more than power: place the fan on the far side of the board so smoke is drawn away from you, roughly level with the joint rather than above it. Switch it on before the iron, not after. Check the carbon filter every few months and replace it when it darkens — a clogged filter moves air without cleaning it.',
    alternatives: [
      {
        slug: 'kaisiking-helping-hands-magnifier',
        why: 'The other bench upgrade beginners notice immediately, if ventilation is already handled by an open window.',
      },
      {
        slug: 'hgmzzq-60-40-rosin-core-solder',
        why: 'Better solder reduces how long you hold heat on a joint, which is the other way to cut fume exposure.',
      },
    ],
    faqs: [
      {
        question: 'Do solder fumes actually need extracting?',
        answer:
          'The smoke is vaporised flux rather than lead, and it is a respiratory irritant you should not breathe. A carbon-filter fan plus an open window is the sensible minimum for indoor soldering.',
      },
      {
        question: 'Is a carbon filter as good as ducted extraction?',
        answer:
          'No. A carbon filter absorbs some of what passes through it and moves the rest away from your face; ducted extraction removes it from the room entirely. For hobby use at this price, the fan is a big improvement over nothing.',
      },
      {
        question: 'How often should the filter be replaced?',
        answer:
          'It depends on how much you solder, but inspect it every few months and replace it once it is visibly discoloured or the airflow smells of flux. Filters are inexpensive and are the part that does the actual work.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51uH8w4+wdL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0B1MM14J2',
    slug: 'viralloy-solder-sucker',
    title: 'VIRALLOY Solder Sucker',
    fullTitle:
      'Solder Sucker Tool No Clog Silicone-Tip Manual Desoldering Pump Soldering Accessories for Solder Remover',
    brand: 'VIRALLOY',
    category: 'accessory',
    award: 'Best Solder Sucker',
    rank: 27,
    ourScore: 8.7,
    priceTier: '$',
    featured: false,
    tagline: 'A no-clog desoldering pump that fixes your mistakes fast.',
    excerpt:
      'A manual vacuum pump with a no-clog silicone tip for sucking up molten solder. Every beginner makes mistakes — this is the tool that undoes them, lifting solder cleanly so you can try a joint again.',
    bestFor: 'Beginners who need an easy way to undo and redo joints.',
    pros: [
      'Strong, reliable one-handed suction',
      'Silicone tip resists clogging',
      'No power needed, lasts for years',
      'Makes fixing mistakes painless',
    ],
    cons: [
      'Manual — slower than a desoldering gun',
      'Tight spaces still need wick as well',
    ],
    features: [
      'Manual spring-loaded vacuum pump',
      'No-clog silicone tip',
      'One-handed operation',
      'Pocket size, no power required',
    ],
    verdict:
      'A solder sucker is the first accessory every beginner should buy after the iron itself, because mistakes are how you learn. This one has strong suction and a tip that does not gum up, so undoing a bad joint and trying again becomes a quick, low-stress part of the process rather than a disaster.',
    roundupNote:
      'The first accessory we tell beginners to buy after the iron, because mistakes are how you learn and this is the tool that undoes them in seconds.',
    inTheBox: [
      'Spring-loaded manual desoldering pump',
      'No-clog silicone tip',
      'One-handed trigger operation',
      'No power or consumables needed',
    ],
    firstSteps:
      'Prime the pump before heating the joint so you are not fumbling while solder cools. Melt the joint fully, seat the nozzle against the pad, then fire — hesitation is what causes a half-cleared hole. Clear the barrel regularly by cycling it over a bin, and if suction weakens, check the tip rather than assuming the pump has worn out.',
    alternatives: [
      {
        slug: 'towot-solder-wick-flux-kit',
        why: 'Wick reaches flat pads and surface-mount joints where a pump cannot, and the two work best together.',
      },
      {
        slug: 'kaisiking-helping-hands-magnifier',
        why: 'Holds the board steady while you work the pump one-handed, which makes desoldering far easier.',
      },
    ],
    faqs: [
      {
        question: 'How do you use a solder sucker properly?',
        answer:
          'Prime it first, melt the joint until the solder is fully liquid, press the nozzle over the pad and release the plunger in one movement. If solder remains, add a little fresh solder and flux and try again rather than reheating a dry joint.',
      },
      {
        question: 'Why is my solder sucker not picking up solder?',
        answer:
          'Usually the solder was not fully molten, or the nozzle is clogged with old solder. A no-clog silicone tip helps, but the barrel still needs clearing occasionally.',
      },
      {
        question: 'Do you need wick as well?',
        answer:
          'For flat pads, solder bridges and surface-mount work, yes. A pump empties holes; wick lifts thin films. Most benches end up with both because they cover different jobs.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31rk0JL5ZmL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0FL1ZQ5DS',
    slug: 'towot-solder-wick-flux-kit',
    title: 'TOWOT Solder Wick & Flux Kit',
    fullTitle:
      'TOWOT 10ft Solder Wick Braid & No-Clean Soldering Flux Paste (10cc) - Desoldering Kit for Electronics Repair, PCB, Circuit Board Rework',
    brand: 'TOWOT',
    category: 'accessory',
    award: 'Best Wick & Flux Combo',
    rank: 28,
    ourScore: 8.6,
    priceTier: '$',
    featured: false,
    tagline: 'Solder braid plus no-clean flux — the cleanup duo.',
    excerpt:
      'Ten feet of desoldering braid paired with a tube of no-clean flux paste. Wick lifts solder from places a pump cannot reach, and the flux makes every joint flow better — two essentials in one cheap kit.',
    bestFor: 'Anyone doing rework, SMD or cleanup beyond what a pump handles.',
    pros: [
      'Wick reaches flat pads and SMD a pump cannot',
      'No-clean flux improves every joint',
      'Generous 10ft of braid',
      'Two essentials bundled cheaply',
    ],
    cons: [
      'Wick is consumed as you use it',
      'Flux residue best cleaned for appearance',
    ],
    features: [
      '10ft desoldering braid (solder wick)',
      'No-clean flux paste (10cc)',
      'For SMD rework and flat pads',
      'Improves wetting and flow',
    ],
    verdict:
      'A solder sucker and a roll of wick cover different jobs, and you want both. Wick is what lifts solder off flat pads and fine SMD work, and the included flux is the secret to joints that flow cleanly. For the price, this combo belongs on every bench.',
    roundupNote:
      'Two consumables that fix different problems, bought together for very little: braid for cleaning up pads and bridges, flux for making every joint flow.',
    inTheBox: [
      '10ft of desoldering braid (solder wick)',
      '10cc no-clean flux paste',
      'Braid dispenser',
      'No tools required',
    ],
    firstSteps:
      'Lay the braid flat over the joint, press the iron on top and wait for the solder to climb into it — do not drag or saw the braid across the pad. Add a dab of flux first, which makes a dramatic difference to how fast the braid pulls solder. Snip off the used, solder-filled section each time; reusing a loaded section is the main reason wick seems not to work.',
    alternatives: [
      {
        slug: 'viralloy-solder-sucker',
        why: 'Faster for emptying through-hole joints, which is the one job wick does poorly.',
      },
      {
        slug: 'hgmzzq-60-40-rosin-core-solder',
        why: 'If joints are dull rather than over-filled, better solder and its rosin core may be the actual fix.',
      },
    ],
    faqs: [
      {
        question: 'What is solder wick used for?',
        answer:
          'Removing excess solder: clearing bridges between pins, cleaning pads before fitting a new part, and lifting thin films where a pump cannot reach. It is the surface-mount counterpart to a desoldering pump.',
      },
      {
        question: 'Why is flux included with the wick?',
        answer:
          'Flux dramatically improves how quickly braid absorbs solder. Without it, wick often sits on the joint doing very little, which is why the pairing in one kit makes sense.',
      },
      {
        question: 'Does no-clean flux residue need cleaning?',
        answer:
          'It is designed to be left in place safely. Many people still wipe it off with isopropyl alcohol for appearance, especially on boards that will be inspected or photographed.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41ZX-67ptyL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0D8W2BSXJ',
    slug: 'kaisiking-helping-hands-magnifier',
    title: 'Kaisiking Helping Hands with Magnifier',
    fullTitle:
      'Kaisiking Helping Hands Soldering Station with Magnifying Glass, PCB Holder 4 Flexible Arms Magnifier and Third Hand Soldering Tool for Electronic Repair Soldering Jewelry Crafts',
    brand: 'Kaisiking',
    category: 'accessory',
    award: 'Best Helping Hands',
    rank: 29,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Four arms and a magnifier so the board holds itself.',
    excerpt:
      'A weighted base with four flexible arms and a magnifying glass that holds your board and parts steady while you solder. Once you have soldered without a third hand fighting you, you will never go back.',
    bestFor: 'Anyone tired of the board moving while both hands are busy.',
    pros: [
      'Four flexible arms grip board and parts',
      'Built-in magnifier for fine work',
      'Stable weighted base',
      'Frees both hands for iron and solder',
    ],
    cons: [
      'Clips can mark delicate boards',
      'Magnifier is fixed magnification',
    ],
    features: [
      'Four flexible positioning arms',
      'Magnifying glass for fine joints',
      'Weighted non-slip base',
      'PCB and component holder',
    ],
    verdict:
      'Soldering needs three hands: one for the iron, one for the solder, and one to hold the work. This is the third hand — and the magnifier on top makes fine joints far easier to see. It is the accessory that quietly improves every single thing you solder afterward.',
    roundupNote:
      'The accessory that quietly improves everything you solder afterwards. Four arms hold the work, the magnifier shows you the joint, and both hands stay free for iron and solder.',
    inTheBox: [
      'Weighted base with four flexible arms',
      'Magnifying glass on an adjustable arm',
      'Alligator clips for boards and wires',
      'Assembly required, no tools needed',
    ],
    firstSteps:
      'Set the base at the front edge of your bench and bring the magnifier to your natural seated eye level rather than leaning into it. Slip heat-shrink or silicone over the clip jaws if you are holding a delicate board — bare metal clips can mark a PCB. Position the arms so the joint is over the base, not cantilevered out, or the whole thing tips.',
    alternatives: [
      {
        slug: 'kotto-solder-fume-extractor',
        why: 'The other cheap bench upgrade, and arguably the more important one if you solder indoors.',
      },
      {
        slug: 'kepiog-100w-lcd-soldering-iron-kit',
        why: 'Bundles helping hands with a 100W iron, which works out cheaper than buying both separately.',
      },
    ],
    faqs: [
      {
        question: 'Do you really need helping hands for soldering?',
        answer:
          'Soldering needs three hands: iron, solder and the work. A holder supplies the third, which is why most people notice an immediate improvement in joint quality once they stop chasing a sliding board.',
      },
      {
        question: 'Is the magnifier strong enough for SMD work?',
        answer:
          'It is fine for larger surface-mount parts and fine through-hole joints. Very small or fine-pitch components are easier with a head-mounted magnifier or a USB microscope.',
      },
      {
        question: 'Will the clips damage a circuit board?',
        answer:
          'They can mark soft boards or bend thin PCBs if overtightened. Slide silicone tubing or heat-shrink over the jaws, or clamp on the board edges rather than across components.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31tcA0cC4JL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  {
    asin: 'B0B6397413',
    slug: 'hgmzzq-60-40-rosin-core-solder',
    title: 'HGMZZQ 60/40 Rosin-Core Solder Wire',
    fullTitle:
      'HGMZZQ 60/40 Tin Lead Solder Wire with Rosin core for Electrical Soldering 0.031 inch (0.8mm-50g)',
    brand: 'HGMZZQ',
    category: 'accessory',
    award: 'Best Solder for Beginners',
    rank: 30,
    ourScore: 8.9,
    priceTier: '$',
    featured: false,
    tagline: 'Classic 60/40 rosin-core wire — the easiest solder to learn on.',
    excerpt:
      'A spool of 0.8mm 60/40 tin-lead solder with rosin flux built into the core. Leaded 60/40 melts at a low, forgiving temperature and flows beautifully, making it the single best solder to learn the craft on.',
    bestFor: 'Beginners learning on the most forgiving solder there is.',
    pros: [
      'Low melting point is very forgiving',
      'Rosin core means flux is built in',
      '0.8mm suits most through-hole work',
      'Flows cleanly for shiny joints',
    ],
    cons: [
      'Contains lead — wash hands, ventilate',
      'Not RoHS-compliant for resale',
    ],
    features: [
      '60/40 tin-lead alloy',
      'Rosin flux core',
      '0.8mm (0.031") diameter',
      '50g spool',
    ],
    verdict:
      'The solder you learn on matters more than beginners realise. Leaded 60/40 with a rosin core melts low and flows easily, so your joints come out shiny instead of dull and lumpy. Practice with this first; once your technique is solid you can move to lead-free if you need it. Just wash your hands and keep the air moving.',
    roundupNote:
      'The solder we suggest learning on. Leaded 60/40 melts low and flows easily, so your early joints come out shiny instead of dull — which teaches you what "good" actually looks like.',
    inTheBox: [
      '50g spool of 60/40 tin-lead solder',
      'Rosin flux core',
      '0.8 mm (0.031") diameter',
      'Suitable for general electronics soldering',
    ],
    firstSteps:
      'Feed the solder into the joint rather than onto the iron tip — the joint should be hot enough to melt it. At 0.8 mm you rarely need more than a short feed for a through-hole joint, so watch how little it takes to form a smooth fillet. Wash your hands after a session and keep the spool away from food, as with any leaded solder.',
    alternatives: [
      {
        slug: 'towot-solder-wick-flux-kit',
        why: 'Extra flux and braid for cleanup, which makes even good solder behave better on stubborn joints.',
      },
      {
        slug: 'viralloy-solder-sucker',
        why: 'The tool for removing the solder you have just added when a joint needs a second attempt.',
      },
    ],
    faqs: [
      {
        question: 'Is 0.8 mm solder the right size?',
        answer:
          'It is the best all-rounder for hobby electronics: fine enough for control on small pads, thick enough not to feel slow on ordinary through-hole joints. Move to 0.5–0.6 mm for surface-mount work.',
      },
      {
        question: 'Is leaded solder safe to use?',
        answer:
          'With sensible habits, yes: ventilate the flux smoke, do not eat at the bench and wash your hands afterwards. The fumes you see are flux rather than lead. Use lead-free if children will handle the finished item.',
      },
      {
        question: 'What does rosin core mean?',
        answer:
          'The wire is hollow with flux running through the middle, so flux is released exactly where the solder melts. It is what lets solder wet the pad cleanly — never use acid-core plumbing solder on electronics.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/516xpO8aJtL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: UPDATED,
  },
  // ---- Solder wire (2026-12-08). Specs are taken from each Amazon listing. ----
  {
    asin: 'B075WB98FJ',
    slug: 'maiyum-63-37-rosin-core-solder-wire',
    title: 'MAIYUM 63/37 Rosin-Core Solder Wire (0.8 mm)',
    fullTitle: 'MAIYUM 63-37 Rosin Core Solder Wire 0.8mm 50g Tin Lead Electrical Soldering',
    brand: 'MAIYUM',
    category: 'accessory',
    award: 'Best Solder Wire Overall',
    rank: 56,
    ourScore: 9.0,
    priceTier: '$',
    featured: false,
    tagline: 'Eutectic 63/37 in the diameter that suits most joints.',
    excerpt:
      'A small spool of 0.8 mm 63/37 tin-lead wire with a rosin core. 63/37 goes from liquid to solid at one temperature, so a joint that gets nudged while cooling is less likely to turn dull and weak.',
    bestFor: 'A first spool for through-hole kits and general electronics.',
    pros: [
      '63/37 sets at a single temperature (183°C)',
      '0.8 mm covers most through-hole joints',
      'Rosin flux in the core, 1.8% by the listing',
      'Small spool is easy to store',
    ],
    cons: [
      'Contains lead: wash hands and ventilate',
      'The 50 g on the listing is gross weight, spool included',
    ],
    features: [
      'Sn63/Pb37 tin-lead alloy',
      'Rosin flux core, 1.8%',
      '0.8 mm (0.0315") diameter',
      'Melting point 183°C (361°F)',
      '50 g gross weight',
    ],
    verdict:
      'If you buy one spool to learn on, this is the specification to buy: 63/37 alloy, 0.8 mm, rosin core. The alloy has no pasty stage as it cools, which removes one common cause of cold joints while your hands are still learning to keep still. The listing is short on detail about the flux grade, so treat it as a general-purpose rosin core and wipe heavy residue off with isopropyl alcohol.',
    roundupNote:
      'The specification we would hand a beginner: 63/37 so the joint sets at one temperature, 0.8 mm so one spool covers most through-hole work, rosin in the core so no separate flux is needed for clean parts.',
    inTheBox: ['One spool of 0.8 mm 63/37 rosin-core solder (50 g gross)'],
    firstSteps:
      'Set a temperature-controlled iron to about 315–340°C. Touch the tip to the pad and the lead together, feed the wire into the joint rather than onto the tip, and stop as soon as the solder forms a small cone. If the solder balls up instead of flowing, the parts are dirty or too cold; clean them and try again rather than adding more wire.',
    alternatives: [
      {
        slug: 'hgmzzq-60-40-rosin-core-solder',
        why: 'The 60/40 version of the same idea. It has a short pasty stage as it cools, otherwise it behaves much the same.',
      },
      {
        slug: 'zshx-lead-free-solder-wire',
        why: 'Lead-free in the same diameter, for work that children will handle or that will be sold.',
      },
    ],
    faqs: [
      {
        question: 'Is 63/37 better than 60/40 solder?',
        answer:
          'Slightly, for hand soldering. 63/37 is eutectic: it melts and sets at 183°C with no half-solid stage. 60/40 passes through a few degrees where it is pasty, and a joint moved in that window can come out dull and weak. Both work well; 63/37 is a little more forgiving.',
      },
      {
        question: 'What temperature should the iron be for this solder?',
        answer:
          'About 315–340°C (600–650°F) for most through-hole joints. The alloy melts at 183°C; the extra heat is there so the pad and lead come up to temperature in a couple of seconds.',
      },
      {
        question: 'Is 0.8 mm the right diameter for circuit boards?',
        answer:
          'For through-hole parts, headers and small wires, yes. For fine surface-mount pads a thinner wire of 0.3–0.5 mm gives better control over how much solder goes on.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51yc8-VU6yL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0149K4JTY',
    slug: 'kester-44-63-37-solder-wire-1lb',
    title: 'Kester 44 63/37 Solder Wire (0.031", 1 lb)',
    fullTitle: 'Kester 24-6337-0027 Solder Roll, Core Size 66, 63/37 Alloy, 0.031" Diameter',
    brand: 'Kester',
    category: 'accessory',
    award: 'Best Bench Spool',
    rank: 57,
    ourScore: 8.8,
    priceTier: '$$',
    featured: false,
    tagline: 'The one-pound spool that stays on the bench for years.',
    excerpt:
      'A full pound of Kester 44 rosin-core wire in 63/37 alloy and 0.031" (0.8 mm) diameter. A named Kester part number with the flux content stated, in a quantity meant for regular use.',
    bestFor: 'Regular solderers who want one known spool for years of work.',
    pros: [
      'Named part number: 24-6337-0027',
      '63/37 alloy in the all-round 0.031" size',
      'Core size 66, listed as 3.3% flux',
      'One pound lasts a hobbyist a very long time',
    ],
    cons: [
      'Far more wire than a first project needs',
      'Contains lead: wash hands and ventilate',
    ],
    features: [
      '63/37 tin-lead alloy',
      'Kester 44 rosin flux core, size 66 (3.3%)',
      '0.031" (0.8 mm) diameter',
      '1 lb spool',
    ],
    verdict:
      'This is the buy-once option. The specification is the same sensible 63/37 at 0.8 mm that we suggest for learning, but in a one-pound spool from a manufacturer that publishes exactly what is in the core. Kester describes its 44 flux as an activated rosin, so expect visible amber residue; clean it off boards you care about. For a first kit a small spool is the better buy, and this is the one to move to once you solder every month.',
    roundupNote:
      'Same alloy and diameter as our top pick, in a one-pound spool with a published part number and flux percentage. Worth it once you solder regularly; too much wire for a first kit.',
    inTheBox: ['One 1 lb spool of Kester 44 63/37 solder, 0.031" diameter'],
    firstSteps:
      'Cut off a short working length and coil it, or feed from the spool on a stand; a pound of wire is awkward to hold. Run the iron at about 315–340°C. The flux core is generous, so most clean joints need no extra flux. Wipe the amber residue from finished boards with isopropyl alcohol and a brush.',
    alternatives: [
      {
        slug: 'maiyum-63-37-rosin-core-solder-wire',
        why: 'The same alloy and diameter on a small spool, for anyone who solders a few times a year.',
      },
      {
        slug: 'mg-chemicals-4900-sac305-solder-wire',
        why: 'A branded lead-free spool if the work has to be lead-free.',
      },
    ],
    faqs: [
      {
        question: 'What does "core size 66" mean on Kester solder?',
        answer:
          'It is Kester\'s code for how much flux is in the wire. The listing gives the make-up as 63% tin, 37% lead with 3.3% flux, which is a generous core for hand soldering.',
      },
      {
        question: 'Does Kester 44 residue need cleaning?',
        answer:
          'Kester 44 is an activated rosin flux and leaves amber residue. On hobby boards it is commonly cleaned off with isopropyl alcohol, both for appearance and so it does not collect dust.',
      },
      {
        question: 'How long does a 1 lb spool of solder last?',
        answer:
          'For kit building and occasional repairs, years. A typical through-hole joint uses a few millimetres of 0.8 mm wire.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51+2ulD2A6L.jpg',
    imageWidth: 428,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0DB7XT6C9',
    slug: 'towot-63-37-fine-solder-wire-0-3mm',
    title: 'TOWOT 63/37 Fine Solder Wire (0.3 mm)',
    fullTitle:
      'TOWOT 63-37 High Purity Tin Lead Rosin Core Solder Wire for Electrical Soldering, Content 1.8% Solder Flux (0.3mm, 50g)',
    brand: 'TOWOT',
    category: 'accessory',
    award: 'Best Fine Wire for SMD',
    rank: 58,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'Hair-thin 63/37 for small pads.',
    excerpt:
      'A 0.3 mm spool of 63/37 rosin-core wire. At this diameter each touch adds a tiny amount of solder, which is what keeps fine-pitch surface-mount pads from bridging.',
    bestFor: 'Surface-mount practice boards and fine-pitch rework.',
    pros: [
      '0.3 mm gives fine control on small pads',
      '63/37 sets at a single temperature',
      'Rosin core, 1.8% flux by the listing',
    ],
    cons: [
      'Too thin for through-hole and wire joints',
      'Contains lead: wash hands and ventilate',
    ],
    features: ['Sn63/Pb37 tin-lead alloy', 'Rosin flux core, 1.8%', '0.3 mm diameter', '50 g spool'],
    verdict:
      'A second spool, not a first. On a 0603 resistor or a fine-pitch IC, 0.8 mm wire delivers too much solder in one touch and bridges follow. Wire this thin fixes that. On a through-hole joint it is the wrong tool: you will be feeding wire for several seconds while the pad overheats. Buy it alongside a 0.8 mm spool when you start surface-mount work.',
    roundupNote:
      'For surface-mount pads, where 0.8 mm wire puts on too much solder at once. Keep it next to a thicker spool; it is slow and frustrating on through-hole joints.',
    inTheBox: ['One spool of 0.3 mm 63/37 rosin-core solder (50 g)'],
    firstSteps:
      'Use a fine conical or small chisel tip at about 315–340°C. Tin one pad, slide the part into the molten solder with tweezers, then solder the other side. With wire this thin the core carries very little flux per joint, so a touch of extra flux on the pads helps a lot.',
    alternatives: [
      {
        slug: 'maiyum-63-37-rosin-core-solder-wire',
        why: 'The same alloy at 0.8 mm, the size to use for through-hole parts.',
      },
      {
        slug: 'mg-chemicals-8341-no-clean-flux-paste',
        why: 'Not a wire: the flux to pair with thin solder on surface-mount pads.',
      },
    ],
    faqs: [
      {
        question: 'What is 0.3 mm solder used for?',
        answer:
          'Fine surface-mount work: small chip resistors and capacitors, fine-pitch IC legs and touch-up of individual pins. It is too thin to fill a through-hole joint comfortably.',
      },
      {
        question: 'Do I need extra flux with very thin solder?',
        answer:
          'Usually, yes. A thin wire carries less flux per joint than a thick one, so adding flux to the pads first makes the solder flow and helps prevent bridges.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41Km-nC2YkL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B07QZX9LG2',
    slug: 'zshx-lead-free-solder-wire',
    title: 'ZSHX Lead-Free Solder Wire (0.8 mm)',
    fullTitle:
      'ZSHX Lead Free Solder Wire Sn99 Ag0.3 Cu0.7 Rosin core solder wire for electrical soldering (0.8mm 50g)',
    brand: 'ZSHX',
    category: 'accessory',
    award: 'Best Budget Lead-Free',
    rank: 59,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Low-silver lead-free wire on a small spool.',
    excerpt:
      'A 0.8 mm lead-free wire in Sn99/Ag0.3/Cu0.7 alloy with a 2% rosin core. A low-cost way to keep lead off the bench for school projects, kits children will handle, or anything you plan to sell.',
    bestFor: 'Lead-free soldering on a small budget.',
    pros: [
      'No lead in the alloy',
      '0.8 mm suits most through-hole joints',
      'Rosin core, 2% flux by the listing',
    ],
    cons: [
      'Needs a hotter iron and wets more slowly than leaded wire',
      'Joints look duller, which makes them harder to judge',
    ],
    features: [
      'Sn99/Ag0.3/Cu0.7 lead-free alloy',
      'Rosin flux core, 2%',
      '0.8 mm (0.0315") diameter',
      '50 g gross weight',
    ],
    verdict:
      'A sensible lead-free starter spool. The listing quotes a 217°C melting point; low-silver alloys like this one start melting there but are not fully liquid until closer to 227°C, so set the iron a little hotter than for SAC305, around 350–380°C. Expect grainier-looking joints than leaded solder gives; that is normal for the alloy and not a sign of a bad joint.',
    roundupNote:
      'The inexpensive way to go lead-free. Run the iron hotter than for leaded wire (350–380°C) and expect duller joints; that is the alloy, not your technique.',
    inTheBox: ['One spool of 0.8 mm lead-free rosin-core solder (50 g gross)'],
    firstSteps:
      'Raise the iron to about 350–380°C and use a chisel tip rather than a fine cone; lead-free needs more heat delivered to the joint. Keep the tip tinned, because lead-free alloys wear a dry tip faster. If the solder refuses to flow, add flux before adding heat.',
    alternatives: [
      {
        slug: 'mg-chemicals-4900-sac305-solder-wire',
        why: 'SAC305 with 3% silver from a manufacturer that publishes the standards it meets; flows a little more readily.',
      },
      {
        slug: 'maiyum-63-37-rosin-core-solder-wire',
        why: 'Leaded 63/37 if lead-free is not a requirement and you want the easiest wire to learn on.',
      },
    ],
    faqs: [
      {
        question: 'What temperature do I need for lead-free solder?',
        answer:
          'About 350–370°C (660–700°F) at the tip for most joints. Lead-free alloys melt roughly 35–45°C higher than leaded ones and transfer heat less readily, so a setting that works for 63/37 will feel sluggish.',
      },
      {
        question: 'Why do lead-free joints look dull?',
        answer:
          'Tin-silver-copper alloys cool with a slightly grainy, satin surface. A lead-free joint is judged by its shape (a smooth cone that wets both pad and lead), not by its shine.',
      },
      {
        question: 'Can I mix lead-free and leaded solder on one joint?',
        answer:
          'Avoid it. Remove the old solder with wick or a pump first, then resolder with one alloy, so the joint has a known melting behaviour.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41VRh6HMzfL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B008OA7SYE',
    slug: 'mg-chemicals-4900-sac305-solder-wire',
    title: 'MG Chemicals 4900 SAC305 Lead-Free Solder (0.032")',
    fullTitle:
      'MG Chemicals 4900 SAC305, 96.3% Tin, 0.7% Copper, 3% Silver, No Clean Non Leaded Solder, 0.032" Diameter, 1/4 lbs Spool',
    brand: 'MG Chemicals',
    category: 'accessory',
    award: 'Best Lead-Free (SAC305)',
    rank: 60,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Branded SAC305 with a no-clean core.',
    excerpt:
      'A quarter-pound spool of SAC305 lead-free wire, 0.032" (0.8 mm), with a no-clean flux core. The listing states the alloy and flux standards it meets, which is the reason to pay more than for an unbranded spool.',
    bestFor: 'Lead-free work where you want a documented alloy.',
    pros: [
      'SAC305, the standard lead-free electronics alloy',
      'No-clean flux core',
      'Listing cites J-STD-006C (alloy) and J-STD-004B (flux)',
      'A quarter pound is a practical hobby quantity',
    ],
    cons: [
      'Costs more than low-silver lead-free wire',
      'Still needs a hotter iron than leaded solder',
    ],
    features: [
      'SAC305 tin-silver-copper alloy',
      'No-clean flux core',
      '0.032" (0.8 mm) diameter',
      '1/4 lb (112 g) spool',
    ],
    verdict:
      'The lead-free spool for people who want to know what they are soldering with. SAC305 carries about 3% silver, melts at 217–220°C and wets better than the cheaper low-silver alloys, and MG Chemicals states the standards the alloy and flux meet. The no-clean core leaves light residue that can stay on the board. It is the right choice for repairs to modern lead-free boards and for anything you sell.',
    roundupNote:
      'The documented lead-free option: SAC305 alloy and a no-clean core, with the standards named on the listing. Flows more readily than low-silver wire and costs more.',
    inTheBox: ['One 1/4 lb (112 g) spool of SAC305 no-clean solder, 0.032" diameter'],
    firstSteps:
      'Set the iron to about 350–370°C with a chisel tip. Heat the pad and lead together for a second before feeding the wire; lead-free needs the joint properly hot to wet. The no-clean residue can be left in place, or wiped with isopropyl alcohol if you want a clean-looking board.',
    alternatives: [
      {
        slug: 'zshx-lead-free-solder-wire',
        why: 'A low-silver lead-free wire at a lower price, if documentation matters less than cost.',
      },
      {
        slug: 'kester-44-63-37-solder-wire-1lb',
        why: 'Leaded 63/37 from another named manufacturer, where lead is acceptable.',
      },
    ],
    faqs: [
      {
        question: 'What is SAC305 solder?',
        answer:
          'A lead-free alloy of tin with about 3% silver and 0.5% copper. It is the most widely used lead-free alloy in electronics manufacturing and melts at 217–220°C.',
      },
      {
        question: 'Is SAC305 easier to use than cheaper lead-free solder?',
        answer:
          'A little. The higher silver content lowers the temperature at which the alloy is fully liquid and helps it wet the joint, so it feels less sluggish than tin-copper or low-silver wire.',
      },
      {
        question: 'Does no-clean flux have to be removed?',
        answer:
          'No. It is formulated so the residue can stay on the board. Many people still clean it off for appearance.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41o62rvDnUL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  // ---- Flux (2026-12-08). Specs are taken from each Amazon listing. ----
  {
    asin: 'B008ZIV85A',
    slug: 'sra-135-rosin-paste-flux',
    title: 'SRA 135 Rosin Paste Flux (2 oz Jar)',
    fullTitle:
      'SRA Solder 135 Rosin Paste Soldering Flux For Electronics, No Clean Flux Made for Lead and Lead-Free Solder Circuit Boards and Copper Electrical Wire (2oz Jar)',
    brand: 'SRA Soldering Products',
    category: 'accessory',
    award: 'Best Paste Flux',
    rank: 61,
    ourScore: 8.9,
    priceTier: '$',
    featured: false,
    tagline: 'A jar of rosin flux for wires, tinning and stubborn joints.',
    excerpt:
      'A 2 oz jar of semi-solid rosin flux made for electronics. You dip a stripped wire into it or dab it on a pad, and oxidised metal that refused solder starts taking it.',
    bestFor: 'Wire splices, tinning leads and general through-hole work.',
    pros: [
      'Acid-free rosin flux made for electronics',
      'Semi-solid, so it stays where you put it',
      'Works with leaded and lead-free solder',
      'A 2 oz jar lasts a long time',
    ],
    cons: [
      'Activated rosin (type RA): wipe the residue off boards',
      'A jar is less precise than a pen or syringe on small pads',
    ],
    features: [
      'Type RA rosin paste flux',
      'Active range 93–315°C (200–600°F)',
      '2 oz (56.6 g) jar',
      'For leaded and lead-free solder',
    ],
    verdict:
      'The jar to keep next to the iron for anything involving wire. Dipping a stripped, twisted end into the paste before tinning makes solder wick into the strands in a second. The listing describes it both as no-clean and as type RA; RA is an activated rosin, so on a circuit board we would still wipe the residue off with isopropyl alcohol. For fine surface-mount pads a syringe or pen puts flux down more neatly.',
    roundupNote:
      'The general-purpose jar. Dip a wire end or dab a pad and solder flows onto metal that refused it. It is an activated rosin, so clean the residue off circuit boards afterwards.',
    inTheBox: ['One 2 oz (56.6 g) jar of rosin paste flux'],
    firstSteps:
      'For wires: strip, twist, dip the end a couple of millimetres into the paste, then tin. For a pad: pick up a little flux on a toothpick or small brush and dab it on before heating. A thin film is enough. Clean boards afterwards with isopropyl alcohol and a stiff brush.',
    alternatives: [
      {
        slug: 'mg-chemicals-8341-no-clean-flux-paste',
        why: 'A no-clean paste in a syringe, neater on surface-mount pads and safe to leave on the board.',
      },
      {
        slug: 'mg-chemicals-835-rosin-flux-pen',
        why: 'Liquid rosin flux in a pen, for a row of pins rather than a single joint.',
      },
    ],
    faqs: [
      {
        question: 'Can I use paste flux from the hardware store on electronics?',
        answer:
          'Not if it is plumbing flux. Those are acid-based and corrode copper traces and component leads. Use a rosin or no-clean flux sold for electronics, like this one.',
      },
      {
        question: 'Does SRA 135 residue need cleaning?',
        answer:
          'The listing calls it no-clean and also type RA (rosin activated). Activated rosin residue is best removed from circuit boards with isopropyl alcohol; on a wire splice that will be covered with heat-shrink it matters less.',
      },
      {
        question: 'How much flux should I apply?',
        answer:
          'A thin film on the joint. More flux does not make a better joint; it only leaves more residue to clean.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41CWW+v4uOL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B00425FUW2',
    slug: 'mg-chemicals-8341-no-clean-flux-paste',
    title: 'MG Chemicals 8341 No-Clean Flux Paste (10 mL Syringe)',
    fullTitle:
      'MG Chemicals - 8341-10ML 8341 No Clean Flux Paste, 10 milliliters Pneumatic Dispenser (Complete with Plunger & Dispensing Tip)',
    brand: 'MG Chemicals',
    category: 'accessory',
    award: 'Best No-Clean Syringe',
    rank: 62,
    ourScore: 8.8,
    priceTier: '$',
    featured: false,
    tagline: 'No-clean paste you can place one pad at a time.',
    excerpt:
      'A 10 mL syringe of no-clean flux paste with a plunger and dispensing tip. It puts a small bead of flux exactly on a pad or along a row of pins, and the residue is made to stay on the board.',
    bestFor: 'Surface-mount parts, drag soldering and board repairs.',
    pros: [
      'No-clean: residue can be left in place',
      'Syringe places flux precisely',
      'Plunger and dispensing tip included',
      'Works with leaded and lead-free solder',
    ],
    cons: [
      'Only 10 mL in the syringe',
      'Residue stays visible unless you clean it',
    ],
    features: [
      'No-clean flux paste',
      '10 mL syringe with plunger and tip',
      'Non-corrosive, non-conductive residue (per listing)',
      'For leaded and lead-free solder',
    ],
    verdict:
      'The flux to reach for when the work is on a board. A syringe lets you lay a thin line along one side of an IC or a dot on a single pad, and the paste holds its place under the iron. MG Chemicals describes the residue as non-corrosive, non-conductive and moisture resistant, so cleaning is optional. Ten millilitres sounds small and goes a long way at the rate surface-mount work uses it.',
    roundupNote:
      'Flux for work on a board: a syringe to place it precisely and a no-clean formula whose residue can stay. The one to buy if you are starting surface-mount soldering.',
    inTheBox: ['One 10 mL syringe of no-clean flux paste', 'Plunger', 'Dispensing tip'],
    firstSteps:
      'Fit the plunger and tip, then press out a line about as thick as a pencil lead along the pads. Solder as normal; the paste turns liquid as it heats. Cap the syringe after use and store it upright so the tip does not clog.',
    alternatives: [
      {
        slug: 'mg-chemicals-835-rosin-flux-pen',
        why: 'A flux pen for touch-ups and a row of IC pins, with less to clean up.',
      },
      {
        slug: 'sra-135-rosin-paste-flux',
        why: 'A larger jar of rosin paste for wires and through-hole joints.',
      },
    ],
    faqs: [
      {
        question: 'What does no-clean flux mean?',
        answer:
          'The residue left after soldering is non-corrosive and non-conductive, so it does not have to be washed off. You can still remove it with isopropyl alcohol for a cleaner-looking board.',
      },
      {
        question: 'Is paste or liquid flux better for SMD soldering?',
        answer:
          'Paste stays where you put it, which suits placing parts and working pad by pad. Liquid spreads along a row of pins quickly, which suits drag soldering. Many benches keep both.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31QRatkwixL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0CN29BZKV',
    slug: 'quimtech-rma-liquid-flux',
    title: 'QUIMTECH RMA Liquid Flux (30 mL Dropper)',
    fullTitle:
      'QUIMTECH Liquid Solder Flux Dropper (30 ml/1 Oz.), RMA Liquid Solder Flux, No Clean Liquid Flux, Rosin Flux for Electronics',
    brand: 'QUIMTECH',
    category: 'accessory',
    award: 'Best Liquid Flux',
    rank: 63,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Thin rosin flux in a dropper bottle.',
    excerpt:
      'A 30 mL dropper bottle of mildly activated rosin (RMA) liquid flux. A drop spreads along a whole row of pins, which is what you want for drag soldering and for lifting solder with wick.',
    bestFor: 'Drag soldering, wick work and reflowing old joints.',
    pros: [
      'Liquid spreads along a row of pins from one drop',
      'RMA: a mild rosin flux',
      '30 mL is a lot of liquid flux for hobby use',
      'Listing says it works on leaded and lead-free solder',
    ],
    cons: [
      'Easy to apply too much; it runs under parts',
      'A young brand with less history than the big names',
    ],
    features: [
      'RMA (rosin mildly activated) liquid flux',
      '30 mL dropper bottle',
      'For tin-lead and lead-free alloys (per listing)',
      'RoHS compliant (per listing)',
    ],
    verdict:
      'Liquid flux earns its place for jobs where flux has to travel: a row of IC pins, a strip of wick, a connector with twenty joints. One drop wets the lot. The trade-off is control, because liquid goes where it wants, including under components. The maker describes it as non-corrosive and no-clean; we would still wipe a flooded board with isopropyl alcohol. For single pads, a syringe paste is tidier.',
    roundupNote:
      'For jobs where flux needs to spread: a row of pins, a length of wick. One drop covers them. Easy to over-apply, so use the dropper sparingly.',
    inTheBox: ['One 30 mL dropper bottle of RMA liquid flux'],
    firstSteps:
      'Put one drop at the end of a row of pins and let it run along them, then drag the iron down the row. For wick, put a drop on the braid before pressing it onto the joint. Keep the bottle capped; the solvent evaporates.',
    alternatives: [
      {
        slug: 'mg-chemicals-835-rosin-flux-pen',
        why: 'Liquid rosin flux in a pen, which meters it out and is harder to spill.',
      },
      {
        slug: 'mg-chemicals-8341-no-clean-flux-paste',
        why: 'A paste that stays put, for single pads and placing parts.',
      },
    ],
    faqs: [
      {
        question: 'What is RMA flux?',
        answer:
          'Rosin mildly activated: a rosin flux with a small amount of activator added to help it clean lightly oxidised metal. It is the traditional general-purpose flux for hand-soldering electronics.',
      },
      {
        question: 'When is liquid flux better than paste?',
        answer:
          'When the flux needs to cover distance. A drop spreads along a row of pins or soaks into wick, which paste does not do until it melts.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31UaWhmcZFL.jpg',
    imageWidth: 230,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B077GVRMZQ',
    slug: 'mg-chemicals-835-rosin-flux-pen',
    title: 'MG Chemicals 835 Rosin Flux Pens (2 × 10 mL)',
    fullTitle: 'MG Chemicals 835-PX2 Flux Pen Soldering, 2 x 10 mL, Amber',
    brand: 'MG Chemicals',
    category: 'accessory',
    award: 'Best Flux Pen',
    rank: 64,
    ourScore: 8.6,
    priceTier: '$',
    featured: false,
    tagline: 'Rosin flux you draw on like a marker.',
    excerpt:
      'Two 10 mL pens filled with liquid rosin flux. Press the tip, draw along the pads, solder. A pen is the least messy way to keep flux on a small bench.',
    bestFor: 'Tidy flux application on circuit boards.',
    pros: [
      'Pen meters out a thin, even film',
      'Two pens in the pack',
      'Works with leaded and lead-free solder',
      'Non-corrosive residue (per listing)',
    ],
    cons: [
      'Rosin residue is amber and worth cleaning off',
      'Pen tip has to be pressed to start the flow',
    ],
    features: [
      'Liquid rosin flux',
      '2 × 10 mL pens',
      'For leaded and lead-free solder',
      'RoHS compliant (per listing)',
    ],
    verdict:
      'A flux pen is the form most people end up using daily, because it is fast and nothing spills. This pack gives you two pens of MG Chemicals rosin flux. It wets quickly, and the amber residue comes off easily with isopropyl alcohol. A pen lays down a thin film, which is right for touch-ups and rows of pins; for a badly oxidised wire, paste from a jar does more.',
    roundupNote:
      'The tidy option: press, draw, solder. Two rosin flux pens that suit touch-ups and rows of pins. Wipe the amber residue off afterwards.',
    inTheBox: ['Two 10 mL rosin flux pens'],
    firstSteps:
      'Press the tip down on scrap a few times until it is wet, then draw a single pass over the pads. Do not pump the tip on the board itself or it floods. Cap it firmly; the tip dries out if left open.',
    alternatives: [
      {
        slug: 'quimtech-rma-liquid-flux',
        why: 'The same kind of liquid flux in a dropper bottle, with more volume and less control.',
      },
      {
        slug: 'mg-chemicals-8341-no-clean-flux-paste',
        why: 'A no-clean paste, if you would rather not clean residue at all.',
      },
    ],
    faqs: [
      {
        question: 'How do you use a flux pen?',
        answer:
          'Press the tip on scrap to start the flow, draw it once across the pads or pins, then solder while the flux is still wet. A single thin pass is enough.',
      },
      {
        question: 'Does rosin flux pen residue need cleaning?',
        answer:
          'MG Chemicals lists it as non-corrosive, so it will not harm the board. It is sticky and amber-coloured, though, so most people remove it with isopropyl alcohol.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/318m+BRcbDL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B08KJPG3NZ',
    slug: 'chip-quik-nc191-tack-flux',
    title: 'Chip Quik NC191 No-Clean Tack Flux (10 cc Syringe)',
    fullTitle: 'CHIP QUIK NC191 Smooth Flow Tack Flux No-Clean (10cc Syringe)',
    brand: 'Chip Quik',
    category: 'accessory',
    award: 'Best Tack Flux for Rework',
    rank: 65,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    // Out of stock on Amazon US since 21 Dec 2026; off the lists until it is back.
    unlisted: true,
    tagline: 'Sticky no-clean flux that holds parts for hot air.',
    excerpt:
      'A 10 cc syringe of tacky, halogen-free no-clean flux. Tack flux is thick enough to hold a small part on its pads while hot air or an iron brings the solder up to temperature.',
    bestFor: 'Hot-air rework and reflowing surface-mount parts.',
    pros: [
      'Tacky: holds small parts in place',
      'No-clean, classified ROL0',
      'Halogen free (EN14582, per listing)',
      'Works with leaded and lead-free solder',
    ],
    cons: [
      'More than a plain through-hole joint needs',
      'Listing does not mention a dispensing needle',
    ],
    features: [
      'Synthetic no-clean tack flux',
      'Flux classification ROL0',
      'Activation temperature 140°C (284°F)',
      '10 cc syringe',
    ],
    verdict:
      'This is rework flux. When you lift a chip with hot air, reflow a QFN or reseat a connector, a tack flux keeps the part from skating off its pads and stays active through a longer heating cycle than thin liquid does. Chip Quik states the classification (ROL0), the activation temperature and the halogen test method on the listing. For ordinary through-hole kits it is unnecessary; a pen or the flux already in your solder is enough.',
    roundupNote:
      'For hot-air and surface-mount rework: thick enough to hold a part on its pads and active through a long heat cycle. Unnecessary for ordinary through-hole kits.',
    inTheBox: ['One 10 cc syringe of no-clean tack flux'],
    firstSteps:
      'Squeeze a thin bead across the pads, set the part into it with tweezers, then heat. Under hot air the flux turns clear and the part pulls itself into line as the solder melts. The residue can stay; wipe it with isopropyl alcohol if you want the board clean.',
    alternatives: [
      {
        slug: 'mg-chemicals-8341-no-clean-flux-paste',
        why: 'A no-clean paste with plunger and tip included, for iron work on surface-mount pads.',
      },
      {
        slug: 'towot-solder-wick-flux-kit',
        why: 'No-clean flux bundled with desoldering braid, if you are removing solder rather than reflowing it.',
      },
    ],
    faqs: [
      {
        question: 'What is tack flux?',
        answer:
          'A thick, sticky flux. Its tackiness holds small surface-mount parts on their pads before and during heating, which is why it is used for hot-air rework and reflow.',
      },
      {
        question: 'What does ROL0 mean on flux?',
        answer:
          'It is a flux classification: rosin-based (RO), low activity (L), with no detectable halides (0). In practice it marks a mild flux whose residue is safe to leave on a board.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41GI-ZQV+lL.jpg',
    imageWidth: 500,
    imageHeight: 400,
    updatedAt: '2026-12-08',
  },
  // ---- Desoldering tools (2026-12-08). Specs are taken from each Amazon listing. ----
  {
    asin: 'B0D7Q293KV',
    slug: 'engineer-ss-03-solder-sucker',
    title: 'ENGINEER SS-03 Solder Sucker',
    fullTitle: 'ENGINEER Solder Sucker Professional Grade Aluminum Desoldering Pump SS-03',
    brand: 'ENGINEER',
    category: 'accessory',
    award: 'Best Desoldering Pump',
    rank: 66,
    ourScore: 9.0,
    priceTier: '$',
    featured: false,
    tagline: 'A compact aluminium pump with a nozzle you can press against the iron.',
    excerpt:
      'A Japanese-made desoldering pump with an aluminium body and a soft silicone nozzle. The nozzle tolerates contact with the iron, so it seals over the joint while the solder is still fully molten.',
    bestFor: 'Through-hole repairs where one clean pull matters.',
    pros: [
      'Silicone nozzle seals around the joint and the tip',
      'Nozzle rated for iron contact up to 350°C',
      'Self-cleaning shaft clears the barrel on each stroke',
      'Two spare silicone tubes in the box',
    ],
    cons: [
      'Silicone nozzle is a wear part',
      'Do not hold it against a tip hotter than 350°C',
    ],
    features: [
      'Aluminium body, made in Japan',
      'Heat-resistant silicone nozzle (max 350°C)',
      'Spring-loaded, one-handed',
      '153 mm long, 20 mm diameter',
    ],
    verdict:
      'A hard plastic nozzle has to hover beside the iron, and in the moment it takes to move it over the joint the solder starts to set. The SS-03 solves that with a soft silicone tube you can push right up against the tip and the pad, so the vacuum pulls on solder that is still liquid. At 153 mm it is compact, and the shaft clears the barrel as you reset it. The silicone wears with use, which is why two spares come in the box.',
    roundupNote:
      'The pump to buy if you repair things. Its soft silicone nozzle presses against the iron tip and the pad at once, so it pulls solder that is still fully liquid.',
    inTheBox: [
      'SS-03 desoldering pump',
      'SS-16 spare silicone tube (4 mm outer diameter, 50 mm)',
      'SS-17 spare silicone tube (3 mm outer diameter, 50 mm)',
    ],
    firstSteps:
      'Cock the plunger, heat the joint until the solder is shiny and liquid, add a little fresh solder if it is old, then press the nozzle over the lead beside the tip and release. Keep the iron at or below 350°C when the nozzle is touching it. If a hole does not clear, refill it with fresh solder and try again; do not just reheat the dregs.',
    alternatives: [
      {
        slug: 'viralloy-solder-sucker',
        why: 'A lower-cost pump with a silicone tip, enough for occasional fixes on kit boards.',
      },
      {
        slug: 'yihua-929d-v-desoldering-iron',
        why: 'Heats the joint and pumps in one tool, for parts with many pins.',
      },
    ],
    faqs: [
      {
        question: 'What makes the ENGINEER SS-03 different from a cheap solder sucker?',
        answer:
          'The nozzle. It is a soft silicone tube that can touch the iron (up to 350°C per the listing), so it seals over the joint while the solder is molten. Rigid plastic nozzles cannot get that close without melting.',
      },
      {
        question: 'Can the silicone nozzle be replaced?',
        answer:
          'Yes. Two spare tubes are included, a 4 mm and a 3 mm, and the tube is pushed on by hand.',
      },
      {
        question: 'Does a solder sucker work on surface-mount parts?',
        answer:
          'Not well. A pump needs a hole or a blob to pull on. For flat pads and bridges between fine pins, use desoldering braid.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31Y2lq4eSYL.jpg',
    imageWidth: 493,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B00DJVY1PW',
    slug: 'chemtronics-soder-wick-80-3-5',
    title: 'Chemtronics Soder-Wick Rosin Braid (#3, 5 ft)',
    fullTitle: 'CHEMTRONICS 80-3-5 Braid, Desoldering, Rosin SD, 5 ft',
    brand: 'Chemtronics',
    category: 'accessory',
    award: 'Best Desoldering Braid',
    rank: 67,
    ourScore: 8.7,
    priceTier: '$',
    featured: false,
    tagline: 'Name-brand rosin braid in a medium width.',
    excerpt:
      'Five feet of rosin-fluxed copper braid, 2 mm wide, on a static-dissipative bobbin. It soaks solder off flat pads and out from between pins, which a pump cannot do.',
    bestFor: 'Clearing bridges and cleaning surface-mount pads.',
    pros: [
      'Rosin flux is already in the braid',
      '2 mm width suits most pads and IC rows',
      'Static-dissipative bobbin',
      'Width, flux type and length stated on the listing',
    ],
    cons: [
      'Activated rosin (RA) leaves residue to clean',
      'Five feet goes quickly on big jobs',
    ],
    features: [
      'Copper desoldering braid, size #3 (green)',
      '2 mm (0.080") wide, 5 ft long',
      'Rosin activated (RA) flux',
      'ESD-safe static-dissipative bobbin',
    ],
    verdict:
      'Braid works or does not work mostly on its flux, and this one comes fluxed from a maker that states what the flux is. Lay it on the solder, press the iron on top, and the braid turns silver as it fills. The 2 mm width is the useful middle: wide enough to clear a row of IC pins, narrow enough to heat quickly. Being an RA rosin, it leaves amber residue; wipe the pads with isopropyl alcohol afterwards.',
    roundupNote:
      'Braid for what a pump cannot reach: bridges and flat pads. It comes rosin-fluxed in a 2 mm width that suits most board work. Clean the residue off afterwards.',
    inTheBox: ['One bobbin of 2 mm rosin desoldering braid, 5 ft'],
    firstSteps:
      'Pull out a few centimetres, lay the clean end flat on the solder and press a tinned chisel tip on top of it. When the braid turns silver, lift braid and iron together so it does not solder itself to the pad. Snip off the used end and repeat with fresh braid.',
    alternatives: [
      {
        slug: 'towot-solder-wick-flux-kit',
        why: 'Ten feet of braid with a tube of no-clean flux, if you would rather not clean rosin residue.',
      },
      {
        slug: 'engineer-ss-03-solder-sucker',
        why: 'A pump, for emptying through-holes, where braid is slow.',
      },
    ],
    faqs: [
      {
        question: 'What width of solder wick should I use?',
        answer:
          'About as wide as the pad or the row of pins you are clearing. Around 2 mm is a good general size; go narrower for fine surface-mount pads and wider for large joints.',
      },
      {
        question: 'Why does my solder wick not pick up solder?',
        answer:
          'Usually not enough heat or not enough flux. Use a chisel tip pressed flat on the braid, use a fresh section of braid, and add flux if the braid is old or unfluxed.',
      },
      {
        question: 'Does rosin wick leave residue?',
        answer:
          'Yes, a little amber rosin around the pad. It is removed with isopropyl alcohol and a brush.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41aSBY5ri4L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B094ZCRXMN',
    slug: 'yihua-929d-v-desoldering-iron',
    title: 'YIHUA 929D-V Electric Desoldering Iron',
    fullTitle:
      'YIHUA 929D-V Electric Desoldering Soldering Iron Solder Sucker Desoldering Pump with Shorter Charging Handle and Desoldering Nozzles 1.0mm 1.2mm for Through-Hole Desoldering',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best Budget Heated Pump',
    rank: 68,
    ourScore: 8.4,
    priceTier: '$$',
    featured: false,
    tagline: 'A hollow heated tip and a pump in one hand.',
    excerpt:
      'A mains-powered iron with a hollow nozzle and a spring pump built into the handle. The nozzle melts the joint and the pump pulls the solder up through it, so one hand does both jobs.',
    bestFor: 'Removing headers, sockets and other many-pin through-hole parts.',
    pros: [
      'Heats and pumps with one hand',
      'Two nozzles included: 1.0 mm and 1.2 mm',
      'Solder collection tube lifts out for cleaning',
      'Stand, sponge and cleaning pin in the box',
    ],
    cons: [
      'Fixed temperature; no adjustment',
      'Needs 3–5 minutes to heat up',
    ],
    features: [
      'Hollow heated nozzle with built-in spring pump',
      '1.0 mm and 1.2 mm nozzles',
      'Fixed, self-regulated temperature',
      '110–127 V, US plug',
    ],
    verdict:
      'A step up from a hand pump for anyone pulling parts with many legs. The hollow tip sits over the lead, the solder melts around it, and releasing the pump draws it up into the tube. It is not a vacuum station: the pump is a spring you charge by hand before each joint, and the temperature is fixed, so it suits ordinary through-hole boards more than heavy ground planes. Clean the nozzle with the pin as the instructions say or it will clog.',
    roundupNote:
      'For parts with many pins. The hollow tip melts the joint and the built-in spring pump clears it, one hand doing both. Fixed temperature, and it needs regular cleaning.',
    inTheBox: [
      'YIHUA 929D-V desoldering iron',
      'Two nozzles (1.0 mm and 1.2 mm)',
      'Heat-resistant stand',
      'Cleaning sponge',
      'Cleaning pin',
    ],
    firstSteps:
      'Let it heat for the full 3–5 minutes. Charge the pump, place the nozzle over the lead so it sits flat on the pad, wait for the solder to melt, wiggle the lead gently, then release the pump. Push the cleaning pin through the nozzle every few joints, and empty the collection tube once the tool has cooled.',
    alternatives: [
      {
        slug: 'yihua-948d-i-desoldering-station',
        why: 'Adjustable temperature, three presets and a vacuum pump in the base, for regular repair work.',
      },
      {
        slug: 'engineer-ss-03-solder-sucker',
        why: 'A hand pump used with your own iron: no warm-up, and nothing to plug in.',
      },
    ],
    faqs: [
      {
        question: 'Is the YIHUA 929D-V temperature adjustable?',
        answer:
          'No. The listing describes it as plug-and-play with a fixed, automatically regulated temperature, and asks for a 3–5 minute preheat.',
      },
      {
        question: 'Does it have an electric vacuum pump?',
        answer:
          'No. The heater is electric, but the suction comes from a spring pump in the handle that you charge by hand before each joint.',
      },
      {
        question: 'Which nozzle size should I use?',
        answer:
          'One slightly larger than the component lead: 1.0 mm for ordinary IC and resistor legs, 1.2 mm for thicker header and connector pins.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41JvkZe1C3L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B07BFVFMS9',
    slug: 'hakko-fr301-desoldering-tool',
    title: 'Hakko FR-301 Portable Desoldering Tool',
    fullTitle: 'Hakko FR301-03/P Portable Desoldering Tool with Precise Temperature Control °F /°C',
    brand: 'Hakko',
    category: 'accessory',
    unlisted: true,
    award: 'Best Desoldering Gun',
    rank: 69,
    ourScore: 8.9,
    priceTier: '$$$',
    featured: false,
    tagline: 'The desoldering gun for people who repair boards every week.',
    excerpt:
      'A self-contained desoldering gun with temperature control in the handle. Pull the trigger and it draws molten solder out of a through-hole and into a chamber you empty later.',
    bestFor: 'Frequent repair work: recapping, connector swaps, salvaging parts.',
    pros: [
      'Adjustable temperature, set on the handle',
      'Closed-loop heater for steady heat (per listing)',
      'Solder recovery chamber is easy to empty',
      'Quick-change nozzles with a release tool',
    ],
    cons: [
      'Costs many times what a hand pump does',
      'Listed as non-ESD',
    ],
    features: [
      '140 W, 120 V',
      'Temperature control built into the handle',
      'Quick-change nozzle system',
      'Solder recovery chamber',
    ],
    verdict:
      'This is the tool that turns desoldering from a fiddly two-handed job into point, wait, pull the trigger. Heat and vacuum are in one handpiece with no separate station, and the temperature is adjustable, which matters on boards with heavy copper. It only makes sense if you desolder often; for the odd mistake on a kit, a hand pump and some braid do the same job for a fraction of the money. The listing marks it non-ESD, so take the usual care around static-sensitive parts.',
    roundupNote:
      'For regular repair work. Heat and vacuum in one handpiece, with adjustable temperature. Hard to justify for occasional fixes, hard to give up once you recap boards.',
    inTheBox: ['Hakko FR-301 desoldering tool (see the listing for the nozzle and accessories supplied)'],
    firstSteps:
      'Choose a nozzle a little wider than the lead, set the temperature, and let the tool reach it. Seat the nozzle over the lead, wait until you can move the lead freely, then pull the trigger while circling the nozzle slightly. Empty the chamber and clear the nozzle regularly; a clogged nozzle is the usual reason suction drops.',
    alternatives: [
      {
        slug: 'yihua-948d-i-desoldering-station',
        why: 'The same heat-and-vacuum idea as a station with a pump in the base, if this gun is hard to find.',
      },
      {
        slug: 'yihua-929d-v-desoldering-iron',
        why: 'A heated hand-pumped tool at a fraction of the cost, for occasional many-pin parts.',
      },
      {
        slug: 'engineer-ss-03-solder-sucker',
        why: 'A hand pump, if you desolder a few joints a month.',
      },
    ],
    faqs: [
      {
        question: 'Is a desoldering gun worth it for a hobbyist?',
        answer:
          'Only if you desolder a lot: recapping old equipment, swapping connectors, salvaging parts. For fixing the occasional wrong joint, a hand pump and braid are enough.',
      },
      {
        question: 'Does the Hakko FR-301 need a separate station or compressor?',
        answer:
          'No. It is a portable tool: the heater, the vacuum and the solder chamber are all in the handpiece, and it plugs straight into the wall.',
      },
      {
        question: 'Can a desoldering gun remove surface-mount parts?',
        answer:
          'It is made for through-hole joints. Surface-mount parts are removed with hot air, or with braid and an iron for small ones.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31dNNtc2BiL.jpg',
    imageWidth: 500,
    imageHeight: 375,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0F8Q49WPJ',
    slug: 'yihua-948d-i-desoldering-station',
    title: 'YIHUA 948D-I Desoldering Station',
    fullTitle:
      'YIHUA 948D-I Desoldering Station 110W High Performance ESD-Safe with Temperature Control 716-896°F Adjustable, 3 Pre-set Channels, °C/°F Conversion, Auto Stand-by, Sleep Mode',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best Desoldering Station',
    rank: 115,
    ourScore: 8.7,
    priceTier: '$$$',
    featured: false,
    tagline: 'A vacuum desoldering gun on its own base, for people who desolder every week.',
    excerpt:
      'A 110W desoldering station: a heated gun with a vacuum pump in the base. Seat the nozzle over a lead, pull the trigger, and the molten solder is drawn into a chamber in the gun.',
    bestFor: 'Frequent through-hole repair: recapping, keyboard switches, headers and connectors.',
    pros: [
      'One-handed: heat and suction in the same gun',
      'Adjustable 380–480°C (716–896°F) with 3 preset channels',
      'Four nozzle sizes, 0.8 to 2.0 mm',
      'Sleep and auto standby when the gun is idle',
      'Listed as ESD-safe',
    ],
    cons: [
      'Costs many times what a hand pump does',
      'Through-hole only; not for surface-mount parts',
      'Filters and the solder chamber need regular cleaning',
    ],
    features: [
      '110 W, 110–127 V US plug',
      'PID temperature control, °C/°F',
      '3 preset channels, tiltable display',
      'Solder chamber with replaceable filters',
    ],
    verdict:
      'A desoldering station turns many-pin removals from a two-handed job into point, wait, pull the trigger. The 948D-I puts the vacuum pump in the base and the heater in the gun, holds its temperature under PID control, and ships with four nozzle sizes plus spare filters. If you recap boards, swap keyboard switches or salvage parts most weeks, it earns its price. For an occasional wrong joint, a hand pump and braid are still the better buy.',
    roundupNote:
      'For regular through-hole repair. Heat and vacuum in one gun, a pump in the base, and three temperature presets. Overkill for the odd mistake, a relief for recapping.',
    inTheBox: [
      'Desoldering station with gun (1.0 mm nozzle fitted)',
      'Three extra nozzles: 0.8, 1.2 and 2.0 mm',
      'Spare filters, filter springs and cleaning pins',
      'Solder chamber, gun holder and heat-resistant pad',
    ],
    firstSteps:
      'Choose a nozzle a little wider than the lead and set a preset near the low end of the range. Seat the nozzle over the lead, wait until the solder is fully molten and the lead moves freely, then pull the trigger while circling the nozzle slightly. Empty the chamber and check the filters before they clog.',
    alternatives: [
      {
        slug: 'yihua-929d-v-desoldering-iron',
        why: 'A heated hand-pumped tool at a fraction of the cost, for occasional many-pin parts.',
      },
      {
        slug: 'engineer-ss-03-solder-sucker',
        why: 'A hand pump, if you desolder a few joints a month.',
      },
    ],
    faqs: [
      {
        question: 'Is a desoldering station worth it for a hobbyist?',
        answer:
          'Only if you desolder a lot: recapping old equipment, swapping keyboard switches or connectors, salvaging parts. For fixing the occasional wrong joint, a hand pump and braid are enough.',
      },
      {
        question: 'What temperature does the YIHUA 948D-I reach?',
        answer:
          'The listing gives an adjustable range of 716–896°F (380–480°C), with three channels you can save your usual settings to.',
      },
      {
        question: 'Which nozzle size should I use?',
        answer:
          'One slightly wider than the lead. The 1.0 mm nozzle fitted at the factory suits ordinary resistor and IC legs; the 1.2 and 2.0 mm nozzles are for thicker header, connector and switch pins.',
      },
      {
        question: 'Can it remove surface-mount parts?',
        answer:
          'No. It is made for through-hole joints. Surface-mount parts are removed with hot air, or with braid and an iron for small ones.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51neGZq9kBL._SL500_.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B0B4CB151F',
    slug: 'yihua-948dq-i-fume-extractor',
    title: 'YIHUA 948DQ-I Fume Extractor',
    fullTitle: 'YIHUA 948DQ-I Solder Fume Extractor with Tiltable Angle, Dual-filtering',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best Tilting Fume Extractor',
    rank: 70,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'A filter fan that tilts toward the joint, with a box of spare pads.',
    excerpt:
      'A desk fan with filter pads front and rear, a stand that tilts up to 30° and side fenders that narrow the airflow. The listing puts eight filter pads in the box.',
    bestFor: 'Small benches where the fan has to be aimed at the work.',
    pros: [
      'Stand tilts up to 30° (per listing)',
      'Filter pads on both the front and the rear',
      'Eight filter pads included',
      'Side fenders to cut stray airflow',
    ],
    cons: [
      'Listing gives an effective range of only 10 cm',
      'Listing does not say what the filter pads are made of',
      'Made for 110–127 V outlets only',
    ],
    features: [
      'Front and rear filter pads',
      '30° tilting stand',
      'Two side fenders',
      '5-blade fan, 110–127 V',
    ],
    verdict:
      'The 948DQ-I answers the usual complaint about cheap smoke absorbers: the fan sits flat on the desk while the smoke rises somewhere else. The stand tilts the intake toward the joint and the fenders stop air being pulled in from the sides. The listing is plain about reach, 10 cm in a straight line, so the fan has to sit right next to the board. It does not say what the pads are made of, so judge it as a plume-control fan with a filter, not as a rated filter unit. Eight pads in the box means the filters get changed when they should be.',
    roundupNote:
      'A fan you can aim. The stand tilts 30°, filter pads sit front and rear, and eight pads come in the box. Per the listing it has to sit within 10 cm of the joint.',
    inTheBox: ['948DQ-I fume extractor', '8 filter pads (front and rear)', '2 fenders', 'Tiltable stand'],
    firstSteps:
      "Fit the stand and fenders, then place the fan beside the board with the intake no more than a hand's width from the joint. Tilt it so the plume bends toward the filter as soon as it leaves the joint. Switch it on before the iron touches solder. Swap the pads when they darken or the bench starts to smell of flux again.",
    alternatives: [
      {
        slug: 'kotto-solder-fume-extractor',
        why: 'The simpler fan, if you do not need the tilt or the spare pads.',
      },
      {
        slug: 'kqz-b1-fume-extractor',
        why: 'A hose unit with a HEPA cartridge, if you want particles filtered as well as odour.',
      },
    ],
    faqs: [
      {
        question: 'How close does the YIHUA 948DQ-I need to be?',
        answer:
          'The listing says it works on fumes within 10 cm in a straight line. In practice that means right beside the board, with the stand tilted toward the joint.',
      },
      {
        question: 'How many filters come with the YIHUA 948DQ-I?',
        answer: 'Eight filter pads, per the listing, for the front and the rear of the fan.',
      },
      {
        question: 'What are the fenders for?',
        answer:
          'They are side panels that stop the fan drawing air in from the sides, so more of its pull is directed at the smoke in front of it.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41CKoL7KogL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B00FZPSEY4',
    slug: 'hakko-fa400-smoke-absorber',
    title: 'Hakko FA-400 Smoke Absorber',
    fullTitle: 'Hakko FA400-04 - Smoke Absorber',
    brand: 'Hakko',
    category: 'accessory',
    award: 'Best Bench Smoke Absorber',
    rank: 71,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'The bench absorber with a filter spec you can read.',
    excerpt:
      'A benchtop smoke absorber that works standing up or lying flat. Hakko states what the filters do: the standard carbon filter takes out up to 80 percent of odours, and an optional filter handles particles.',
    bestFor: 'Regular soldering sessions at a fixed bench.',
    pros: [
      'Works upright or laid flat (per listing)',
      'Maker states what the filter removes',
      'Optional high-efficiency particle filter',
      'Filters are easy to replace (per listing)',
    ],
    cons: [
      'The standard filter targets odour, not particles',
      'The particle filter is a separate purchase',
      'Listing gives no airflow or noise figure',
    ],
    features: [
      'Upright or low-profile position',
      'A1001 activated carbon filter',
      'Optional 999-198 high-efficiency filter',
      'Replaceable filters',
    ],
    verdict:
      'Most smoke absorbers promise to remove harmful fumes and leave it there. Hakko gives numbers: the standard A1001 carbon filter absorbs up to 80 percent of odours, and the optional 999-198 filter removes up to 90 percent of airborne particles. That tells you what you are buying, including its limits. Laid flat it sits low beside the board, which is where an absorber catches the most. The listing gives no airflow or noise figure.',
    roundupNote:
      'Hakko states what the filters do: up to 80% of odours with the standard carbon filter, up to 90% of particles with the optional one. Stands up or lies flat beside the board.',
    inTheBox: ['Hakko FA400-04 smoke absorber', 'Carbon filter'],
    firstSteps:
      "Try it lying flat first: the intake ends up level with the board, close to where the smoke starts. Keep it within a hand's width of the joint. If you solder for hours at a time, order the high-efficiency filter with it, since the standard one targets odour. Replace filters when they discolour.",
    alternatives: [
      {
        slug: 'weller-wsa350-smoke-absorber',
        why: 'A bench absorber listed as ESD safe, with a spare filter in the box.',
      },
      {
        slug: 'fumeclear-fc-2001a-fume-extractor',
        why: 'A hose unit with HEPA and carbon, if you want particles filtered as standard.',
      },
    ],
    faqs: [
      {
        question: 'Does the Hakko FA-400 filter particles?',
        answer:
          'With the standard A1001 carbon filter it targets odour: up to 80 percent, per the listing. The optional 999-198 high-efficiency filter is the one rated for particles, up to 90 percent.',
      },
      {
        question: 'Can the Hakko FA-400 lie flat?',
        answer:
          'Yes. The listing describes two positions: vertical, standing up, and low-profile, lying down.',
      },
      {
        question: 'Is a smoke absorber enough on its own?',
        answer:
          'For hobby sessions it keeps the plume out of your face and takes the edge off the smell. It returns the air to the room, so open a window as well when you can.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41pVuWaJkXL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B000EM74SK',
    slug: 'weller-wsa350-smoke-absorber',
    title: 'Weller WSA350 Smoke Absorber',
    fullTitle: 'Weller Genuine 120v Bench Top Smoke Absorber | WSA350',
    brand: 'Weller',
    category: 'accessory',
    award: 'Best ESD-Safe Smoke Absorber',
    rank: 72,
    ourScore: 8.3,
    priceTier: '$$',
    featured: false,
    tagline: 'An ESD-safe bench absorber that ships with a spare filter.',
    excerpt:
      'A 120 V benchtop smoke absorber with a replaceable activated-carbon filter. The listing marks it ESD safe and includes one replacement filter.',
    bestFor: 'Benches where static-sensitive boards are the normal work.',
    pros: [
      'Listed as ESD safe',
      'One replacement filter included (WSA350F)',
      'Fan described as quiet in the listing',
      'Replaceable carbon filter',
    ],
    cons: [
      'Carbon filter only; no particle stage listed',
      'No airflow figure on the listing',
      '120 V only',
    ],
    features: [
      'Activated-carbon filter',
      'ESD safe (per listing)',
      '120 V benchtop unit',
      'Spare WSA350F filter included',
    ],
    verdict:
      'The WSA350 does one thing: a fan pulls the plume through a carbon filter. What sets it apart on the listing is the ESD-safe marking, which matters if the boards on your bench carry static-sensitive chips, and the spare filter in the box. The listing is short. It gives no airflow figure and names no particle filter, so treat it as an odour and plume-control tool like the other carbon units here.',
    roundupNote:
      'Listed as ESD safe, with a spare carbon filter in the box. A plain carbon absorber otherwise: the listing gives no airflow figure and no particle stage.',
    inTheBox: ['Weller WSA350 smoke absorber', 'One replacement filter (WSA350F)'],
    firstSteps:
      'Stand it beside the board, intake facing the joint, as close as the work allows. Turn it on before you start. Write the date on a filter when you fit it; carbon fades gradually, and a date is easier to judge than colour.',
    alternatives: [
      {
        slug: 'hakko-fa400-smoke-absorber',
        why: 'A bench absorber that lies flat and has an optional particle filter.',
      },
      {
        slug: 'kotto-solder-fume-extractor',
        why: 'A basic carbon fan, if ESD-safe housing is not something you need.',
      },
    ],
    faqs: [
      {
        question: 'Is the Weller WSA350 ESD safe?',
        answer:
          'The listing says so. ESD-safe housing matters when the unit sits next to boards with static-sensitive parts.',
      },
      {
        question: 'Does the Weller WSA350 come with a spare filter?',
        answer: 'Yes, per the listing: one replacement WSA350F filter is included.',
      },
      {
        question: 'What does a carbon filter remove from solder smoke?',
        answer:
          'Activated carbon takes up part of the gases and smell in flux smoke. It does little for fine particles; that takes a particle filter such as HEPA.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31ZySamPNsL.jpg',
    imageWidth: 500,
    imageHeight: 333,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0H4H48FXQ',
    slug: 'kqz-b1-fume-extractor',
    title: 'KQZ B1 Fume Extractor',
    fullTitle: 'KQZ B1 Solder Fume Extractor 168m³/h Smoke Absorber with H13 HEPA',
    brand: 'KQZ',
    category: 'accessory',
    award: 'Best Compact Hose Extractor',
    rank: 73,
    ourScore: 8.4,
    priceTier: '$$',
    featured: false,
    tagline: 'A hose and a hood put the suction at the joint.',
    excerpt:
      'A small metal-bodied extractor with a flexible hose and hood. Air passes a pre-filter and then an H13 HEPA and activated-carbon cartridge, per the listing.',
    bestFor: 'Catching smoke at the joint on a bench with little free space.',
    pros: [
      'Hose and hood reach over the work',
      'H13 HEPA and carbon cartridge (per listing)',
      'Five pre-filters included',
      '110–220 V input',
    ],
    cons: [
      'Listing gives no noise figure',
      'Listing gives no capture distance',
      'Costs more than a basic carbon fan',
    ],
    features: [
      '168 m³/h airflow (per listing)',
      '9 mm pre-filter, then H13 HEPA and carbon cartridge',
      '66 mm flexible hose with hood',
      'Metal body, 110–220 V',
    ],
    verdict:
      'Fan-type absorbers wait for smoke to drift to them. A hose unit goes and gets it: the hood sits over the joint and what the iron raises goes straight into the filter. The B1 pairs that with a thick pre-filter and an H13 HEPA and carbon cartridge, so it deals with particles as well as smell. The figures are the seller’s, and the listing leaves out noise and capture distance. As the smaller of the two hose units here, it is the easier one to fit on a crowded bench.',
    roundupNote:
      'The compact hose unit. The hood sits over the joint and the air passes a pre-filter and an H13 HEPA and carbon cartridge, per the listing.',
    inTheBox: ['Fume extractor', '5 pre-filters', 'H13 HEPA filter', 'Hose and hood', 'Power cable and manual'],
    firstSteps:
      'Fit a pre-filter and the main cartridge, attach the hose and hood, and bend the hose so the hood sits just above and behind the joint. The pre-filter catches the sticky flux residue first; change it often and the cartridge behind it lasts longer.',
    alternatives: [
      {
        slug: 'fumeclear-fc-2001a-fume-extractor',
        why: 'The larger hose unit, with three speeds and a stated 15 cm working range.',
      },
      {
        slug: 'yihua-948dq-i-fume-extractor',
        why: 'A tilting filter fan, if you only need the plume pulled aside.',
      },
    ],
    faqs: [
      {
        question: 'What does H13 HEPA mean on a fume extractor?',
        answer:
          'H13 is a HEPA grade for filters that trap nearly all fine particles passing through them. In a solder fume extractor it is the stage that catches the particle part of flux smoke, which a carbon filter alone does not.',
      },
      {
        question: 'Why does a hose extractor catch more than a fan?',
        answer:
          'Capture falls off quickly with distance. A hood on a hose sits a few centimetres from the joint, so the smoke is caught before it spreads.',
      },
      {
        question: 'How often do the filters need changing?',
        answer:
          'The listing gives no interval. Change the pre-filter when it is visibly dirty and the main cartridge when suction drops or the flux smell comes back.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/418wEEX+yiL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0D7ZRX985',
    slug: 'fumeclear-fc-2001a-fume-extractor',
    title: 'FumeClear FC-2001A Fume Extractor',
    fullTitle: 'FumeClear FC-2001A Solder Fume Extractor, 2-in-1 H13 HEPA Activated Carbon',
    brand: 'FumeClear',
    category: 'accessory',
    award: 'Best Filtering Fume Extractor',
    rank: 74,
    ourScore: 8.7,
    priceTier: '$$$',
    featured: false,
    tagline: 'HEPA and carbon in a metal box, for people who solder for hours.',
    excerpt:
      'A desktop extractor with a hose and hood, three speeds and a combined H13 HEPA and activated-carbon filter. The listing gives airflow of 120–180 m³/h and a working range of 15 cm.',
    bestFor: 'Long or frequent sessions, and rooms you cannot air out.',
    pros: [
      'H13 HEPA plus activated carbon (per listing)',
      'Three speeds, 120–180 m³/h',
      'Stated working range of 15 cm',
      'Metal housing, 100–240 V',
    ],
    cons: [
      'The most expensive unit on this list',
      'Takes more desk space than a fan',
      'Replacement main filters are a running cost',
    ],
    features: [
      '2-in-1 H13 HEPA and carbon main filter',
      '5 pre-filters included',
      'Semi-rigid hose with hood',
      '3-speed brushless motor',
    ],
    verdict:
      'This is the unit on the list that filters solder smoke instead of mostly moving it. A carbon fan pulls the plume aside and takes some of the smell out. The FC-2001A draws it through a hood, a pre-filter and a combined H13 HEPA and carbon filter inside a closed metal housing. The listing backs that with figures: 120–180 m³/h over three speeds, a 15 cm working range, and carbon with a stated iodine value. It costs several times what a fan does and the filters are a running cost, so it suits people who solder often or for long stretches. For a kit a month, a fan and an open window still do the job.',
    roundupNote:
      'The one that filters instead of mostly moving smoke: hood, pre-filter, then H13 HEPA and carbon in a metal housing. Three speeds and a 15 cm working range, per the listing.',
    inTheBox: ['FC-2001A fume extractor', '5 pre-filters', '2-in-1 main filter', 'Hose and hood', 'Power cord and manual'],
    firstSteps:
      'Set the unit at the back of the bench and bring the hood to within 15 cm of the joint, behind it, so the smoke is pulled away from you. Start on the lowest speed that visibly bends the plume into the hood. Replace pre-filters as they load up; they protect the main filter.',
    alternatives: [
      {
        slug: 'kqz-b1-fume-extractor',
        why: 'A smaller hose unit with an H13 cartridge, taking less desk space.',
      },
      {
        slug: 'hakko-fa400-smoke-absorber',
        why: 'A bench absorber, if odour control beside the board is enough.',
      },
    ],
    faqs: [
      {
        question: 'Is a HEPA fume extractor worth it for hobby soldering?',
        answer:
          'For a few short sessions a month, a carbon fan and an open window are enough. A HEPA unit makes sense when you solder for hours, solder most days, or work in a room with no good way to ventilate.',
      },
      {
        question: 'What airflow does the FumeClear FC-2001A have?',
        answer: 'The listing gives 120–180 m³/h, roughly 70–106 CFM, across three speed settings.',
      },
      {
        question: 'Does a filtering extractor replace ventilation?',
        answer:
          'It cleans the air it draws in and returns it to the room. Fresh air is still worth having, so open a window when you can.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41NY6Ob0BTL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B01LJO45W4',
    slug: 'stickvise-pcb-vise',
    title: 'Stickvise PCB Vise',
    fullTitle: 'Stickvise PCB Vise with Standard Nylon Jaws Grey',
    brand: 'Stickvise',
    category: 'accessory',
    award: 'Best PCB Vise',
    rank: 75,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'Holds the board flat on the desk, so your hands can rest.',
    excerpt:
      'A low-profile vise that grips a circuit board by its edges and keeps it flat at table level. Nylon jaws are standard, and the maker sells heat-proof and aluminium jaws for it.',
    bestFor: 'Surface-mount soldering, rework and probing on a flat board.',
    pros: [
      'Board sits flat at table level',
      'Low profile, so wrists rest on the desk',
      'Jaws can be swapped or 3D-printed',
      'Heat-proof PTFE jaws available',
    ],
    cons: [
      'Does not hold wires or loose parts',
      'Board has to be re-clamped to turn it over',
      'Standard jaws are nylon, not heat-proof',
    ],
    features: [
      'Low-profile PCB vise',
      'Standard nylon jaws',
      'Optional PTFE and aluminium jaws',
      'Optional PartLift for through-hole parts',
    ],
    verdict:
      'Most holders lift the board into the air. For surface-mount work that is the wrong place: you want the board flat and your wrists on the desk, and that is all the Stickvise does. Two jaws grip the board edges and the whole thing sits low on the table. It is a single-purpose tool. It will not hold a wire or turn a board over, so it sits next to a set of helping hands instead of replacing them. The standard jaws are nylon; the maker sells PTFE jaws for work that puts heat near the board edge.',
    roundupNote:
      'For surface-mount work. It holds the board flat at desk height so your wrists can rest, and does nothing else. Pair it with helping hands for wires.',
    inTheBox: ['One assembled Stickvise', 'Standard nylon jaws'],
    firstSteps:
      "Open the jaws to the board width and clamp the board by two opposite edges. Keep the iron away from the nylon jaws; if you often work close to the board edge, fit the PTFE jaws. For through-hole parts soldered upside down, the maker's PartLift accessory supports them from below.",
    alternatives: [
      {
        slug: 'hakko-omnivise-pcb-holder',
        why: 'A raised, ESD-safe board holder with adjustable height.',
      },
      {
        slug: 'kaisiking-helping-hands-magnifier',
        why: 'Flexible arms and a magnifier, for wires and odd-shaped parts.',
      },
    ],
    faqs: [
      {
        question: 'What is a Stickvise used for?',
        answer:
          'Holding a circuit board flat on the desk for soldering, rework, probing and testing. It is most useful for surface-mount parts, where a steady hand matters more than reaching both sides.',
      },
      {
        question: 'Can the Stickvise jaws take heat?',
        answer:
          'The standard jaws are nylon. The maker sells a high-temperature PTFE jaw set for work that puts heat near the jaws.',
      },
      {
        question: 'Does a PCB vise replace helping hands?',
        answer:
          'No. A vise holds boards; helping hands hold wires, connectors and loose parts. Many benches have both.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31MrDDe5pjL.jpg',
    imageWidth: 500,
    imageHeight: 307,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B000B61IHW',
    slug: 'hakko-omnivise-pcb-holder',
    title: 'Hakko Omnivise PCB Holder',
    fullTitle: 'Hakko C1390C#2',
    brand: 'Hakko',
    category: 'accessory',
    award: 'Best Board Holder for Rework',
    rank: 76,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'Holds a board level, at five heights, with padded ESD-safe jaws.',
    excerpt:
      'A board holder built to keep printed circuit boards level during rework. The listing gives five height settings, 360° use, padded jaws and ESD-safe construction.',
    bestFor: 'Rework and repair on boards that must stay level.',
    pros: [
      'Holds boards level (per listing)',
      'Five height settings',
      'Padded jaws protect board edges',
      'ESD safe',
    ],
    cons: [
      'The listing title is only a part number',
      'No board size given in figures',
      'Does not hold wires',
    ],
    features: [
      'Level board holder for rework',
      'Five height settings, 360° use',
      'Padded jaws',
      'ESD-safe construction',
    ],
    verdict:
      'The Omnivise is a rework tool. Hakko designed it to hold a board level while you work on it, with padded jaws that protect the edges and ESD-safe materials. Five height settings let you set the board low for soldering or higher for access underneath. The Amazon listing is thin: the title is just the part number C1390C, it asks buyers to read the full description before ordering, and it says the vise takes any board size without giving a figure. Read it through before you buy.',
    roundupNote:
      'A rework holder from Hakko: board held level, five heights, padded ESD-safe jaws. The listing is sparse, so read the description before ordering.',
    inTheBox: ['Hakko C1390C Omnivise (see the listing for exact contents)'],
    firstSteps:
      'Set the height first, then clamp the board by two opposite edges with just enough pressure to stop it moving. Keep the board level when working with hot air or liquid flux, so nothing runs or slides.',
    alternatives: [
      {
        slug: 'stickvise-pcb-vise',
        why: 'A low vise that keeps the board flat on the desk.',
      },
      {
        slug: 'noah-rotating-pcb-holder',
        why: 'A rotating frame, if you flip through-hole boards often.',
      },
    ],
    faqs: [
      {
        question: 'What is the Hakko Omnivise?',
        answer:
          'A circuit board holder, part number C1390C. Per the listing it holds boards level for rework, adjusts to five heights and is ESD safe with padded jaws.',
      },
      {
        question: 'What size boards does the Omnivise hold?',
        answer:
          'The listing says it can accommodate any board size and gives no measurements. If your boards are unusually large or small, check the description and the questions on the listing first.',
      },
      {
        question: 'Why does an ESD-safe holder matter?',
        answer:
          'A holder touches the board the whole time you work. ESD-safe materials are made so they do not build up a static charge that could discharge into sensitive parts.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/316mHC1aQkL.jpg',
    imageWidth: 500,
    imageHeight: 375,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B07MDKXNPC',
    slug: 'kotto-four-arm-helping-hands',
    title: 'KOTTO Four-Arm Helping Hands',
    fullTitle: 'KOTTO Helping Hands Soldering, Third Hand Soldering Tool PCB Holder 4 Arms',
    brand: 'KOTTO',
    category: 'accessory',
    award: 'Best Four-Arm Helping Hands',
    rank: 77,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Four gooseneck arms on a weighted base, and nothing else to adjust.',
    excerpt:
      'Four bendable metal arms with rotating stainless steel alligator clips, on a weighted base with rubber feet. No magnifier and no lamp.',
    bestFor: 'Wire splices, connectors and small boards.',
    pros: [
      'Four flexible metal gooseneck arms',
      'Clips rotate 360° (per listing)',
      'Weighted base with anti-slip rubber feet',
      'Stainless steel clips',
    ],
    cons: [
      'No magnifier or light',
      'Bare metal jaws can mark a board',
      'Listing gives no arm length or base size',
    ],
    features: [
      'Four gooseneck arms',
      'Rotating stainless steel alligator clips',
      'Weighted steel base',
      'Anti-slip rubber feet',
    ],
    verdict:
      'This is helping hands reduced to the useful part: four arms, four clips, a heavy base. Two arms hold a board while the other two hold the wire or connector going onto it, which a two-clip stand cannot do. There is no magnifier, so it suits wire and connector work and larger through-hole boards more than fine-pitch parts. The clips are bare stainless steel; sleeve them with heat-shrink before gripping a board you care about.',
    roundupNote:
      'Four arms, four clips, a heavy base. Two arms hold the board and two hold what goes onto it. No magnifier, and the bare clips want sleeving.',
    inTheBox: ['Weighted base with four gooseneck arms', 'Four alligator clips'],
    firstSteps:
      'Bend the arms into position before clipping anything, then make small corrections at the clips. Hold wires about 2 cm from the joint so the clips do not pull heat away. Keep the work over the base, not out to one side.',
    alternatives: [
      {
        slug: 'kaisiking-helping-hands-magnifier',
        why: 'The same idea with a magnifier added.',
      },
      {
        slug: 'noevsbig-dual-clamp-helping-hands',
        why: 'Arms that lock with screws, if gooseneck arms drift on you.',
      },
    ],
    faqs: [
      {
        question: 'Are four arms better than two?',
        answer:
          'For board work, yes. Two arms can hold a board or two wires. Four can hold the board and the wire or part being soldered to it at the same time.',
      },
      {
        question: 'Do helping hands need a magnifier?',
        answer:
          'Not for wires, connectors and ordinary through-hole joints, where good light is enough. A magnifier earns its place on fine or surface-mount work.',
      },
      {
        question: 'How do I stop the clips marking a board?',
        answer:
          'Slide heat-shrink or silicone tubing over the jaws, and clamp on the board edge instead of across components.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/418btSMjrDL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0CY4DRHWK',
    slug: 'noah-rotating-pcb-holder',
    title: 'Noah Rotating PCB Holder',
    fullTitle:
      'Noah Adjustable PCB Holder Circuit Board Clamp Rotating Holder Tool for Soldering Desoldering, Soldering Repair Tool 360 Degree Rotation',
    brand: 'Noah',
    category: 'accessory',
    award: 'Best Rotating PCB Frame',
    rank: 78,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: 'Clamp a board once, then flip it as often as you need.',
    excerpt:
      'A metal frame that clamps a circuit board by its edges and rotates through 360°, so both sides can be reached without unclamping. The listing gives a maximum board size of 20 × 14 cm.',
    bestFor: 'Through-hole kits and boards you turn over many times.',
    pros: [
      'Board rotates 360° in the frame',
      'Takes boards up to 20 × 14 cm (per listing)',
      'Metal base with four anti-slip feet',
      'One year of seller support stated',
    ],
    cons: [
      'Holds boards only, not wires',
      'No magnifier or light',
      'Board sits raised, so hands have no rest for fine work',
    ],
    features: [
      'Adjustable clamp frame',
      '360° rotation',
      'Maximum board 20 × 14 cm',
      'Metal base, four anti-slip feet',
    ],
    verdict:
      'Building a through-hole kit means turning the board over again and again: parts in from the top, solder from the bottom, check, repeat. A rotating frame turns that into a flick of the wrist. Clamp the board by its edges once and it spins to whichever side you need. The listing gives the limit as 20 × 14 cm, larger than a typical kit board. It holds boards and nothing else, so wires and connectors still need clips.',
    roundupNote:
      'For through-hole kits. Clamp the board once and spin it to either side. Takes boards up to 20 × 14 cm, per the listing. Boards only; wires still need clips.',
    inTheBox: ['Noah NH-11E PCB holder'],
    firstSteps:
      'Set the frame width to the board, tighten the clamps on two opposite edges, and check the board can spin without hitting the base. Fit the lowest parts first so they stay put when you flip the board.',
    alternatives: [
      {
        slug: 'stickvise-pcb-vise',
        why: 'A low vise that keeps the board flat, for surface-mount work.',
      },
      {
        slug: 'kotto-four-arm-helping-hands',
        why: 'Four flexible arms, if you hold wires as often as boards.',
      },
    ],
    faqs: [
      {
        question: 'What size board fits this PCB holder?',
        answer: 'Boards up to 20 × 14 cm, per the listing.',
      },
      {
        question: 'Is a PCB frame better than helping hands?',
        answer:
          'For boards you flip repeatedly, yes: the board stays clamped and turns in place. For wires and loose parts, helping hands are the right tool.',
      },
      {
        question: 'Can I use a rotating PCB holder for surface-mount work?',
        answer:
          'You can, but a board raised in a frame gives your hands nothing to rest on. For fine surface-mount parts, a low vise that keeps the board flat on the desk is steadier.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31Z8OoNJR5L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0FGTBKRN6',
    slug: 'noevsbig-dual-clamp-helping-hands',
    title: 'NOEVSBIG Dual-Clamp Helping Hands',
    fullTitle:
      'Helping Hands Clamp Metal, Adjustable Third Hand Soldering Holder Stand For Electronics, Hobby DIY, Craft, Jewelry, PCB Repair Solder Aid Station (Yellowblack, small)',
    brand: 'NOEVSBIG',
    category: 'accessory',
    award: 'Best Compact Clamp Stand',
    rank: 79,
    ourScore: 8.2,
    priceTier: '$',
    featured: false,
    tagline: 'Two quick-release clamps on arms that lock with screws.',
    excerpt:
      'A small stand with two rubber-jawed clamps: one for the board, one for the wire. The arms lock with screws instead of relying on friction, and the iron base measures 3.94 inches square.',
    bestFor: 'Soldering a wire to a board on a crowded bench.',
    pros: [
      'Arms lock with screws and hold position (per listing)',
      'Quick-release clamps',
      'Rubber-coated jaws',
      'Small footprint: 3.94 × 3.94 in base',
    ],
    cons: [
      'Only two clamps',
      'No magnifier or light',
      'Listing gives no jaw opening or arm reach',
    ],
    features: [
      'Two quick-release clamps',
      'Screw-locked arms',
      'Rubber-coated jaws',
      '3.94 × 3.94 in iron base with non-slip pad',
    ],
    verdict:
      'The usual complaint about helping hands is drift: you set an arm, let go, and it sags. This stand uses screw-locked joints, so an arm stays where you tighten it. The two clamps open with a press and have rubber-coated jaws, which is kinder to a board than bare alligator clips. Two clamps is the limit, enough for a board and a wire or for two wires. The listing is long on claims and short on measurements: the base size is given, the jaw opening is not.',
    roundupNote:
      'Screw-locked arms that stay where you set them, and two rubber-jawed quick-release clamps. Small base, two clamps only.',
    inTheBox: ['Helping hands clamp stand'],
    firstSteps:
      'Loosen a joint, set the arm, then tighten it; do not force a locked arm. Put the board in one clamp and the wire in the other so the wire rests on the pad without you holding it.',
    alternatives: [
      {
        slug: 'kotto-four-arm-helping-hands',
        why: 'Four arms instead of two, on gooseneck stems.',
      },
      {
        slug: 'neiko-01902-helping-hand',
        why: 'The basic two-clip stand, with a magnifier.',
      },
    ],
    faqs: [
      {
        question: 'Why do helping hands arms sag?',
        answer:
          'Gooseneck and ball-joint arms hold by friction, which gives way under weight or with wear. Arms with screw-locked joints stay put until you loosen them.',
      },
      {
        question: 'Are rubber jaws better than alligator clips?',
        answer:
          'For boards, usually. Rubber-coated jaws grip without scratching, where bare metal teeth can mark a board edge or nick insulation.',
      },
      {
        question: 'Is a two-clamp stand enough?',
        answer:
          'For joining a wire to a board or two wires to each other, yes. For a board plus several loose parts, four arms are easier.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/415DtTyRaRL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B000P42O3C',
    slug: 'neiko-01902-helping-hand',
    title: 'NEIKO 01902 Helping Hand',
    fullTitle:
      'NEIKO 01902 Adjustable Helping Hand with Magnifying Glass, Third Hand Solder Aid, Soldering Wire Station Stand with Dual Alligator Clips and a Heavy Base',
    brand: 'NEIKO',
    category: 'accessory',
    award: 'Best Budget Helping Hand',
    rank: 80,
    ourScore: 8.0,
    priceTier: '$',
    featured: false,
    tagline: 'The classic: two clips, a 2x lens and a cast-iron base.',
    excerpt:
      'The original pattern of helping hand: two alligator clips and a 2x magnifying glass on ball joints, mounted on a cast-iron base.',
    bestFor: 'Joining two wires, or a first holder for very little money.',
    pros: [
      'Two alligator clips on adjustable ball joints',
      '2x magnifying glass included',
      'Cast-iron base',
      'Small footprint',
    ],
    cons: [
      'Only two clips: a board or two wires, not both',
      'Magnifier is 2x, low for fine work',
      'Bare metal clips can mark a board',
    ],
    features: [
      'Dual alligator clips',
      '2x magnifying glass on an adjustable arm',
      'Ball-joint adjustment',
      'Cast-iron base',
    ],
    verdict:
      'This is the design most people picture when they hear "helping hands": a bar with a clip at each end, a small lens, a heavy base. For joining two wires it is exactly right, since each clip holds one wire and the joint sits between them. It runs out of hands quickly on board work, where you want to hold the board and the part. Buy it as a cheap first holder or as a second stand for wire work, and move to a four-arm stand or a PCB holder when boards become the main job.',
    roundupNote:
      'The classic two-clip stand with a 2x lens and a cast-iron base. Right for joining two wires; short of hands for board work.',
    inTheBox: ['NEIKO 01902 helping hand with magnifying glass', 'Two alligator clips'],
    firstSteps:
      'Tighten the ball joints firmly; loose joints are why these stands droop. Clip each wire about 2 cm back from the joint. Swing the magnifier out of the way when you do not need it, so the iron does not touch the lens.',
    alternatives: [
      {
        slug: 'kotto-four-arm-helping-hands',
        why: 'Four arms, for holding a board and a part together.',
      },
      {
        slug: 'kaisiking-helping-hands-magnifier',
        why: 'Four arms plus a larger magnifier, as a main holder.',
      },
    ],
    faqs: [
      {
        question: 'Is a cheap helping hand good enough?',
        answer:
          'For wire-to-wire joints and the odd small board, yes. Its limit is the number of clips, not the price: two clips cannot hold a board and a part at once.',
      },
      {
        question: 'How strong is the magnifier on the NEIKO 01902?',
        answer:
          '2x, per the listing. Enough to check a through-hole joint; fine surface-mount work needs more.',
      },
      {
        question: 'Can it hold a circuit board?',
        answer:
          'A small one, by its edges, between the two clips. For boards you flip often, a rotating PCB frame is easier.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/411IuJgsIEL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B08G4Y6C65',
    slug: 'tomlov-dm9-digital-microscope',
    title: 'TOMLOV DM9 Digital Microscope',
    fullTitle: 'TOMLOV DM9 7" Digital Coin Microscope 1200X, Soldering Scope for Adults',
    brand: 'TOMLOV',
    category: 'accessory',
    award: 'Best First Soldering Microscope',
    rank: 81,
    ourScore: 8.8,
    priceTier: '$$',
    featured: false,
    tagline: 'A 7-inch screen on a metal stand: the simple way to see a solder joint.',
    excerpt:
      'A digital microscope with its own 7-inch screen, a metal base and an 8.5-inch metal stand. Per the listing it runs up to 3 hours on a charge and saves photos and video to the included card.',
    bestFor: 'Inspecting joints and a first try at surface-mount work.',
    pros: [
      'Built-in 7-inch LCD, no computer needed',
      'Metal base and 8.5 in metal stand',
      '8 LEDs plus two gooseneck side lights',
      '16 GB card included for photos and video',
    ],
    cons: [
      'Sold mainly as a coin microscope',
      'Listing gives no working distance under the lens',
      'Listing does not say how the 1200X figure is measured',
    ],
    features: [
      '7-inch LCD screen',
      '12 MP photos, 1080P video',
      'Metal base, 8.5 in adjustable stand',
      'Up to 3 hours per charge (per listing)',
    ],
    verdict:
      'A digital microscope answers the beginner\'s most common question, "is that joint good?", by putting the joint on a screen. The DM9 is the plain version of the idea: a camera on a height-adjustable metal stand, a 7-inch screen above it, lights around the lens and two more on goosenecks for the shadows. It is sold first as a coin microscope; the listing mentions PCB inspection and micro soldering as further uses. That shows in what is missing: no figure for the gap between lens and board, which decides whether an iron fits underneath. For inspection that does not matter. For soldering under it, raise the stand as far as focus allows and work at the low end of the magnification.',
    roundupNote:
      'The plain screen microscope: camera on a metal stand, 7-inch screen, light from three directions. Strong for inspecting joints. The listing gives no working distance for soldering under it.',
    inTheBox: [
      'DM9 microscope with 7-inch screen',
      'Metal base and metal stand',
      'USB cable and wired remote',
      'Light barrier',
      '16 GB micro SD card',
    ],
    firstSteps:
      'Charge it, fit the stand, and start with the lens raised high: more distance gives a wider view and more room for tools. Set the focus, then bring the gooseneck lights in low from the sides so joints show their shape instead of glare. Use the remote to take photos so the picture does not shake.',
    alternatives: [
      {
        slug: 'andonstar-ad246s-m-hdmi-microscope',
        why: 'A lens listed for soldering, a boom arm and HDMI output.',
      },
      {
        slug: 'yoctosun-head-magnifier',
        why: 'Head-worn lenses, if a little magnification while you solder is all you need.',
      },
    ],
    faqs: [
      {
        question: 'Can you solder under the TOMLOV DM9?',
        answer:
          'The listing mentions micro soldering but gives no working distance. With the stand raised there is room for small tools. It is at its best for inspecting joints after soldering.',
      },
      {
        question: 'Does the TOMLOV DM9 need a computer?',
        answer:
          'No. It has its own 7-inch screen and battery. Per the listing it can also connect to a Windows or Mac computer for a larger view.',
      },
      {
        question: 'What does 1200X mean on a digital microscope?',
        answer:
          'It is the seller\'s maximum figure, and the listing does not say how it is measured. For soldering you work at the low end of the range, where the whole part and the iron tip fit in view.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41qbX+uPZ4L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B09VPPS96M',
    slug: 'andonstar-ad246s-m-hdmi-microscope',
    title: 'Andonstar AD246S-M HDMI Microscope',
    fullTitle: 'Andonstar AD246S-M 3 Lens 2160P HDMI Digital Microscope 2000x for Adults',
    brand: 'Andonstar',
    category: 'accessory',
    award: 'Best Microscope for Soldering Under',
    rank: 82,
    ourScore: 8.7,
    priceTier: '$$$',
    featured: false,
    tagline: 'A lens made for soldering, on a boom arm, with HDMI out.',
    excerpt:
      'A 7-inch digital microscope with three swappable lenses. One of them, Lens L, is listed for soldering and repair at 15–60x on the built-in screen. The boom-arm stand adjusts front to back and side to side.',
    bestFor: 'Surface-mount soldering and board repair under magnification.',
    pros: [
      'Lens L is listed for soldering and repair',
      'Boom-arm stand, 7 × 7.8 × 13 in, adjustable',
      'HDMI output to a monitor',
      '32 GB card, remote and cables included',
    ],
    cons: [
      'Lenses are swapped by undoing screws',
      'Measurement software is listed for Windows PCs',
      'More parts and setup than a fixed-lens scope',
    ],
    features: [
      'Three lenses: L (soldering), A (coins), D (slides)',
      '7-inch LCD, 2160P video recording',
      'HDMI and USB output',
      '8-level LED lighting',
    ],
    verdict:
      'The headline says 2000x, and the useful number is much smaller. Andonstar\'s own listing breaks it down: the soldering lens gives 15–60x on the built-in screen, and the 2000x figure belongs to the slide lens on a 28-inch monitor with digital zoom. 15–60x is the right range for solder work, and it counts in the listing\'s favour that it says so. The stand matters as much as the optics: a boom arm that moves front to back and side to side lets you slide a board under the lens and still reach it with an iron. HDMI output puts the picture on a monitor at eye level. Swapping lenses means undoing screws, so expect to fit Lens L and leave it there.',
    roundupNote:
      'Three lenses, one of them listed for soldering at 15–60x on the built-in screen. Boom-arm stand and HDMI out. The 2000x in the title belongs to the slide lens on a big monitor.',
    inTheBox: [
      'Microscope with 7-inch screen',
      'Lenses A, D and L',
      'Boom-arm stand',
      'HDMI, USB and switch cables',
      '32 GB micro SD card and remote',
      'Slide holder, 5 prepared slides, tweezers',
    ],
    firstSteps:
      'Fit Lens L before anything else. Set the arm so the lens sits over the middle of your mat, focus on a board, then check that your iron reaches the joint without touching the lens. If you have a spare monitor, connect HDMI and place it straight ahead: looking forward is easier on the neck than looking down at the small screen.',
    alternatives: [
      {
        slug: 'tomlov-dm9-digital-microscope',
        why: 'A simpler fixed-lens scope, mainly for inspection.',
      },
      {
        slug: 'amscope-se400x-stereo-microscope',
        why: 'An optical stereo view with depth, and no screen.',
      },
    ],
    faqs: [
      {
        question: 'What magnification do you need for soldering?',
        answer:
          'Low. Andonstar lists its soldering lens at 15–60x on the built-in screen. In that range a whole chip and the iron tip fit in view.',
      },
      {
        question: 'Can the Andonstar AD246S-M connect to a monitor?',
        answer: 'Yes, by HDMI, and to a Windows PC by USB, per the listing.',
      },
      {
        question: 'What are the three lenses for?',
        answer:
          'Per the listing: Lens L for soldering and repair, Lens A for whole coins and larger objects, Lens D for biological slides.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51Ho4Ggo2oL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0056X4RRS',
    slug: 'amscope-se400x-stereo-microscope',
    title: 'AmScope SE400X Stereo Microscope',
    fullTitle: 'AmScope SE400X Professional Binocular Stereo Microscope, WF5x and WF10x',
    brand: 'AmScope',
    category: 'accessory',
    award: 'Best Optical Stereo Microscope',
    rank: 83,
    ourScore: 8.6,
    priceTier: '$$$',
    featured: false,
    tagline: 'Two eyepieces, real depth, and 9 inches of room under the lens.',
    excerpt:
      'A binocular stereo microscope on a boom-arm stand with 5x and 10x magnification and a 9-inch working distance, per the listing. You look through eyepieces; there is no screen.',
    bestFor: 'Regular fine-pitch soldering, where judging height matters.',
    pros: [
      'Optical stereo view: depth, and no screen delay',
      '9-inch working distance (per listing)',
      '5x and 10x widefield magnification',
      'Boom-arm stand and side light included',
    ],
    cons: [
      'No screen, photos or video',
      'The listing is very short and repeats itself',
      'Fixed 5x and 10x, no zoom',
    ],
    features: [
      'Binocular stereo head',
      'WF5x and WF10x',
      '9-inch working distance',
      'Boom-arm stand with side light',
    ],
    verdict:
      'A screen microscope shows a flat picture. A stereo microscope gives each eye its own view, so you can see how high the iron tip is above the pad, and that is the hard part of soldering small parts. The SE400X keeps magnification low, 5x and 10x, and leaves 9 inches between lens and board, enough for an iron, tweezers and your hands. The Amazon listing is thin: six bullet points, three of them the same line. What it does state is what matters for this job. There is no camera, so this is a tool for working, not for recording.',
    roundupNote:
      'Optical, with two eyepieces: you see depth, and nothing is delayed by a screen. 5x and 10x, with a 9-inch working distance per the listing. No camera.',
    inTheBox: ['AmScope SE400X microscope with boom-arm stand (see the listing for eyepieces and accessories supplied)'],
    firstSteps:
      'Adjust the eyepieces until the two circles merge into one. Start at 5x. Bring the side light in low so joints cast a little shadow, which makes their shape easier to read. Rest your wrists on the bench and move the board, not the microscope.',
    alternatives: [
      {
        slug: 'andonstar-ad246s-m-hdmi-microscope',
        why: 'A screen microscope with a soldering lens and HDMI, if you want to record or share the view.',
      },
      {
        slug: 'yoctosun-head-magnifier',
        why: 'Head-worn lenses up to 3.5x, for far less money.',
      },
    ],
    faqs: [
      {
        question: 'Is a stereo microscope better than a digital one for soldering?',
        answer:
          'For working under it, usually. Two eyepieces give depth, and the view is live. A digital microscope is better for showing, recording and inspecting.',
      },
      {
        question: 'What is working distance?',
        answer:
          'The gap between the lens and the board when the image is in focus. It decides whether an iron and tweezers fit underneath. This model lists 9 inches.',
      },
      {
        question: 'Is 10x enough for surface-mount soldering?',
        answer:
          'For most hobby parts, yes. Low magnification keeps the whole part, its pads and the iron tip in view at once.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41pkRnqTLRL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B07T4KPYN2',
    slug: 'yoctosun-head-magnifier',
    title: 'YOCTOSUN Head Magnifier',
    fullTitle: 'YOCTOSUN Magnifying Glass with Light, LED Head Magnifier 5 Lenses 1.0X-3.5X',
    brand: 'YOCTOSUN',
    category: 'accessory',
    award: 'Best Head Magnifier',
    rank: 84,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'Five clip-in lenses and a light that go wherever you look.',
    excerpt:
      'A rechargeable head-worn magnifier with five interchangeable acrylic lenses from 1.0x to 3.5x and a two-level LED light. Wear it as glasses or with the included headband.',
    bestFor: 'Through-hole kits and joint checks, hands free.',
    pros: [
      'Five lenses: 1.0x, 1.5x, 2.0x, 2.5x, 3.5x',
      'Rechargeable by USB',
      'Glasses frame or headband',
      'The light points where you look',
    ],
    cons: [
      'Acrylic lenses, not glass',
      'Stronger lenses focus closer, so your face nears the iron',
      'USB charger not included',
    ],
    features: [
      '5 interchangeable lenses, 1.0x–3.5x',
      'LED light with two brightness levels',
      'Built-in rechargeable battery',
      'Head strap included',
    ],
    verdict:
      'For through-hole kits you do not need a microscope. You need the joint a little bigger and well lit, and you need both hands. A head magnifier does that for little money: the lens and the light move with your head, and nothing stands on the bench between you and the board. The listing itself suggests the 3.5x lens for soldering. Higher power means a shorter focus distance, so start with a lower lens and see whether it is enough. The lenses are acrylic, which keeps the weight down; the listing calls them scratch-resistant.',
    roundupNote:
      'For through-hole kits: five lenses from 1.0x to 3.5x and a light, worn on your head. Both hands stay free and nothing stands on the bench.',
    inTheBox: ['Head magnifier frame with LED light', '5 lenses', 'Head strap', 'USB charging cable'],
    firstSteps:
      'Charge it, then try the 1.5x or 2.0x lens first. Hold a board where the joint looks sharp and note the distance: that is where your head will be while you solder. Move up a lens only if you cannot see the joint clearly. The lens is not eye protection; keep your safety glasses for clipping leads.',
    alternatives: [
      {
        slug: 'brightech-lightview-pro-magnifying-lamp',
        why: 'A lamp magnifier on an arm, if you would rather wear nothing on your head.',
      },
      {
        slug: 'tomlov-dm9-digital-microscope',
        why: 'A screen microscope, for inspecting joints at higher magnification.',
      },
    ],
    faqs: [
      {
        question: 'What magnification is best for soldering with a head magnifier?',
        answer:
          'Start at 1.5x to 2.0x for through-hole work. The listing suggests 3.5x for soldering, but stronger lenses focus closer to your face, so use the lowest power that shows the joint clearly.',
      },
      {
        question: 'Is a head magnifier enough for surface-mount work?',
        answer:
          'For larger parts such as 1206 resistors and SOIC chips, 2.5x to 3.5x is workable. For fine pitch, a microscope is easier.',
      },
      {
        question: 'How is the YOCTOSUN head magnifier powered?',
        answer:
          'By a built-in rechargeable lithium battery, charged with the included USB cable. A USB charger is not included.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41ENCf3a4TL.jpg',
    imageWidth: 750,
    imageHeight: 750,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B016LTTS8S',
    slug: 'brightech-lightview-pro-magnifying-lamp',
    title: 'Brightech LightView PRO Magnifying Lamp',
    fullTitle: 'Brightech LightView PRO Magnifying Desk Lamp, 2.25x Light Magnifier',
    brand: 'Brightech',
    category: 'accessory',
    award: 'Best Magnifying Lamp',
    rank: 85,
    ourScore: 8.4,
    priceTier: '$$',
    featured: false,
    tagline: 'A glass lens with a modest, believable 2.25x and its own light.',
    excerpt:
      'A clamp-on LED lamp with a 5-diopter (2.25x) optical glass lens on a swing arm. The listing says items stay in focus 8 inches away, which leaves room to work underneath.',
    bestFor: 'Through-hole soldering and general bench light.',
    pros: [
      'Real glass lens, 2.25x (5 diopter)',
      'Focus about 8 in from the lens (per listing)',
      'Clamp and swing arm keep the bench clear',
      '3-year warranty stated',
    ],
    cons: [
      '2.25x is too little for fine-pitch parts',
      'Needs a bench edge to clamp to',
      'Corded, 110 V',
    ],
    features: [
      '5-diopter (2.25x) optical glass lens',
      'LED light',
      'Swing arm with desk clamp',
      '3-year limited warranty',
    ],
    verdict:
      'Lamp magnifiers on Amazon are full of 10x, 15x and 30x claims on lenses the size of a saucer. A lens with real 10x power would have to sit a couple of centimetres from the work. Brightech states 2.25x, five diopters, with focus about 8 inches away, and those numbers agree with each other. That is why it is on this list. At 2.25x you see a through-hole joint comfortably with both eyes, in good light, with space for the iron. The lens is glass, and the listing says it resists scratching, warping and yellowing. It will not get you through fine-pitch surface-mount work.',
    roundupNote:
      'A glass lens at an honest 2.25x, focusing about 8 inches away, with LED light on a clamp arm. Right for through-hole work; too little for fine pitch.',
    inTheBox: ['Magnifying lamp with swing arm', 'Desk clamp'],
    firstSteps:
      'Clamp it at the back of the bench and swing the lens over the work, about 8 inches above the board. Look through with both eyes from a comfortable sitting position, and move the lens, not your neck. Swing it aside when you use hot air, so the lens does not sit in the heat.',
    alternatives: [
      {
        slug: 'yoctosun-head-magnifier',
        why: 'Head-worn lenses up to 3.5x that take no bench space.',
      },
      {
        slug: 'tomlov-dm9-digital-microscope',
        why: 'A screen microscope, when 2.25x is not enough.',
      },
    ],
    faqs: [
      {
        question: 'Is 2.25x enough for soldering?',
        answer:
          'For through-hole joints and wires, yes: it enlarges the joint while you keep both eyes and a wide view. For small surface-mount parts you will want more.',
      },
      {
        question: 'Why do some magnifying lamps claim 10x or 30x?',
        answer:
          'Those figures do not fit a large lens that focuses at a comfortable distance. A 5-diopter lens like this one gives 2.25x with focus around 8 inches; real 10x would put the lens about an inch from the work.',
      },
      {
        question: 'What does 5 diopter mean?',
        answer:
          'Diopter measures lens strength. Five diopters focuses at about 20 cm, roughly 8 inches, and gives 2.25x.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41x3HFgZShL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B00XNYXQHE',
    slug: 'plugable-usb-digital-microscope',
    title: 'Plugable USB Digital Microscope',
    fullTitle: 'Plugable USB Digital Microscope 250x, 2MP Micro Camera, Flexible Arm Stand',
    brand: 'Plugable',
    category: 'accessory',
    award: 'Best USB Microscope',
    rank: 86,
    ourScore: 8.2,
    priceTier: '$$',
    featured: false,
    tagline: 'A microscope that shows up as a webcam on almost anything.',
    excerpt:
      'A 2-megapixel USB microscope with a flexible arm stand, 60x–250x magnification and a dimmable LED ring. It uses a standard webcam chipset, so ordinary camera software sees it.',
    bestFor: 'Checking joints and reading part markings on a laptop screen.',
    pros: [
      'Works as a standard webcam on Windows, Mac, Linux, ChromeOS and Android',
      'USB and USB-C connectors included',
      'Flexible arm stand and observation pad',
      'Lifetime support stated',
    ],
    cons: [
      'Needs a computer, tablet or phone as its screen',
      '2 MP sensor',
      'The 60x minimum is a tight view for soldering under it',
    ],
    features: [
      '2 MP camera, 60x–250x',
      'LED ring light with brightness control',
      'Flexible arm stand',
      'USB and USB-C connection',
    ],
    verdict:
      'This is an inspection tool. It plugs into a laptop, appears as a camera, and shows a solder joint or a part marking on a screen you already own. The webcam chipset is the point: there is no special driver to stop working after an operating system update. For soldering under it, the range starts at 60x, which is a tight view, and the picture goes through a computer before you see it. Use it to look, and solder with your eyes or a head magnifier.',
    roundupNote:
      'An inspection camera for the laptop you already have. It appears as a webcam, so any camera app works. The range starts at 60x: for looking, not for soldering under.',
    inTheBox: ['USB microscope', 'Flexible arm stand', 'Observation pad', 'USB and USB-C connectors'],
    firstSteps:
      'Plug it in, open the camera app and choose the microscope as the source. Set the arm so the lens is just above the board, then focus. Turn the LED ring down until solder joints stop glaring. The observation pad has markings for judging size.',
    alternatives: [
      {
        slug: 'tomlov-dm9-digital-microscope',
        why: 'Has its own screen and battery, so no computer is needed.',
      },
      {
        slug: 'yoctosun-head-magnifier',
        why: 'For magnification while you solder, which this is not suited to.',
      },
    ],
    faqs: [
      {
        question: 'Does the Plugable microscope work with a Mac or Chromebook?',
        answer:
          'Yes, per the listing. It uses a standard webcam chipset and supports Windows, Mac, Linux, ChromeOS 108 or above, Android and iPad.',
      },
      {
        question: 'Can I solder under a USB microscope?',
        answer:
          'It is awkward. The view at 60x is small, the lens sits close to the board, and the picture goes through a computer first. USB microscopes are best for inspection.',
      },
      {
        question: 'What software does it need?',
        answer: 'Any standard camera or webcam app, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41kgR7c+OcL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B073RFB6BX',
    slug: 'kaisi-s-130-silicone-soldering-mat',
    title: 'Kaisi S-130 Silicone Soldering Mat',
    fullTitle: 'Kaisi S130 Insulation Silicone Soldering Mat Repair Mat, Silicone Work Mats',
    brand: 'Kaisi',
    category: 'accessory',
    award: 'Best Small Soldering Mat',
    rank: 87,
    ourScore: 8.8,
    priceTier: '$',
    featured: false,
    tagline: 'A heat-proof patch of bench with a place for every screw.',
    excerpt:
      'A 13.8 × 9.8 inch silicone mat rated to 932°F (500°C) in the listing, with a 25 cm ruler, 124 screw positions and 8 parts notches. This version has no magnets.',
    bestFor: 'Kit building on a kitchen table or small desk.',
    pros: [
      'Heat resistant to 932°F / 500°C (per listing)',
      'Ruler, 124 screw positions, 8 notches',
      'Non-slip on both sides',
      '2-year warranty stated',
    ],
    cons: [
      'No anti-static claim: heat protection only',
      'Small: 13.8 × 9.8 in',
      'No magnetic areas on this version',
    ],
    features: [
      'Silicone, 13.8 × 9.8 × 0.14 in',
      'Heat resistant to 932°F (500°C)',
      'Built-in 0–25 cm ruler',
      '124 screw positions and 8 notches',
    ],
    verdict:
      'A silicone mat does two jobs: it stops a dropped iron or a blob of solder marking the table, and it stops small parts rolling away. The S-130 is the small, cheap version, sized for a kit board and a few tools. The moulded ruler and screw positions suit phone repair more than kits, but the compartments will hold resistors and screws just as well. Do not confuse it with an ESD mat. The listing calls it an insulation mat and makes no anti-static claim; for static-sensitive parts, add a wrist strap or work on a grounded ESD mat.',
    roundupNote:
      'The small, cheap silicone mat: heat resistant to 932°F per the listing, with compartments for small parts. It protects the table, not the chips. No anti-static claim.',
    inTheBox: ['Kaisi S-130 silicone mat'],
    firstSteps:
      'Unroll it and let it flatten. Put the board in the middle, loose parts in the compartments, and the iron stand at the edge or off the mat. A silicone mat survives a touch from the iron, but do not park a hot iron on it. Wipe flux off afterwards.',
    alternatives: [
      {
        slug: 'strebito-large-silicone-soldering-mat',
        why: 'The same idea at bench size, with magnetic areas.',
      },
      {
        slug: 'ifixit-portable-anti-static-mat',
        why: 'An anti-static mat kit, for boards with sensitive chips.',
      },
    ],
    faqs: [
      {
        question: 'Is a silicone soldering mat anti-static?',
        answer:
          'Usually not. Silicone is an insulator. Unless the listing gives a surface resistivity and a grounding point, treat a silicone mat as heat and scratch protection only.',
      },
      {
        question: 'Can a soldering iron touch a silicone mat?',
        answer:
          'Briefly, yes: this mat is listed as resisting 932°F (500°C). That is protection against accidents, not a place to rest a hot iron.',
      },
      {
        question: 'How big is the Kaisi S-130?',
        answer: '13.8 × 9.8 inches and 0.14 inch thick, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41Yg5XJPMAL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0FR7PBPCN',
    slug: 'strebito-large-silicone-soldering-mat',
    title: 'STREBITO Large Silicone Soldering Mat',
    fullTitle: 'STREBITO Soldering Mat Large, Repair Mat 932°F Heat Resistant 21.7"x15.8"',
    brand: 'STREBITO',
    category: 'accessory',
    award: 'Best Large Soldering Mat',
    rank: 88,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'A bench-sized mat whose listing says plainly what it is not.',
    excerpt:
      'A 21.65 × 15.75 inch silicone mat rated to 932°F (500°C), with 133 small compartments, three magnetic areas, raised edges and rulers in both units. The listing states that it is not an anti-static mat.',
    bestFor: 'A permanent bench where repairs and kits share the space.',
    pros: [
      'Large: 21.65 × 15.75 in',
      '133 compartments, 3 magnetic areas, raised edges',
      'Heat resistant to 932°F / 500°C (per listing)',
      'Listing is clear that it is not anti-static',
    ],
    cons: [
      'Not an ESD mat; pair it with a wrist strap',
      'Takes up most of a small desk',
      'More compartments than kit building needs',
    ],
    features: [
      'Silicone, 21.65 × 15.75 in',
      'Heat resistant to 932°F (500°C)',
      '3 magnetic areas, 133 compartments',
      'Metric and imperial rulers',
    ],
    verdict:
      'This is the bench-sized silicone mat: room for a board, the tools around it and trays of parts along the edge. Raised edges keep small parts from rolling off, and three magnetic areas hold steel screws during a repair. What sets the listing apart is one sentence. The seller writes that this is not an anti-static mat and recommends a wrist strap alongside it. The other silicone mat listings we read for this page do not say that, and it is correct: silicone protects the bench from heat, and static needs a separate answer.',
    roundupNote:
      'Bench size, with raised edges, magnetic areas and 133 compartments. The listing says outright that it is not anti-static and suggests a wrist strap with it.',
    inTheBox: ['STREBITO large silicone mat'],
    firstSteps:
      'Lay it flat and decide where things live: board in the open area, screws on a magnetic patch, small parts in the compartments. Keep the iron in its stand at the edge. Per the listing it cleans with water or alcohol.',
    alternatives: [
      {
        slug: 'kaisi-s-130-silicone-soldering-mat',
        why: 'A small silicone mat, for a table you have to clear afterwards.',
      },
      {
        slug: 'arctic-eagle-anti-static-wrist-strap',
        why: 'The wrist strap this mat\'s own listing recommends pairing with it.',
      },
    ],
    faqs: [
      {
        question: 'Is the STREBITO soldering mat ESD safe?',
        answer:
          'No. The listing states that it is not an anti-static mat and suggests pairing it with an anti-static wrist strap.',
      },
      {
        question: 'What are the magnetic areas for?',
        answer: 'Holding steel screws in place while a device is apart, so they do not roll away or get mixed up.',
      },
      {
        question: 'Can the mat be rolled up?',
        answer: 'Yes. Per the listing the silicone can be folded or rolled without deforming.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41BVx6C3OuL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B01BLPBOS4',
    slug: 'ifixit-portable-anti-static-mat',
    title: 'iFixit Portable Anti-Static Mat',
    fullTitle: 'iFixit Portable Anti-Static Mat - ESD Pad, Wrist Strap, Grounding Cord',
    brand: 'iFixit',
    category: 'accessory',
    award: 'Best ESD Mat Kit',
    rank: 89,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Mat, wrist strap and ground cord in one fold-up kit, with the numbers stated.',
    excerpt:
      'A 60 × 60 cm folding anti-static mat sold with a wrist strap and a grounding cord. The listing gives the surface resistivity: 10⁷ to 10⁹ ohms.',
    bestFor: 'Working on microcontrollers, sensors and repair boards.',
    pros: [
      'Complete kit: mat, wrist strap, grounding cord',
      'Surface resistivity stated: 10⁷–10⁹ Ω',
      'Folds for storage and travel',
      'Wrist strap adjusts up to size XL',
    ],
    cons: [
      'Listing gives no heat rating',
      'You still need a real ground point to connect to',
      '60 × 60 cm, not a full-bench mat',
    ],
    features: [
      'Anti-static mat, 60 × 60 cm',
      'Surface resistivity 10⁷–10⁹ Ω',
      'Wrist strap and 1.8 m grounding cord',
      '10 mm grounding snap',
    ],
    verdict:
      'An ESD mat is only worth buying if the seller tells you its resistance, because that number is the product. iFixit gives it: 10⁷ to 10⁹ ohms across the surface, which is the dissipative range, slow enough to bleed charge away without a spark. The kit includes the two things a mat needs in order to work: a cord to ground and a strap to connect you to it. The listing gives no heat rating, so treat it as a static-control surface and keep the iron in its stand.',
    roundupNote:
      'Mat, wrist strap and ground cord together, with the surface resistivity stated (10⁷–10⁹ Ω). Folds away. No heat rating on the listing, so keep the iron in its stand.',
    inTheBox: ['Anti-static mat, 60 × 60 cm', 'Wrist strap', 'Grounding cord, 1.8 m'],
    firstSteps:
      'Snap the cord onto the mat and connect the other end to a real ground: the ground pin of an earthed outlet through an adapter made for the purpose, or a grounded metal chassis. Put the strap on bare skin and connect it. Leave parts in their anti-static bags until they are on the mat.',
    alternatives: [
      {
        slug: 'lutico-esd-mat-17x25',
        why: 'A two-layer bench mat with its own strap and cords, for a fixed bench.',
      },
      {
        slug: 'arctic-eagle-anti-static-wrist-strap',
        why: 'A wrist strap alone, the cheapest first step.',
      },
    ],
    faqs: [
      {
        question: 'Does an ESD mat work without grounding?',
        answer:
          'No. An ungrounded mat has nowhere to send the charge. The cord has to reach a real ground point.',
      },
      {
        question: 'What does surface resistivity mean on an ESD mat?',
        answer:
          'How easily charge moves across the mat. Dissipative mats sit in a middle range, such as the 10⁷–10⁹ ohms listed here: low enough to drain charge, high enough to do it slowly.',
      },
      {
        question: 'Can I solder on an anti-static mat?',
        answer:
          'This listing gives no heat rating, so do not rest hot tools on it. Solder on the board, keep the iron in its stand, and expect an ESD mat to mark more easily than silicone.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41QhfxnPD4L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B08CXQN86W',
    slug: 'arctic-eagle-anti-static-wrist-strap',
    title: 'ARCTIC EAGLE Anti-Static Wrist Strap',
    fullTitle: 'ARCTIC EAGLE Anti Static Wrist Strap 11" Grounding Bracelet with Alligator Clip',
    brand: 'ARCTIC EAGLE',
    category: 'accessory',
    award: 'Best Anti-Static Wrist Strap',
    rank: 90,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'The cheapest effective ESD step: a strap, a resistor and a long cord.',
    excerpt:
      'An adjustable hook-and-loop wrist strap with conductive yarn, a built-in 1 MΩ resistor and a coiled cord that stretches to 9.8 feet, ending in an alligator clip.',
    bestFor: 'A first ESD precaution for any bench.',
    pros: [
      'Built-in 1 MΩ resistor (per listing)',
      'Coiled cord stretches to 9.8 ft',
      'Adjustable; listed for 6–8.5 in wrists',
      'Alligator clip for the ground point',
    ],
    cons: [
      'Only works when clipped to a real ground',
      'The listing\'s "0.1 second" claim comes with no test data',
      'Cords break inside; test it now and then',
    ],
    features: [
      'Hook-and-loop strap, 11 in long',
      'Conductive yarn lining',
      '1 MΩ resistor',
      'Coiled cord to 9.8 ft with alligator clip',
    ],
    verdict:
      'A wrist strap is the most effective single ESD step and also the cheapest. It connects you to ground through a resistor, so charge drains off continuously and never builds up to a spark. This one states the resistor value, 1 MΩ, which is the number you can check yourself with a multimeter. The cord is long enough to move around a bench. The strap does nothing unless the clip is on a real ground, and the conductive side has to touch skin.',
    roundupNote:
      'A strap, a 1 MΩ resistor and a cord that stretches to 9.8 feet. The cheapest real ESD protection, as long as the clip is on a proper ground.',
    inTheBox: ['Wrist strap', 'Coiled cord with alligator clip'],
    firstSteps:
      'Before first use, measure from the metal contact inside the band to the clip with a multimeter: it should read about 1 MΩ. Wear it snug on bare skin and clip to a verified ground point. Repeat the measurement every few months, since cords break inside the insulation.',
    alternatives: [
      {
        slug: 'ifixit-anti-static-wrist-strap',
        why: 'An elastic strap that adjusts up to size XL.',
      },
      {
        slug: 'ifixit-portable-anti-static-mat',
        why: 'A mat, strap and ground cord sold together.',
      },
    ],
    faqs: [
      {
        question: 'How do I test an anti-static wrist strap?',
        answer:
          'Measure resistance from the metal contact inside the band to the clip. A working strap reads about 1 MΩ: not zero and not open circuit.',
      },
      {
        question: 'Where do I clip an anti-static wrist strap?',
        answer:
          'To a verified ground: the snap of a grounded ESD mat, a grounded metal chassis, or an outlet ground adapter made for the purpose. When repairing a device, its bare metal chassis keeps you and the device at the same potential.',
      },
      {
        question: 'Why does a wrist strap have a resistor?',
        answer:
          'For safety and for a controlled discharge. The 1 MΩ resistor limits current if you touch a live circuit while strapped in, and it lets static drain gradually.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31Vfye1fgCL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B0CB81S8VV',
    slug: 'lutico-esd-mat-17x25',
    title: 'LUTICO ESD Mat with Grounding Kit',
    fullTitle: 'LUTICO Anti Static ESD Mat for Electronics Repair, 17"X25", Grounding Kit',
    brand: 'LUTICO',
    category: 'accessory',
    award: 'Best Bench ESD Mat',
    rank: 91,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'A two-layer bench mat with resistivity figures and a strap in the box.',
    excerpt:
      'A 17 × 25 inch two-layer ESD mat. The listing gives a surface resistivity of 10⁶–10⁸ ohms and includes a wrist strap, coil cord and ground cord. An outlet ground adapter is not included.',
    bestFor: 'A fixed bench where the mat stays grounded.',
    pros: [
      'Surface resistivity stated: 10⁶–10⁸ Ω',
      'Two layers: dissipative top, conductive base',
      'Wrist strap, coil cord and ground cord included',
      'Bench size: 17 × 25 in',
    ],
    cons: [
      'Outlet ground adapter not included',
      'Ground cord ends in a ring terminal you have to attach',
      'Listing gives no heat rating for soldering',
    ],
    features: [
      'Two-layer ESD mat, 17 × 25 × 0.08 in',
      'Surface resistivity 10⁶–10⁸ Ω',
      'Wrist strap and coil cord',
      'Common-point ground cord with ring terminal',
    ],
    verdict:
      'This is the mat for a bench that stays set up. It is larger than the fold-away kits and built in two layers, a dissipative top over a conductive base, with the resistivity of each given in the listing. A wrist strap and both cords are in the box. The listing is also clear about the gap: the ground cord ends in a ring terminal and no outlet adapter is supplied, so you need a grounded point to fix it to. It gives no heat rating, so the iron belongs in its stand, not on the mat.',
    roundupNote:
      'A 17 × 25 inch two-layer mat with stated resistivity, a wrist strap and both cords. No outlet adapter: the ground cord ends in a ring terminal.',
    inTheBox: ['ESD mat, 17 × 25 in', 'Wrist strap', 'Coil cord', 'Common-point ground cord with ring terminal'],
    firstSteps:
      'Fix the ring terminal to a verified ground point before anything else, or fit an outlet ground adapter made for ESD cords. Snap the wrist strap cord to the mat. Check with a multimeter that the strap reads about 1 MΩ to the ground point.',
    alternatives: [
      {
        slug: 'ifixit-portable-anti-static-mat',
        why: 'A folding mat kit, for a bench you pack away.',
      },
      {
        slug: 'strebito-large-silicone-soldering-mat',
        why: 'A silicone mat, if you need heat protection and not static control.',
      },
    ],
    faqs: [
      {
        question: 'Does the LUTICO mat come with everything needed?',
        answer:
          'Almost. It includes the wrist strap, coil cord and a ground cord with a ring terminal. Per the listing, the outlet ground adapter is not included.',
      },
      {
        question: 'Where does the ring terminal go?',
        answer:
          'On a verified ground point, such as a grounded metal chassis, or on an outlet ground adapter made for ESD cords. If you are not sure a point is grounded, do not guess: measure it or ask an electrician.',
      },
      {
        question: 'Why does an ESD mat have two layers?',
        answer:
          'Per the listing the top layer is dissipative and the bottom layer conductive: the top slows the discharge and the bottom carries it to the ground cord.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/312BVaUgs4L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B00B2T9C8Y',
    slug: 'ifixit-anti-static-wrist-strap',
    title: 'iFixit Anti-Static Wrist Strap',
    fullTitle: 'iFixit Anti-Static Wrist Strap (Adjustable up to Size XL)',
    brand: 'iFixit',
    category: 'accessory',
    award: 'Best Wrist Strap for Large Wrists',
    rank: 92,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: 'An elastic strap that fits larger wrists, with its specs written down.',
    excerpt:
      'An elastic wrist strap with an adjustable buckle, 8.25 inches around unstretched, on a 6-foot coiled cord with 1 MΩ resistance. Covered by iFixit\'s lifetime warranty, per the listing.',
    bestFor: 'Anyone who finds standard wrist straps too tight.',
    pros: [
      'Adjusts up to size XL (8.25 in unstretched)',
      'Cord resistance stated: 1 MΩ',
      '6 ft / 2 m coiled cord',
      'Lifetime warranty stated',
    ],
    cons: [
      'Shorter cord than the ARCTIC EAGLE strap',
      'Only works when connected to a real ground',
      'Listing does not describe the clip',
    ],
    features: [
      'Elastic band with adjustable buckle',
      'Polyester and stainless steel weave',
      '6 ft coiled cord, 1 MΩ',
      'Lifetime warranty',
    ],
    verdict:
      'Most wrist straps come in one size, and the listing for this one says as much: small to medium is the norm. This strap is elastic with a buckle and measures 8.25 inches around before it stretches, so it sits comfortably on a larger wrist and still makes contact. The rest is written down plainly: a woven polyester and stainless steel band, a 6-foot coiled cord, 1 MΩ of resistance. Like every strap, it works only when the other end is on a real ground.',
    roundupNote:
      'The strap for larger wrists: elastic, 8.25 inches unstretched, with a 6-foot cord at 1 MΩ. Specs are stated plainly and the warranty is lifetime, per the listing.',
    inTheBox: ['Wrist strap with coiled cord'],
    firstSteps:
      'Adjust the buckle so the band is snug on bare skin without pinching. Measure from the inside of the band to the far end of the cord: about 1 MΩ means it is working. Connect it to a verified ground point before you open an anti-static bag.',
    alternatives: [
      {
        slug: 'arctic-eagle-anti-static-wrist-strap',
        why: 'A hook-and-loop strap with a longer cord and an alligator clip.',
      },
      {
        slug: 'ifixit-portable-anti-static-mat',
        why: 'The same maker\'s mat kit, which includes a wrist strap.',
      },
    ],
    faqs: [
      {
        question: 'What wrist size does the iFixit strap fit?',
        answer:
          'Per the listing it adjusts up to size XL, with an unstretched circumference of 8.25 inches (210 mm).',
      },
      {
        question: 'How long is the cord?',
        answer: 'Six feet, about 2 metres, coiled, with 1 MΩ of resistance.',
      },
      {
        question: 'Does a wrist strap need a mat?',
        answer:
          'No. A strap on a real ground is useful on its own. A grounded mat adds protection for the board and parts lying on the bench.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/419DiOZqouL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-08',
  },
  {
    asin: 'B00NS4J6BY',
    slug: 'thermaltronics-tmt-tc-2-tip-tinner',
    title: 'Thermaltronics TMT-TC-2 Tip Tinner',
    fullTitle: 'Thermaltronics TMT-TC-2 Tip Tinner (20g) in 0.8oz Container',
    brand: 'Thermaltronics',
    category: 'accessory',
    award: 'Best Tip Tinner',
    rank: 93,
    ourScore: 8.8,
    priceTier: '$',
    featured: false,
    tagline: 'A small tin of lead-free paste for the tip that has gone black.',
    excerpt:
      'A 20 g tin of lead-free tip tinner. Per the listing it removes tip oxidation, re-tins badly oxidised tips quickly, leaves minimal residue and is compatible with no-clean work.',
    bestFor: 'Bringing back a tip that solder no longer sticks to.',
    pros: [
      'Lead-free and RoHS compliant, per the listing',
      'Made for badly oxidised tips',
      'No-clean compatible formulation',
      'Small tin that sits next to the stand',
    ],
    cons: [
      'Listing does not state the alloy or the flux type',
      'No instructions in the listing text',
      'A rescue product, not for every joint',
    ],
    features: [
      '20 g in a 0.8 oz container',
      'Lead-free, RoHS compliant',
      'No-clean compatible',
      'Minimal residue, per the listing',
    ],
    verdict:
      'A tip turns black when it sits hot with no solder on it. The oxide layer blocks heat, so solder balls up and rolls off. Brass wool cannot fix that. A tip tinner can: it is a paste made to strip the oxide and leave solder behind. This tin is the plain version: 20 g, lead-free, and described in the listing as made for badly oxidised tips. The listing is short. It gives no alloy and no directions, so follow the general method: hot tip, a quick roll in the paste, wipe, then fresh solder.',
    roundupNote:
      'The rescue tin. Lead-free, 20 g, and described in the listing as re-tinning badly oxidised tips. Keep it for the tip that brass wool cannot bring back. The listing gives no alloy and no directions.',
    inTheBox: ['One 20 g tin of tip tinner'],
    firstSteps:
      'Heat the iron to working temperature. Roll the black part of the tip in the paste for a second or two, wipe it on brass wool, then melt fresh solder onto the tip. Repeat once if dull patches remain. If bare copper shows through, the tip is worn out and paste will not save it.',
    alternatives: [
      {
        slug: 'hakko-599b-02-tip-cleaner',
        why: 'The everyday cleaner. Use it between joints so the tinner is rarely needed.',
      },
      {
        slug: 'hanglife-900m-soldering-tips-12-pack',
        why: 'A set of new tips, for when the old one is past rescue.',
      },
    ],
    faqs: [
      {
        question: 'How often should I use tip tinner?',
        answer:
          'Only when a tip has oxidised and will not take solder. For everyday cleaning, wipe on brass wool and re-coat the tip with ordinary solder.',
      },
      {
        question: 'Is the Thermaltronics TMT-TC-2 lead-free?',
        answer: 'Yes. The listing describes it as lead free and RoHS compliant.',
      },
      {
        question: 'Can tip tinner fix a pitted tip?',
        answer:
          'No. Tinner removes oxide from intact plating. A tip that is pitted or worn through to copper needs replacing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51zuuNWwBjL.jpg',
    imageWidth: 500,
    imageHeight: 486,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B00FZPGDLA',
    slug: 'hakko-599b-02-tip-cleaner',
    title: 'Hakko 599B-02 Tip Cleaner',
    fullTitle: 'Hakko 599B-02 Solder Tip Cleaning Wire and Holder, 1 PACK',
    brand: 'Hakko',
    category: 'accessory',
    award: 'Best Dry Tip Cleaner',
    rank: 94,
    ourScore: 8.7,
    priceTier: '$',
    featured: false,
    tagline: 'A pot of coiled wire you stab the tip into. No water.',
    excerpt:
      'A holder filled with coiled cleaning wire. Per the listing it needs no water, does not reduce tip temperature and does not cause premature tip wear.',
    bestFor: 'Everyday tip cleaning between joints, with any iron.',
    pros: [
      'No water, so no temperature drop at the tip',
      'Holder keeps the wire and the solder dross in one place',
      'From a soldering-station maker',
      'About 3 in across, small on the bench',
    ],
    cons: [
      'Listing does not name the wire material',
      'Listing does not mention replacement wire',
      'Does not hold the iron; you still need a stand',
    ],
    features: [
      'Cleaning wire in a holder',
      'No water required',
      'About 3 × 3 × 3.5 in',
      'Model 599B-02',
    ],
    verdict:
      'This is the habit that makes tips last: a quick stab into coiled wire every few joints, then a touch of fresh solder. A wet sponge does the same cleaning but cools the tip each time. The 599B is a small pot with the wire inside, so the knocked-off solder stays in the pot. The listing makes its case in five short lines and leaves out two things you might want: what the wire is made of, and whether refills exist.',
    roundupNote:
      'The everyday cleaner: coiled wire in a pot, no water. Per the listing it does not cool the tip or wear it early. The listing does not name the wire material or mention refills.',
    inTheBox: ['Holder', 'Cleaning wire'],
    firstSteps:
      'Put it within reach of your soldering hand. Push the hot tip into the wire and pull it out once or twice; do not scrub. Tin the tip with a little solder straight after. Tip the loose solder beads out of the pot when they build up.',
    alternatives: [
      {
        slug: 'yihua-d-2-soldering-iron-holder',
        why: 'A stand with brass wool and a sponge built in, if you need a place to park the iron too.',
      },
      {
        slug: 'thermaltronics-tmt-tc-2-tip-tinner',
        why: 'For a tip that is already black and will not take solder.',
      },
    ],
    faqs: [
      {
        question: 'Is brass wool or a wet sponge better for cleaning a soldering tip?',
        answer:
          'Dry wire is the better everyday choice because it does not cool the tip. This listing says the cleaner needs no water and will not reduce tip temperature. If you use a sponge, keep it damp, not wet.',
      },
      {
        question: 'Does the Hakko 599B work with other brands of iron?',
        answer:
          'It is a pot of wire, so any tip that fits in the opening can be cleaned in it. The listing does not limit it to Hakko irons.',
      },
      {
        question: 'Does the Hakko 599B hold the soldering iron?',
        answer: 'No. It only cleans the tip. Keep the iron in a stand.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51Og3p2G+AL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B08ZDSXJN5',
    slug: 'weller-etset-5-tip-set',
    title: 'Weller ETSET-5 Tip Set',
    fullTitle: 'Weller Genuine 5 Piece Tip Set for WE1010NA | ETSET-5',
    brand: 'Weller',
    category: 'accessory',
    award: 'Best Tips for the Weller WE1010',
    rank: 95,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: "Five of Weller's own tips for the WE1010NA.",
    excerpt:
      'A set of five genuine Weller tips sold for the WE1010NA station. Per the listing they are copper with iron plating, for general-purpose soldering.',
    bestFor: 'WE1010NA owners who want more than the one tip in the box.',
    pros: [
      'Genuine Weller tips, per the listing',
      'Sold specifically for the WE1010NA',
      'Copper core with iron plating',
      'Five tips in one purchase',
    ],
    cons: [
      'Listing text does not say which five shapes',
      'Only for Weller irons that take ET tips',
      'Costs more than third-party tip assortments',
    ],
    features: [
      '5 tips',
      'Copper with iron plating',
      'For the Weller WE1010NA',
      'Model ETSET-5',
    ],
    verdict:
      'The WE1010NA ships with a single ETA screwdriver tip, 1.6 mm wide, according to its own listing. That one shape covers most through-hole work and struggles at both ends: fine pitch parts and heavy wires. This set adds five more from Weller itself, so fit and plating are not a gamble. The listing has one clear gap. It names the material and the station, and never lists the five shapes, so look at the product photos before you buy.',
    roundupNote:
      "Weller's own five-tip set for the WE1010NA, copper with iron plating. The safe way to add shapes to a station that ships with one. The listing text does not say which five shapes are inside.",
    inTheBox: ['5 Weller soldering tips'],
    firstSteps:
      'Change tips with the iron cold. Undo the tip retainer, swap the tip, and tighten by hand. Tin the new tip as it first heats up: feed solder onto it while the temperature climbs, so it never sits hot and bare.',
    alternatives: [
      {
        slug: 'weller-we1010na-soldering-station',
        why: 'The station these tips are sold for.',
      },
      {
        slug: 'hakko-t18-chisel-tip-pack',
        why: "The equivalent pack for Hakko's T18 irons.",
      },
    ],
    faqs: [
      {
        question: 'Which station does the Weller ETSET-5 fit?',
        answer:
          'The listing sells it for the Weller WE1010NA. That station includes an ETA tip, per its own listing, and this set comes from the same maker.',
      },
      {
        question: 'Which tips are in the ETSET-5?',
        answer:
          'The listing text says five pieces in various sizes and does not name them. Check the product photos on the listing for the shapes.',
      },
      {
        question: 'What are Weller tips made of?',
        answer: 'Copper with iron plating, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41d-BtuMK5S.jpg',
    imageWidth: 433,
    imageHeight: 500,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B0DXKW6ZJW',
    slug: 'yihua-d-2-soldering-iron-holder',
    title: 'YIHUA D-2 Soldering Iron Holder',
    fullTitle:
      'YIHUA D-2 Soldering Iron Holder, Heat-resistant Tip Cleaner with Brass Wool Tip Cleaner and Cleaning Sponge for Stable Soldering Iron Storage and Cleaning',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best Budget Iron Stand',
    rank: 96,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'A metal stand with brass wool and a sponge on board.',
    excerpt:
      'An all-metal soldering iron stand with a brass wool tip cleaner and a cleaning sponge. Per the listing it weighs 0.5 lb and the holder opening is 1.02 in across.',
    bestFor: 'Pen-style and kit irons that came with a flimsy stand or none.',
    pros: [
      'Stand, brass wool and sponge in one piece',
      'Full metal construction, per the listing',
      'Opening diameter stated: 1.02 in',
      '12-month coverage stated',
    ],
    cons: [
      'Half a pound is light for a stiff, heavy cable',
      'Listing does not mention refills for the wool or sponge',
      'No slots for spare tips',
    ],
    features: [
      'Metal holder with brass wool and sponge',
      '6.57 × 2.72 × 2.87 in',
      'Weight 0.5 lb',
      'Holder opening 1.02 in',
    ],
    verdict:
      'A hot iron needs somewhere to go that is not the table. Many kit irons ship with a bent-wire rest that tips over when the cable moves. The D-2 replaces it with a metal holder and adds both cleaners, brass wool for everyday use and a sponge if you prefer one. The listing gives real numbers: 6.57 inches long, half a pound, a 1.02 inch opening. Measure the widest part of your iron against that opening. Half a pound is not much, so route the cable so it does not drag the stand.',
    roundupNote:
      'A metal stand with brass wool and a sponge built in. Per the listing it weighs 0.5 lb and takes irons up to a 1.02 in opening. Light, so mind the cable. No tip storage.',
    inTheBox: ['Metal iron holder', 'Brass wool tip cleaner', 'Cleaning sponge'],
    firstSteps:
      'Check that your iron slides into the holder without the grip touching metal. Set the stand on your soldering-hand side with the cable running behind it. If you use the sponge, dampen it and squeeze it out; it should not drip.',
    alternatives: [
      {
        slug: 'yihua-x-4-soldering-iron-holder',
        why: 'A larger holder from the same maker with tip slots and a weighted base.',
      },
      {
        slug: 'hakko-599b-02-tip-cleaner',
        why: 'Just the dry cleaner, if your station already has a good stand.',
      },
    ],
    faqs: [
      {
        question: 'Will the YIHUA D-2 fit my soldering iron?',
        answer:
          'The listing gives a holder opening of 1.02 inches. Measure the widest part of your iron that has to pass into the holder and compare.',
      },
      {
        question: 'Does the YIHUA D-2 include a tip cleaner?',
        answer: 'Yes, two: a brass wool cleaner and a cleaning sponge, per the listing.',
      },
      {
        question: 'How heavy is the stand?',
        answer: 'Half a pound, per the listing. Keep the cable from pulling on it.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41j0lEnvQYL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B013WII72Y',
    slug: 'hakko-t18-chisel-tip-pack',
    title: 'Hakko T18 Chisel Tip Pack',
    fullTitle: 'Hakko T18 Series Chisel Pack with T18-D08/D12/D24/D32/S3 Tips Model (Japan Import)',
    brand: 'Hakko',
    category: 'accessory',
    award: 'Best Tips for Hakko T18 Irons',
    rank: 97,
    ourScore: 8.4,
    priceTier: '$$',
    featured: false,
    tagline: 'Five Hakko chisel tips, from 0.8 mm to 5.2 mm.',
    excerpt:
      'A pack of five Hakko T18 tips: D08, D12, D24, D32 and S3. The listing gives each size, from 0.8 × 14.5 mm up to 5.2 × 18 mm, and describes the pack as a Japan import.',
    bestFor: 'Owners of a Hakko iron that takes T18 tips.',
    pros: [
      'Hakko-branded tips',
      'Every tip size stated in the listing',
      'Covers fine pads to heavy joints',
      'Five tips in one pack',
    ],
    cons: [
      'Listing does not name the stations it fits',
      'Japan import from a marketplace seller',
      'Chisels only; no conical or bevel tip',
    ],
    features: [
      'T18-D08: 0.8 × 14.5 mm',
      'T18-D12: 1.2 × 14.5 mm',
      'T18-D24: 2.4 × 14.5 mm and T18-D32: 3.2 × 14.5 mm',
      'T18-S3: 5.2 × 18 mm',
    ],
    verdict:
      'A chisel tip is the shape most people should solder with, because its flat face carries heat into the joint. This pack gives a Hakko owner the whole range in one go: 0.8 mm for fine pads, 1.2 mm for small parts, 2.4 mm for everyday through-hole work, 3.2 mm and 5.2 mm for connectors and thick wire. The listing is only a list of sizes. It names no station, so confirm that your iron takes T18 tips. Other T18 listings on Amazon name the FX-888, the FX-888D and the FX-8801 handpiece.',
    roundupNote:
      'Five Hakko chisel tips from 0.8 mm to 5.2 mm, each size stated. The full working range for a T18 iron. The listing names no station and the pack is a Japan import, so confirm the T18 fit first.',
    inTheBox: ['T18-D08', 'T18-D12', 'T18-D24', 'T18-D32', 'T18-S3'],
    firstSteps:
      'Check the series printed on your current tip or in your station manual: it should say T18. Change tips cold. Start with the 2.4 mm chisel for general work and tin it as it first heats.',
    alternatives: [
      {
        slug: 'hakko-fx888dx-digital-soldering-station',
        why: 'The Hakko station on this site. Confirm its tip series in the manual before ordering.',
      },
      {
        slug: 'weller-etset-5-tip-set',
        why: "The equivalent set for Weller's WE1010NA.",
      },
    ],
    faqs: [
      {
        question: 'Which tips are in the Hakko T18 chisel pack?',
        answer:
          'T18-D08 (0.8 × 14.5 mm), T18-D12 (1.2 × 14.5 mm), T18-D24 (2.4 × 14.5 mm), T18-D32 (3.2 × 14.5 mm) and T18-S3 (5.2 × 18 mm), per the listing.',
      },
      {
        question: 'Which irons take Hakko T18 tips?',
        answer:
          'This listing does not say. Other T18 listings on Amazon name the Hakko FX-888, FX-888D, FX-600 and the FX-8801 handpiece. Check the series marked on your existing tip.',
      },
      {
        question: 'Which chisel size should a beginner use?',
        answer:
          'Around 2.4 mm for through-hole kits. Go down to 1.2 mm or 0.8 mm for small surface-mount parts and up for thick wires.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31p6sv9C3fL.jpg',
    imageWidth: 500,
    imageHeight: 313,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B08TC4QHRT',
    slug: 'yihua-x-4-soldering-iron-holder',
    title: 'YIHUA X-4 Soldering Iron Holder',
    fullTitle: 'YIHUA X-4 Premium Soldering Iron Holder with Brass Wool, Cleaning Sponge and Solder Tip Slots',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best Stand with Tip Storage',
    rank: 98,
    ourScore: 8.3,
    priceTier: '$$',
    featured: false,
    tagline: 'Stand, both cleaners and a row of tip slots in one base.',
    excerpt:
      'A soldering iron holder that combines the stand, brass wool, a cleaning sponge and tip storage slots. Per the listing the base is weighted, sits low and has non-slip rubber strips.',
    bestFor: 'A bench where the iron, the cleaners and the spare tips should live in one spot.',
    pros: [
      'Stand, brass wool, sponge and tip slots together',
      'Weighted, low base with non-slip strips, per the listing',
      'Holds a solder spool as well',
      '12-month coverage stated',
    ],
    cons: [
      'Ring size is not given in the listing text',
      'Listing gives no weight figure',
      'Takes more bench space than a plain stand',
    ],
    features: [
      'Holder with brass wool and sponge',
      'Tip storage slots at the rear',
      '6.25 × 2.36 × 4.72 in',
      'Non-slip rubber strips under the base',
    ],
    verdict:
      'The X-4 is the stand for someone who now owns several tips. The slots at the back keep them upright and in view, which beats a bag in a drawer. The base carries brass wool and a sponge and, per the listing, is weighted and low so it stays put when you pull the iron out. The listing itself warns you to check that the ring matches your iron, then leaves the ring size out of the text. Look for it in the listing photos before ordering.',
    roundupNote:
      'One base for the iron, brass wool, sponge, spare tips and a solder spool. Weighted and non-slip, per the listing. The listing warns you to check the ring size and does not give it in the text.',
    inTheBox: ['Iron holder', 'Brass wool', 'Cleaning sponge'],
    firstSteps:
      'Find the ring measurement in the listing photos and compare it with your iron before you buy. On the bench, let tips cool before they go into the storage slots. Keep the brass wool side nearest your soldering hand.',
    alternatives: [
      {
        slug: 'yihua-d-2-soldering-iron-holder',
        why: 'The smaller, cheaper holder from the same maker, without tip slots.',
      },
      {
        slug: 'hanglife-900m-soldering-tips-12-pack',
        why: 'Twelve 900M tips to fill the slots, if your station takes that series.',
      },
    ],
    faqs: [
      {
        question: 'Does the YIHUA X-4 fit any soldering iron?',
        answer:
          'No. The listing tells buyers to read the measurements and check that the ring size matches their iron. The ring size is not in the listing text, so check the photos.',
      },
      {
        question: 'What does the YIHUA X-4 hold?',
        answer:
          'Per the listing: the soldering iron, spare tips in rear slots, a solder wire spool, a brass wool cleaner and a cleaning sponge.',
      },
      {
        question: 'How big is the YIHUA X-4?',
        answer: 'About 6.25 × 2.36 × 4.72 inches, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51ucabpCyNL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B0DC5848MP',
    slug: 'hanglife-900m-soldering-tips-12-pack',
    title: 'HANGLIFE 900M Soldering Tips (12)',
    fullTitle:
      'HANGLIFE 900M Soldering Iron Tips for Hakko, Yihua, Atten, Quick, Ryobi, and More Soldering Stations/Guns - Replacement Solder Tips for Welding Equipment & Accessories (12 pcs)',
    brand: 'Hanglife',
    category: 'accessory',
    award: 'Best 900M Tip Assortment',
    rank: 99,
    ourScore: 8.2,
    priceTier: '$',
    featured: false,
    tagline: 'Twelve shapes for stations that take 900M tips.',
    excerpt:
      'Twelve 900M-series tips: three conical, two knife, three bevel and four chisel. Per the listing they are copper with multi-layer plating and fit stations from Yihua, Hakko, Atten, Quick, Aoyue and X-Tronic.',
    bestFor: 'Owners of a 900M-type station who want to try every tip shape cheaply.',
    pros: [
      'Twelve shapes, all named in the listing',
      'Four chisel sizes from 0.8 to 2.4 mm',
      'Listing names compatible brands and station models',
      'Listing explains how to check compatibility',
    ],
    cons: [
      'Third-party tips, not from the station maker',
      'Listing gives no plating thickness or life figure',
      'Several shapes most beginners will not use',
    ],
    features: [
      'Conical: I, B, IS',
      'Knife: SK, K. Bevel: 2C, 3C, 4C',
      'Chisel: 0.8D, 1.2D, 1.6D, 2.4D',
      'Copper with multi-layer plating, per the listing',
    ],
    verdict:
      'Many low-cost stations use 900M tips; the YIHUA 926 III listing, for one, describes its own tips as 900M series. This set is the cheap way to find out which shape suits you. Most people end up on a chisel, and four of the twelve are chisels. The tips are not made by your station maker, and the listing offers no figure for plating or life, so treat them as a sampler. When you know your shape, buy that one again.',
    roundupNote:
      'Twelve 900M tips with every shape named: conical, knife, bevel and four chisels. A cheap way to find your shape on a Yihua-type station. Third-party tips, and the listing gives no life figure.',
    inTheBox: ['12 soldering tips, 900M series'],
    firstSteps:
      'Confirm that your station takes 900M tips: compare the outer diameter, inner bore and length of your old tip, as the listing suggests. Fit tips with the iron cold. Start with the 2.4D chisel and tin it as it heats for the first time.',
    alternatives: [
      {
        slug: 'yihua-926-iii-soldering-station',
        why: 'A station whose listing describes its tips as 900M series.',
      },
      {
        slug: 'hakko-t18-chisel-tip-pack',
        why: 'Brand-name chisels, if your iron takes Hakko T18 tips instead.',
      },
    ],
    faqs: [
      {
        question: 'Which stations take 900M tips?',
        answer:
          'The listing names Hakko 936, 937 and 907 irons and stations from Atten, Quick, Aoyue, Yihua, X-Tronic and others. Compare your old tip before ordering.',
      },
      {
        question: 'Which shapes are in the HANGLIFE 12-piece set?',
        answer:
          'Conical I, B and IS; knife SK and K; bevel 2C, 3C and 4C; chisel 0.8D, 1.2D, 1.6D and 2.4D, per the listing.',
      },
      {
        question: 'Do 900M tips fit a Hakko FX-888D?',
        answer:
          'Do not assume so. Listings for FX-888D tips use the T18 series name. Check the series marked on your current tip.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/419yEmTJuiL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B0FP1CX4J3',
    slug: 'luminzenlux-ts100-b2-soldering-tip',
    title: 'LUMINZENLUX TS100-B2 Tip',
    fullTitle:
      'TS100-B2 Soldering Iron Tips, Rapid Heating Replacement Solder Tips Compatible with TS100, TS101, Pine64 and Pinecil Soldering Irons -Accurate Soldering Easy to Install',
    brand: 'LUMINZENLUX',
    category: 'accessory',
    award: 'Best Spare Tip for Pinecil and TS100',
    rank: 100,
    ourScore: 8.0,
    priceTier: '$',
    featured: false,
    tagline: 'A spare B2 tip for the pen irons that take TS100 tips.',
    excerpt:
      'A single B2-shape replacement tip. Per the listing it fits the TS100, TS101 and Pinecil V2, has a copper core with plating, and locks in with the iron\'s screw.',
    bestFor: 'Pinecil and TS100 owners who want a spare of the standard tip.',
    pros: [
      'Listing names TS100, TS101 and Pinecil V2',
      'Same B2 shape the Pinecil ships with',
      'Copper core with plating, per the listing',
      'Held by one screw',
    ],
    cons: [
      'Third-party tip, not from Pine64 or the TS100 maker',
      'Listing gives no dimensions or resistance',
      'One tip only',
    ],
    features: [
      'B2 shape, model TS100-B2',
      'For TS100, TS101, Pinecil V2',
      'Copper core with plating',
      'Secured by the iron\'s screw',
    ],
    verdict:
      'Pen irons such as the Pinecil use a tip with the heater built in, so a worn tip means buying the whole cartridge. The Pinecil listing says the iron ships with one Type B2 tip. This is a spare in the same shape from a third-party seller, and the listing names the TS100, TS101 and Pinecil V2. It gives no measurements, so keep the packaging until you have checked the fit. For a first spare, staying with the B2 shape you already know is the sensible move.',
    roundupNote:
      'A third-party spare in the B2 shape the Pinecil ships with. The listing names TS100, TS101 and Pinecil V2 and gives no dimensions. A sensible first spare for a pen iron.',
    inTheBox: ['One TS100-B2 soldering tip'],
    firstSteps:
      'Unplug the iron and let it cool. Loosen the tip screw, slide the old tip out and the new one in fully, then tighten the screw gently. Tin the tip as it heats for the first time.',
    alternatives: [
      {
        slug: 'pinecil-smart-mini-portable-soldering-iron',
        why: 'The iron this tip is a spare for. It includes one B2 tip.',
      },
      {
        slug: 'thermaltronics-tmt-tc-2-tip-tinner',
        why: 'Try reviving the original tip first if it is only oxidised.',
      },
    ],
    faqs: [
      {
        question: 'Does this tip fit the Pinecil?',
        answer:
          'The listing names the Pinecil V2 and Pine64 irons along with the TS100 and TS101. It is a third-party tip, not made by Pine64.',
      },
      {
        question: 'What shape is a B2 tip?',
        answer:
          'A general-purpose pointed shape. The Pinecil listing names Type B2 as the tip included with the iron.',
      },
      {
        question: 'How do I change a TS100 or Pinecil tip?',
        answer:
          'With the iron cold and unplugged: loosen the screw, slide the tip out, push the new one in and tighten the screw, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/214HF5KQnAL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-09',
  },
  {
    asin: 'B000XEUPMQ',
    slug: 'klein-11057-fine-wire-stripper',
    title: 'Klein Tools 11057 Wire Stripper',
    fullTitle:
      'Klein Tools 11057 Wire Stripper/Cutter, Klein-Kurve Fine-Wire, 7.5-Inch | Made in USA, 20-30 AWG Solid, 22-32 AWG Stranded, Precision-Ground Holes, Self-Opening, Closure Lock, Screw Shearing',
    brand: 'Klein Tools',
    category: 'accessory',
    award: 'Best Wire Stripper for Electronics',
    rank: 101,
    ourScore: 8.8,
    priceTier: '$$',
    featured: false,
    tagline: 'Sized for the thin wire that electronics actually uses.',
    excerpt:
      'A notched stripper for fine wire: 20–30 AWG solid and 22–32 AWG stranded, per the listing. It also cuts, loops wire and shears 6-32 and 8-32 screws.',
    bestFor: 'Breadboard jumpers, hookup wire and kit wiring from 22 to 30 AWG.',
    pros: [
      'Covers 20–30 AWG solid and 22–32 AWG stranded',
      'Precision-ground stripping holes',
      'Serrated nose for bending and pulling wire',
      'Made in USA, per the listing',
    ],
    cons: [
      'Nothing thicker than 20 AWG',
      'No crimper',
      'Costs more than the budget fine-wire stripper here',
    ],
    features: [
      '20–30 AWG solid, 22–32 AWG stranded',
      'Cuts, strips and loops wire',
      'Shears 6-32 and 8-32 screws',
      'Self-opening with closure lock',
    ],
    verdict:
      'Many wire strippers sold for home wiring stop at 20 or 22 AWG. The wire on an electronics bench starts about there and gets thinner: 22 AWG hookup wire, 24 to 28 AWG jumpers, 30 AWG for fine repairs. The 11057 is built for that end of the scale, with holes sized from 20 down to 30 AWG solid. A notched stripper also teaches a good habit: you pick the hole to match the wire, so the conductor is less likely to get nicked. The limits are plain: no crimper, and nothing for thick power leads.',
    roundupNote:
      'The stripper sized for electronics: marked holes for 20–30 AWG solid and 22–32 AWG stranded. Cuts, loops and shears small screws too. No crimper, and it stops at 20 AWG on the thick end.',
    inTheBox: ['Wire stripper/cutter'],
    firstSteps:
      'Find the gauge printed on your wire spool and use the matching hole. Close the jaws, rotate a little and pull straight. If strands come off with the insulation, move one hole larger. Stranded wire uses the stranded scale, which is offset from the solid one.',
    alternatives: [
      {
        slug: 'engineer-pa-14-precision-wire-stripper',
        why: 'Goes two sizes finer, to 32 AWG solid and 34 AWG stranded.',
      },
      {
        slug: 'irwin-vise-grip-self-adjusting-wire-stripper',
        why: 'Self-adjusting, for mixed and thicker wire from 10 to 24 AWG.',
      },
    ],
    faqs: [
      {
        question: 'What wire sizes does the Klein 11057 strip?',
        answer: 'Per the listing, 20–30 AWG solid wire and 22–32 AWG stranded wire.',
      },
      {
        question: 'Is the Klein 11057 good for breadboard jumper wire?',
        answer:
          'Its range covers it. Jumper and hookup wire for electronics is commonly 22 to 28 AWG, which sits inside the 20–30 AWG solid range.',
      },
      {
        question: 'Can the Klein 11057 crimp terminals?',
        answer: 'No. The listing describes cutting, stripping, looping and screw shearing, and no crimper.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31Cy-McltVL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B000OQ21CA',
    slug: 'irwin-vise-grip-self-adjusting-wire-stripper',
    title: 'IRWIN Vise-Grip Self-Adjusting Stripper',
    fullTitle: 'IRWIN Vise-Grip Wire Stripper, 2 Inch Jaw, Cuts 10-24 AWG, ProTouch for Comfort, Blue (2078300)',
    brand: 'IRWIN',
    category: 'accessory',
    award: 'Best Self-Adjusting Wire Stripper',
    rank: 102,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'Squeeze once and it strips, whatever the size from 10 to 24 AWG.',
    excerpt:
      'A self-adjusting stripper for 10–24 AWG. Per the listing a swivel knob fine-tunes it for wire thinner than 20 AWG, a stopper sets the strip length, and it crimps and cuts as well.',
    bestFor: 'Projects with many wires of mixed sizes: looms, speakers, power leads.',
    pros: [
      'No hole to choose: the jaws adjust to the wire',
      'Stopper for a repeatable strip length',
      'Crimps 10–22 AWG terminals and cuts wire',
      'Lifetime guarantee stated',
    ],
    cons: [
      'Stops at 24 AWG; fine jumpers are out of range',
      'Thin wire needs the knob adjusted first',
      'Larger and heavier than a notched stripper',
    ],
    features: [
      'Self-adjusting, 10–24 AWG',
      'Swivel knob for gauges under 20 AWG',
      'Adjustable strip-length stopper',
      'Crimper and wire cutter',
    ],
    verdict:
      'A self-adjusting stripper grips the insulation and pulls it off in one squeeze, with no hole to pick. That speed matters when a project has forty wire ends. The Vise-Grip covers 10 to 24 AWG, and its listing is honest about thin wire: below 20 AWG you turn a knob to tune the grip. The stopper is the underrated part, since it makes every stripped end the same length. For 26 to 30 AWG you still need a notched fine-wire stripper beside it.',
    roundupNote:
      'One squeeze strips 10–24 AWG with no hole to choose. A stopper sets the strip length and a knob tunes it for wire under 20 AWG. Crimps and cuts too. Not for wire thinner than 24 AWG.',
    inTheBox: ['Self-adjusting wire stripper'],
    firstSteps:
      'Set the stopper to the strip length you want. Try it on a scrap of the wire you will use. If the insulation stretches or strands break on thin wire, turn the swivel knob a little and try again.',
    alternatives: [
      {
        slug: 'klein-11061-self-adjusting-wire-stripper',
        why: 'The Klein self-adjusting stripper, with a tension dial and a cutter for heavier wire.',
      },
      {
        slug: 'klein-11057-fine-wire-stripper',
        why: 'A notched stripper for the 22–30 AWG wire this one cannot reach.',
      },
    ],
    faqs: [
      {
        question: 'What gauge range does the IRWIN Vise-Grip stripper cover?',
        answer:
          'It strips 10 to 24 AWG, per the listing. For gauges thinner than 20 AWG the swivel knob micro-adjusts the grip.',
      },
      {
        question: 'Can it crimp terminals?',
        answer:
          'Yes. The listing names 10–22 AWG insulated and non-insulated terminals and 7–9 mm ignition terminals.',
      },
      {
        question: 'Is a self-adjusting stripper good for electronics?',
        answer:
          'For 18 to 24 AWG hookup and power wire, yes. For breadboard jumpers and anything thinner than 24 AWG, a notched fine-wire stripper is the right tool.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31I7iD+lnXL.jpg',
    imageWidth: 300,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B001YHELPS',
    slug: 'engineer-pa-14-precision-wire-stripper',
    title: 'ENGINEER PA-14 Precision Stripper',
    fullTitle:
      'ENGINEER PA-14 Precision Wire Stripper for Micro-Thin Wire Made in Japan | Strips Solid Wire AWG 32-20, Stranded AWG 34-22, Sharp Round Finishing Edge, Fine Electronics & Repair, Professional Grade',
    brand: 'ENGINEER',
    category: 'accessory',
    award: 'Best Stripper for Very Thin Wire',
    rank: 103,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'Goes down to 32 AWG solid and 34 AWG stranded.',
    excerpt:
      'A Japanese-made stripper for micro-thin wire: 20–32 AWG solid and 22–34 AWG stranded, per the listing. Spring loaded, 175 mm long, 134 g, with a latch for storage.',
    bestFor: 'Repair work and fine wiring where 30 AWG and thinner is normal.',
    pros: [
      'Finest range here: to 32 AWG solid, 34 AWG stranded',
      'High-carbon steel jaws, per the listing',
      'Spring loaded, handles latch shut',
      'Length and weight stated: 175 mm, 134 g',
    ],
    cons: [
      'Nothing thicker than 20 AWG',
      'Costs more than the other fine-wire strippers',
      'Sold by a marketplace seller',
    ],
    features: [
      '20–32 AWG solid, 22–34 AWG stranded',
      'High-carbon steel alloy jaws',
      'Spring loaded with storage latch',
      '175 mm, 134 g',
    ],
    verdict:
      'Wire thinner than 30 AWG is where ordinary strippers give up. The conductor is so fine that a slightly wrong hole cuts it along with the insulation. The PA-14 has holes for those sizes, down to 32 AWG solid and 34 AWG stranded, and the listing describes the jaws as high-carbon steel made to leave the core undamaged. It is the specialist on this list. If your thinnest wire is 26 or 28 AWG, the Klein 11057 covers you for less.',
    roundupNote:
      'The specialist for hair-thin wire: 20–32 AWG solid, 22–34 AWG stranded. Spring loaded and made in Japan, per the listing. Only worth it if you work below 30 AWG.',
    inTheBox: ['Precision wire stripper'],
    firstSteps:
      'Match the hole to the wire gauge and check it on a scrap first. Close gently, then pull straight. With very thin wire, look at the bare end under a magnifier: a nicked conductor will break later at that point.',
    alternatives: [
      {
        slug: 'klein-11057-fine-wire-stripper',
        why: 'Covers 20–30 AWG solid for less, which is enough for most kits.',
      },
      {
        slug: 'dowell-22-30-awg-wire-stripper',
        why: 'A low-cost stripper for 22–30 AWG.',
      },
    ],
    faqs: [
      {
        question: 'What sizes does the ENGINEER PA-14 strip?',
        answer: 'Solid wire from 32 to 20 AWG and stranded wire from 34 to 22 AWG, per the listing.',
      },
      {
        question: 'How big is the PA-14?',
        answer: 'The listing gives a length of 175 mm, a handle width of 50 mm and a weight of 134 g.',
      },
      {
        question: 'Do I need a stripper this fine?',
        answer:
          'Only if you use wire thinner than 30 AWG, such as fine repair wire. For 22–28 AWG a standard fine-wire stripper is enough.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41U7SXKVtdL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B073YG65N2',
    slug: 'wgge-wg-015-wire-stripper',
    title: 'WGGE WG-015 Wire Stripper',
    fullTitle:
      'WGGE WG-015 Professional Wire Stripper, Wire Cutter and Wire Crimper 8-inch | 10-22 AWG Cable Stripping, Wire Crimping, Multi-Function Design, Hand Tools',
    brand: 'WGGE',
    category: 'accessory',
    award: 'Best Budget Stripper and Crimper',
    rank: 104,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Strip, cut and crimp 10–22 AWG with one low-cost tool.',
    excerpt:
      'An 8-inch stripper for 10–22 AWG stranded and solid copper wire, with a crimper for insulated and non-insulated terminals. High-carbon alloy steel and a 24-month warranty, per the listing.',
    bestFor: 'Power wiring, speaker wire and crimp terminals on a small budget.',
    pros: [
      'Strips 10–22 AWG, stranded and solid',
      'Crimps insulated and non-insulated terminals',
      'Listing is clear about what the cutter is for',
      '24-month warranty stated',
    ],
    cons: [
      'Stops at 22 AWG: too coarse for jumper wire',
      'Cutter is for stranded copper only, per the listing',
      'Eight inches long, large for small boards',
    ],
    features: [
      '10–22 AWG stripping',
      'Terminal crimper',
      'Cutting and looping',
      'High-carbon alloy steel, 8.2 in',
    ],
    verdict:
      'This is the general-purpose stripper: holes from 10 to 22 AWG, a crimper and a cutter. For power leads, speaker wire and spade terminals it does everything. For electronics it only reaches the thick end, because 22 AWG is its thinnest hole and most jumper wire is thinner. The listing adds a limit worth knowing: the cutter is meant for stranded copper, not solid copper or steel. Buy it for the crimper and the heavy wire, and pair it with a fine-wire stripper.',
    roundupNote:
      'The low-cost all-rounder for 10–22 AWG, with a terminal crimper. Good for power leads and connectors. Its thinnest hole is 22 AWG, and the listing limits the cutter to stranded copper.',
    inTheBox: ['Wire stripper, cutter and crimper'],
    firstSteps:
      'Use the hole marked with your wire gauge; if in doubt, start one size larger. For crimping, match the terminal colour or size to the crimp die and squeeze fully. Do not cut solid copper or steel wire with it.',
    alternatives: [
      {
        slug: 'klein-11057-fine-wire-stripper',
        why: 'Picks up where this one stops, from 20 down to 30 AWG.',
      },
      {
        slug: 'irwin-vise-grip-self-adjusting-wire-stripper',
        why: 'Self-adjusting over a similar range, with a strip-length stopper.',
      },
    ],
    faqs: [
      {
        question: 'What wire sizes does the WGGE WG-015 strip?',
        answer: 'From 10 to 22 AWG, stranded and solid copper wire, per the listing.',
      },
      {
        question: 'Can the WG-015 strip breadboard jumper wire?',
        answer:
          'Only if the wire is 22 AWG. Thinner jumper wire, 24 to 28 AWG, is below its range and needs a fine-wire stripper.',
      },
      {
        question: 'What can the WG-015 cut?',
        answer:
          'The listing says the cutter is intended for stranded copper wire only and is not suitable for solid copper, steel, iron or other hard wire.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31S3aGOlARL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B0000302WS',
    slug: 'klein-11046-wire-stripper',
    title: 'Klein Tools 11046 Wire Stripper',
    fullTitle:
      'Klein Tools 11046 Wire Stripper/Cutter, 16-26 AWG Stranded, 6.25-Inch | Made in USA, Compact, Hardened Steel, Precision-Ground Holes, Narrow Nose, Self-Opening, Shear Cutter, Loops and Bends Wire',
    brand: 'Klein Tools',
    category: 'accessory',
    award: 'Best Compact Stripper for Stranded Wire',
    rank: 105,
    ourScore: 8.3,
    priceTier: '$$',
    featured: false,
    tagline: 'A small, narrow-nosed stripper for 16–26 AWG stranded wire.',
    excerpt:
      'A 6.25-inch stripper and cutter for 16–26 AWG stranded wire. Narrow nose, spring-loaded action, precision-ground holes and gauge markings on both sides, per the listing.',
    bestFor: 'Stranded hookup wire and silicone wire in tight spaces.',
    pros: [
      'Range suits stranded hookup wire: 16–26 AWG',
      'Narrow nose for confined spaces',
      'Gauge markings on both sides',
      'Made in USA, per the listing',
    ],
    cons: [
      'Listing gives a stranded range only',
      'Nothing finer than 26 AWG',
      'No crimper',
    ],
    features: [
      '16–26 AWG stranded',
      '6.25 in, narrow nose',
      'Self-opening, spring loaded',
      'Hardened steel, precision-ground holes',
    ],
    verdict:
      'The 11046 sits between the fine-wire strippers and the big ones. Its holes run from 16 to 26 AWG stranded, which is the wire most projects are actually wired with once they leave the breadboard: 22 AWG stranded hookup wire, 18 or 20 AWG for power. It is short, the nose is narrow, and the sizes are marked on both faces so you can strip from either side. The listing states a stranded range and no solid one, so check on a scrap if you use solid wire.',
    roundupNote:
      'A compact stripper for 16–26 AWG stranded wire with a narrow nose and markings on both sides. The middle of the range, for hookup and power wire. No solid-wire range is stated.',
    inTheBox: ['Wire stripper/cutter'],
    firstSteps:
      'Read the gauge from the spool and use that hole. Twist the stranded end lightly after stripping so no strand strays, then tin it before soldering it to a board or connector.',
    alternatives: [
      {
        slug: 'klein-11057-fine-wire-stripper',
        why: 'The fine-wire model from the same maker, for 22–32 AWG stranded.',
      },
      {
        slug: 'wgge-wg-015-wire-stripper',
        why: 'Cheaper, with a crimper, for 10–22 AWG.',
      },
    ],
    faqs: [
      {
        question: 'What sizes does the Klein 11046 strip?',
        answer: 'It cuts and strips 16–26 AWG stranded wire, per the listing.',
      },
      {
        question: 'Does the Klein 11046 work on solid wire?',
        answer:
          'The listing states only a stranded range. Solid wire of the same gauge is slightly thinner than stranded, so test on a scrap before relying on it.',
      },
      {
        question: 'How long is the Klein 11046?',
        answer: '6.25 inches, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/4180DSXVSOL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B00CXKOEQ6',
    slug: 'klein-11061-self-adjusting-wire-stripper',
    title: 'Klein Tools 11061 Self-Adjusting Stripper',
    fullTitle:
      'Klein Tools 11061 8-Inch Self-Adjusting Wire Stripper/Cutter | Heavy-Duty Stripper/Cutter for 10-20 AWG Solid, 12-22 AWG Stranded, and 12/2 and 14/3 Romex Wire',
    brand: 'Klein Tools',
    category: 'accessory',
    award: 'Best for Thick Power Leads',
    rank: 106,
    ourScore: 8.2,
    priceTier: '$$',
    featured: false,
    tagline: 'One-squeeze stripping for the heavy end: 10–20 AWG solid.',
    excerpt:
      'A self-adjusting stripper for 10–20 AWG solid and 12–22 AWG stranded wire. Per the listing it has a tension dial, a strip-length stopper and a cutter for up to 8 AWG solid wire.',
    bestFor: 'Battery leads, power supply wiring and bench jobs with heavy wire.',
    pros: [
      'One-handed, one-squeeze stripping',
      'Tension dial for different wire sizes',
      'Strip-length stopper',
      'Cutter rated to 8 AWG solid',
    ],
    cons: [
      '22 AWG stranded is its thinnest size',
      'Title and bullets differ on one house-cable size',
      'Heavy for small electronics work',
    ],
    features: [
      '10–20 AWG solid, 12–22 AWG stranded',
      'Tension adjustment dial',
      'Adjustable length stopper',
      'Built-in cutter to 8 AWG solid',
    ],
    verdict:
      'This is the stripper for the thick wire around an electronics project: battery leads, power supply cables, motor wiring. It grips and strips in one squeeze, a dial sets how hard it bites, and a stopper keeps the bare length the same on every end. Its thinnest stated size is 22 AWG stranded, so it does not replace a fine-wire stripper. One small flaw in the listing: the title names 14/3 house cable and the bullets name 14/2. That does not touch the single-wire range you would use it for.',
    roundupNote:
      'Self-adjusting, for 10–20 AWG solid and 12–22 AWG stranded, with a tension dial and a length stopper. The pick for battery and power leads. Too coarse for jumper wire.',
    inTheBox: ['Self-adjusting wire stripper/cutter'],
    firstSteps:
      'Set the stopper for your strip length and try a scrap. If the insulation tears or strands break, lower the tension with the dial. Use the built-in cutter for heavy wire.',
    alternatives: [
      {
        slug: 'irwin-vise-grip-self-adjusting-wire-stripper',
        why: 'Self-adjusting too, and reaches thinner wire: down to 24 AWG.',
      },
      {
        slug: 'klein-11046-wire-stripper',
        why: 'A compact notched stripper for 16–26 AWG stranded.',
      },
    ],
    faqs: [
      {
        question: 'What wire does the Klein 11061 strip?',
        answer:
          'Per the listing, 10–20 AWG solid wire and 12–22 AWG stranded wire, plus non-metallic sheathed house cable.',
      },
      {
        question: 'What is the tension dial for?',
        answer:
          'It changes how firmly the jaws bite. Lower it for thin or soft insulation and raise it for thick insulation.',
      },
      {
        question: 'Can the Klein 11061 strip 24 or 26 AWG wire?',
        answer: 'It is not listed for it. The thinnest stated size is 22 AWG stranded.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31Y7hIOkaoL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B07D25N45F',
    slug: 'dowell-22-30-awg-wire-stripper',
    title: 'DOWELL 22–30 AWG Wire Stripper',
    fullTitle:
      'DOWELL Wire Stripper, 22-30 AWG Wire Cutter, Stripping Tool | Strips 22-30 AWG wires, cuts copper/fine iron, safety lock, stainless steel, ergonomic TPE handle',
    brand: 'DOWELL',
    category: 'accessory',
    award: 'Best Budget Fine-Wire Stripper',
    rank: 107,
    ourScore: 8.0,
    priceTier: '$',
    featured: false,
    tagline: 'A low-cost stripper for 22–30 AWG.',
    excerpt:
      'A 7-inch stripper and cutter for 22–30 AWG wire with a safety lock. Stainless steel with a TPE handle, per the listing.',
    bestFor: 'A first kit or a second stripper for thin wire.',
    pros: [
      'Covers 22–30 AWG, the electronics range',
      'Safety lock keeps it closed in a drawer',
      'Cuts copper and fine iron wire, per the listing',
      'Low cost',
    ],
    cons: [
      'Listing does not separate solid and stranded sizes',
      'No warranty stated',
      'Materials described only in general terms',
    ],
    features: [
      '22–30 AWG stripping',
      'Wire cutter',
      'Safety lock',
      'Stainless steel, TPE handle, 7 in',
    ],
    verdict:
      'If the only wire you strip is thin, this covers it for little money: 22 to 30 AWG, a cutter and a lock. That range is exactly what a general 10–22 AWG stripper leaves out, so the two make a sensible pair. The listing is thinner than the Klein and ENGINEER ones. It gives one range without saying whether it means solid or stranded wire, and it states no warranty. Test each hole on a scrap of your own wire before trusting it.',
    roundupNote:
      'The budget way into fine wire: 22–30 AWG with a cutter and a safety lock. The listing gives one range without separating solid and stranded, and states no warranty.',
    inTheBox: ['Wire stripper/cutter'],
    firstSteps:
      'Strip a scrap of each wire you use and note which hole gives a clean pull with no lost strands. Mark that hole with a paint pen if the printed numbers are hard to read.',
    alternatives: [
      {
        slug: 'klein-11057-fine-wire-stripper',
        why: 'A similar range with separate solid and stranded scales.',
      },
      {
        slug: 'wgge-wg-015-wire-stripper',
        why: 'The low-cost partner for thicker wire, 10–22 AWG, with a crimper.',
      },
    ],
    faqs: [
      {
        question: 'What sizes does the DOWELL stripper cover?',
        answer: '22 to 30 AWG, per the listing. It does not say whether that range is for solid or stranded wire.',
      },
      {
        question: 'Does it lock closed?',
        answer: 'Yes. The listing describes a safety lock for when it is not in use.',
      },
      {
        question: 'Can it cut wire?',
        answer: 'Yes. The listing says it cuts copper wire and fine iron wire.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41tgz4scEbL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B000GTMZHG',
    slug: 'klein-d275-5-flush-cutter',
    title: 'Klein Tools D275-5 Flush Cutter',
    fullTitle:
      'Klein Tools D275-5 Diagonal Flush Cutting Pliers, 5-Inch | Made in USA, Diagonal Flush Cutters for Micro Wire and Compact Zip Tie Cutting Ultra-Slim Precision, Work in Confined Areas',
    brand: 'Klein Tools',
    category: 'accessory',
    award: 'Best Flush Cutter for Kits',
    rank: 108,
    ourScore: 8.8,
    priceTier: '$',
    featured: false,
    tagline: 'A slim 5-inch cutter that trims leads flat to the joint.',
    excerpt:
      'A 5-inch diagonal flush cutter for wire up to 16 AWG. Per the listing it makes a flat, flush cut, pinches the offcut to reduce fly-off, and has a slim profile for tight spots.',
    bestFor: 'Trimming component leads after soldering a through-hole kit.',
    pros: [
      'Flat, flush cut, per the listing',
      'Pinch-cut design reduces flying offcuts',
      'Slim head reaches between parts',
      'Made in USA, per the listing',
    ],
    cons: [
      'Rated to 16 AWG; not for thick or hard wire',
      'Listing does not state the steel or its hardness',
      'Single cutter, no spare',
    ],
    features: [
      'Flush cutting, up to 16 AWG',
      '5 in, slim profile',
      'Pinch cutting to limit fly-off',
      'Also cuts zip ties flush',
    ],
    verdict:
      'After you solder a through-hole part, the legs stick out of the board and have to come off. A flush cutter does it level with the joint, where ordinary side cutters leave a sharp stub. The D275-5 is the simple, well-described version of that tool: 5 inches, slim enough to get between parts, rated to 16 AWG. The pinch-cut detail matters more than it sounds, because clipped leads otherwise fly across the room. Keep it for copper leads and thin wire; hard steel pins will dent the edge.',
    roundupNote:
      'A slim 5-inch flush cutter rated to 16 AWG. Cuts leads flat and pinches the offcut so it does not fly, per the listing. The straightforward pick for kit building.',
    inTheBox: ['Flush cutter'],
    firstSteps:
      'Put the flat side of the jaws against the board and cut just above the solder joint, not into it. Cup your other hand over the lead or point it at the bench. Wear safety glasses.',
    alternatives: [
      {
        slug: 'knipex-78-61-125-super-knips',
        why: 'Harder edges and a finer build, for daily use.',
      },
      {
        slug: 'hakko-chp-170-micro-cutter-2-pack',
        why: 'Two cutters in one pack: one for leads, one for everything else.',
      },
    ],
    faqs: [
      {
        question: 'What can the Klein D275-5 cut?',
        answer:
          'Small wire up to 16 AWG, zip ties and other fine material, per the listing. It is not made for hard steel wire.',
      },
      {
        question: 'What is a flush cutter?',
        answer:
          'A cutter with one flat face, so the cut end is level instead of pointed. On a circuit board that means no sharp stub above the joint.',
      },
      {
        question: 'Does the D275-5 stop leads flying off?',
        answer: 'The listing says the pinch-cutting design minimises fly-off. Wear eye protection anyway.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31isYtaDdML.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B0048F601Q',
    slug: 'knipex-78-61-125-super-knips',
    title: 'KNIPEX Electronics Super Knips 78 61 125',
    fullTitle:
      'KNIPEX Tools 78 61 125 5-Inch Electronics Super Knips Comfort Grip | Electronic Super Knips Precision Flush Cut Pliers, German Engineering',
    brand: 'KNIPEX',
    category: 'accessory',
    award: 'Best Premium Flush Cutter',
    rank: 109,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Hardened, bevel-free edges for people who cut all day.',
    excerpt:
      'A 5-inch precision flush cutter. Per the listing the edges are induction hardened to about 64 HRC and ground without a bevel, with an opening spring and a restricted opening.',
    bestFor: 'Regular bench work where a cutter gets used every session.',
    pros: [
      'Edge hardness stated: about 64 HRC',
      'Ground without bevel for a true flush cut',
      'Opening spring with restricted opening',
      'Listed as suitable for fibre optic cable',
    ],
    cons: [
      'Listing gives no maximum wire size',
      'Costs several times a basic flush cutter',
      'Fine edges: keep it away from hard steel',
    ],
    features: [
      'Flush cut, no bevel',
      'Edges about 64 HRC',
      'Opening spring, restricted opening',
      '5 in, comfort grips',
    ],
    verdict:
      'A cheap flush cutter works well until the edge rolls, and then it starts to crush leads instead of cutting them. The Super Knips is what you buy to stop replacing cutters. The listing gives a hardness figure, about 64 HRC, and describes edges ground without a bevel, which is what produces a truly flat cut. The spring opens the jaws only as far as needed, so small hands and small parts stay in control. The listing never states a maximum wire size, so treat it as a lead and fine-wire cutter.',
    roundupNote:
      'The long-term cutter: edges hardened to about 64 HRC and ground without a bevel, with a restricted-opening spring. The listing gives no maximum wire size, so keep it for leads and fine wire.',
    inTheBox: ['Flush cutter'],
    firstSteps:
      'Use it only on copper leads and fine wire. Cut with the middle of the blades, not the very tip. Keep a cheap cutter for zip ties, steel pins and anything you are unsure about.',
    alternatives: [
      {
        slug: 'klein-d275-5-flush-cutter',
        why: 'A stated 16 AWG rating at a much lower cost.',
      },
      {
        slug: 'hakko-chp-170-micro-cutter-2-pack',
        why: 'Two cutters with stated hardness and cutting capacity.',
      },
    ],
    faqs: [
      {
        question: 'How hard are the KNIPEX Super Knips edges?',
        answer: 'About 64 HRC, induction hardened, per the listing.',
      },
      {
        question: 'What does "without bevel" mean?',
        answer:
          'The cutting edges are ground flat on one side, so the cut end is level. A bevelled cutter leaves a small point.',
      },
      {
        question: 'What is the largest wire the Super Knips can cut?',
        answer:
          'The listing does not say. It is built for electronics leads and fine wire; do not use it on hard steel.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31ZXNpw0cRL.jpg',
    imageWidth: 500,
    imageHeight: 261,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B079K874CQ',
    slug: 'ifixit-precision-tweezers-set',
    title: 'iFixit Precision Tweezers Set',
    fullTitle:
      'iFixit Precision Tweezers Set - Extra Fine, Angled, Blunt Tips | Precision repair set with 3 antistatic tweezers to repair electronic devices compatible with smartphone, tablet, PS4, PC',
    brand: 'iFixit',
    category: 'accessory',
    award: 'Best Tweezers Set for Electronics',
    rank: 110,
    ourScore: 8.6,
    priceTier: '$',
    featured: false,
    tagline: 'Three shapes that cover nearly every small part.',
    excerpt:
      'Three anti-static tweezers: extra fine, angled and flat. They come in a fabric storage bag and are covered by iFixit\'s lifetime warranty, per the listing.',
    bestFor: 'Placing surface-mount parts and handling small hardware.',
    pros: [
      'Three useful shapes: extra fine, angled, flat',
      'Anti-static coating, per the listing',
      'Lifetime warranty stated',
      'Storage bag included',
    ],
    cons: [
      'Listing gives no lengths or tip sizes',
      'No resistance figure for the coating',
      'Three pieces only',
    ],
    features: [
      'Extra fine, angled and flat tweezers',
      'Anti-static coating',
      'Fabric storage bag',
      'Lifetime warranty',
    ],
    verdict:
      'You need tweezers the day you place your first surface-mount part, and three shapes do nearly all of it. The extra-fine pair picks up chip resistors, the angled pair reaches in without your hand blocking the view, and the flat pair holds wire and larger parts. This set is exactly those three, with a coating the listing calls anti-static and a lifetime warranty. What the listing leaves out is measurement: no lengths, no tip widths and no resistance value for the coating.',
    roundupNote:
      'Three anti-static tweezers in the shapes that matter: extra fine, angled, flat. Storage bag and lifetime warranty, per the listing. No lengths or coating resistance are given.',
    inTheBox: ['Extra-fine tweezers', 'Angled tweezers', 'Flat tweezers', 'Fabric storage bag'],
    firstSteps:
      'Keep the tip guards on when the tweezers are stored: a bent tip will not hold a small part. Hold parts by their sides, not their ends, so the pads stay clear for the iron.',
    alternatives: [
      {
        slug: 'kaverme-precision-tweezers-3-pack',
        why: 'Three tweezers in similar shapes at a lower cost.',
      },
      {
        slug: 'xool-esd-tweezers-set-10-piece',
        why: 'Ten pieces, if you want more tip shapes.',
      },
    ],
    faqs: [
      {
        question: 'Which tweezers are in the iFixit set?',
        answer: 'Extra fine, angled and flat, per the listing, with a fabric storage bag.',
      },
      {
        question: 'Are the iFixit tweezers ESD safe?',
        answer:
          'The listing describes an anti-static protective coating. It does not give a resistance figure.',
      },
      {
        question: 'Which tweezers are best for SMD parts?',
        answer:
          'An extra-fine straight pair for small chip parts and an angled pair for reaching between components.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31pN2G7QBLL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B081S8V6MM',
    slug: 'hakko-chp-170-micro-cutter-2-pack',
    title: 'Hakko CHP-170 Micro Cutter (2-Pack)',
    fullTitle: 'Hakko CHP-170-2PK#2 - Micro Soft Wire Cutter, Pack of 2',
    brand: 'Hakko',
    category: 'accessory',
    award: 'Best Value Brand-Name Cutter',
    rank: 111,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'Two Hakko micro cutters with the numbers written down.',
    excerpt:
      'A pack of two CHP-170 micro cutters for soft wire. The listing states a 16 AWG maximum cutting diameter, a Rockwell hardness of 56 and a cutting force of 5 kg.',
    bestFor: 'A cutter for the bench and a spare for the toolbox.',
    pros: [
      'Two cutters in the pack',
      'Cutting capacity stated: 16 AWG',
      'Hardness stated: 56 Rockwell',
      'From a soldering-station maker',
    ],
    cons: [
      'Listing is five short lines, with no word on grips or spring',
      'For soft wire only',
      'Sold by a marketplace seller',
    ],
    features: [
      'Pack of 2 micro cutters',
      '16 AWG maximum cutting diameter',
      'Rockwell hardness 56',
      'Cutting force 5 kg',
    ],
    verdict:
      'The CHP-170 is a small cutter for soft wire, and this pack holds two. The listing is short and specific, which is the useful kind of short: 16 AWG at most, hardness 56, 5 kg of cutting force. That hardness is lower than the KNIPEX figure, so on paper the edge is softer. Having two makes up for it. Keep one for component leads only and let the other take the zip ties and the abuse.',
    roundupNote:
      'Two Hakko micro cutters with stated limits: 16 AWG, hardness 56, 5 kg cutting force. One for leads, one for everything else. The listing says nothing about grips or a spring.',
    inTheBox: ['2 micro cutters'],
    firstSteps:
      'Mark one cutter for copper leads only. Cut with the flat face toward the board. Never cut steel wire, guitar strings or hardened pins with either one.',
    alternatives: [
      {
        slug: 'klein-d275-5-flush-cutter',
        why: 'A single cutter with the same 16 AWG rating.',
      },
      {
        slug: 'knipex-78-61-125-super-knips',
        why: 'One premium cutter with harder edges, about 64 HRC.',
      },
    ],
    faqs: [
      {
        question: 'What is the largest wire the Hakko CHP-170 can cut?',
        answer: '16 AWG soft wire, per the listing.',
      },
      {
        question: 'How many cutters are in this pack?',
        answer: 'Two.',
      },
      {
        question: 'How hard is the CHP-170 blade?',
        answer: 'The listing gives a Rockwell hardness of 56.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/21PrpUjyD1L.jpg',
    imageWidth: 500,
    imageHeight: 375,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B0BNNGC3Q2',
    slug: 'kaverme-precision-tweezers-3-pack',
    title: 'Kaverme Precision Tweezers (3)',
    fullTitle:
      'kaverme 3PCS Precision Tweezers Set, Upgraded Anti-Static Stainless Steel | Tweezers for Electronics, Soldering, Laboratory Work, Jewelry-Making, Model, Craft',
    brand: 'Kaverme',
    category: 'accessory',
    award: 'Best Budget Tweezers',
    rank: 112,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Straight, curved and flat, for very little.',
    excerpt:
      'Three stainless steel tweezers with an anti-static coating: one straight, one curved, one flat. Each tip has a plastic cover and the set comes in a storage bag, per the listing.',
    bestFor: 'A first set of tweezers for kit building.',
    pros: [
      'Straight, curved and flat tips',
      'Stainless steel with anti-static coating, per the listing',
      'Tip covers on every pair',
      'Low cost',
    ],
    cons: [
      'No resistance figure for the coating',
      'Listing gives no tip sizes',
      'No warranty stated',
    ],
    features: [
      '3 tweezers: straight, curved, flat',
      'Stainless steel, anti-static coating',
      'Plastic tip covers',
      'Storage bag',
    ],
    verdict:
      'Tweezers do not need to cost much to be useful on a kit. This set gives the three basic shapes, each with a cover over the tip, in a bag. The listing calls the black coating anti-static and non-magnetic and stops there, with no resistance value, so do not treat these as certified ESD tools. For holding a resistor while you solder one leg, or fishing a dropped screw out of a case, they are all a beginner needs.',
    roundupNote:
      'Three low-cost tweezers, straight, curved and flat, with tip covers and a bag. The coating is described as anti-static with no figure given. Plenty for kit building.',
    inTheBox: ['Straight tweezers', 'Curved tweezers', 'Flat tweezers', 'Storage bag'],
    firstSteps:
      'Check that the tips of each pair meet evenly. Put the covers back on after use. Do not use tweezers to pry: the tips bend and then drop small parts.',
    alternatives: [
      {
        slug: 'ifixit-precision-tweezers-set',
        why: 'Three tweezers with a lifetime warranty.',
      },
      {
        slug: 'xool-esd-tweezers-set-10-piece',
        why: 'Ten pieces in a canvas pouch.',
      },
    ],
    faqs: [
      {
        question: 'What is in the Kaverme tweezers set?',
        answer: 'One straight, one curved and one flat tweezer, with tip covers and a storage bag, per the listing.',
      },
      {
        question: 'Are these tweezers ESD safe?',
        answer:
          'The listing describes an anti-static coating and gives no resistance figure, so the claim cannot be checked from the listing.',
      },
      {
        question: 'Are the tweezers magnetic?',
        answer: 'The listing describes the coating as non-magnetic.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31+9Q6cv3dL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B0BBML9M2V',
    slug: 'kata-micro-flush-cutters-2-pack',
    title: 'KATA Micro Flush Cutters (2-Pack)',
    fullTitle:
      'KATA Micro Wire Cutters, 5-Inch Precision Flush Cutter Tool for Electronics | 2-Pack Mini Snips Pliers for Crafting, Jewelry Making, Model Kit, 3D Printing, DIY Crafts, Zip Ties, and Soft Wire Trimming',
    brand: 'KATA',
    category: 'accessory',
    award: 'Best Budget Flush Cutters',
    rank: 113,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    // Out of stock on Amazon US since 21 Dec 2026; off the lists until it is back.
    unlisted: true,
    tagline: 'Two spring-loaded cutters with safety caps.',
    excerpt:
      'Two 5-inch flush cutters for soft wire up to 16 AWG. Per the listing the blades are 2.5 mm manganese steel with a 10 mm angled jaw, spring loaded, and each has a plastic safety cap.',
    bestFor: 'Kit builders who want a spare, or a cutter per workspace.',
    pros: [
      'Two cutters in the pack',
      'Blade steel, thickness and jaw length stated',
      'Spring loaded',
      'Safety cap for each cutter',
    ],
    cons: [
      'Soft wire only; listing warns against steel',
      'No hardness figure',
      'No warranty stated',
    ],
    features: [
      '2 flush cutters, 5 in',
      'Up to 16 AWG (1.3 mm) soft wire',
      '2.5 mm manganese steel, 10 mm angled jaw',
      'Spring loaded, TPR grips, safety caps',
    ],
    verdict:
      'Low-cost flush cutters are close to a consumable, and this pack treats them that way: two of them, capped, for very little. The listing is more specific than most at this level. It names the steel, the blade thickness, the jaw length and the 16 AWG limit, and it warns you off steel and stainless wire. What it does not give is a hardness number, so there is no way to compare edge life with the Hakko or the KNIPEX from the listing.',
    roundupNote:
      'Two capped, spring-loaded flush cutters for soft wire up to 16 AWG. Steel type and jaw size are stated; hardness is not. A cheap way to have a spare.',
    inTheBox: ['2 flush cutters', '2 safety caps'],
    firstSteps:
      'Leave the caps on in the toolbox. Use one cutter for component leads and the other for zip ties and plastic. Do not cut steel or stainless wire, as the listing warns.',
    alternatives: [
      {
        slug: 'hakko-chp-170-micro-cutter-2-pack',
        why: 'Another two-pack, with a stated hardness of 56.',
      },
      {
        slug: 'klein-d275-5-flush-cutter',
        why: 'One slim cutter with a pinch-cut design.',
      },
    ],
    faqs: [
      {
        question: 'What can the KATA micro cutters cut?',
        answer:
          'Soft wire up to 16 AWG (1.3 mm), component pins, zip ties and plastic, per the listing. Not steel or stainless wire.',
      },
      {
        question: 'How many cutters are included?',
        answer: 'Two, each with a plastic safety cap.',
      },
      {
        question: 'Are the KATA cutters spring loaded?',
        answer: 'Yes, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/416V3nSIAlL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },
  {
    asin: 'B07F2L5F3H',
    slug: 'xool-esd-tweezers-set-10-piece',
    title: 'XOOL ESD Tweezers Set (10)',
    fullTitle:
      'XOOL 10 PCS ESD Precision Tweezers Set, Anti-Static Stainless Steel Tweezers Kit for Electronics, Soldering, Craft, Jewelry, Model Building, Beauty',
    brand: 'XOOL',
    category: 'accessory',
    award: 'Best Large Tweezers Set',
    rank: 114,
    ourScore: 8.1,
    priceTier: '$',
    featured: false,
    tagline: 'Ten tweezers in a canvas pouch.',
    excerpt:
      'Ten stainless steel tweezers with a resistive ESD coating, tip covers and a canvas storage pouch. Two of the ten are curved tweezers the listing describes as suited to beauty use.',
    bestFor: 'A shared bench, or anyone who wants every tip shape on hand.',
    pros: [
      'Ten pieces',
      'Resistive ESD coating, per the listing',
      'Tip cover on each pair',
      'Canvas pouch keeps them together',
    ],
    cons: [
      'Listing does not name the ten shapes',
      'Two are described as beauty tweezers',
      'No resistance figure for the coating',
    ],
    features: [
      '10 stainless steel tweezers',
      'Resistive ESD coating',
      'Protective tip covers',
      'Canvas storage pouch',
    ],
    verdict:
      'Most people use two or three tweezers and ignore the rest of a big set. The case for ten is a bench that several people share, or a habit of bending tips. The listing describes a resistive ESD coating, hardened stainless steel and a cover for every tip. It does not list the ten shapes, and it says two of them are aimed at beauty use, so you are buying eight electronics tweezers and two extras. Check the photos for the shapes.',
    roundupNote:
      'Ten coated stainless tweezers with tip covers in a canvas pouch. More than one person needs, useful on a shared bench. The listing does not name the shapes, and two are beauty tweezers.',
    inTheBox: ['10 tweezers with tip covers', 'Canvas storage pouch'],
    firstSteps:
      'Pick out the fine straight pair and the fine angled pair and keep those two on the bench. Leave the rest in the pouch as spares.',
    alternatives: [
      {
        slug: 'ifixit-precision-tweezers-set',
        why: 'Three named shapes with a lifetime warranty.',
      },
      {
        slug: 'kaverme-precision-tweezers-3-pack',
        why: 'The three basic shapes for less.',
      },
    ],
    faqs: [
      {
        question: 'How many tweezers are in the XOOL set?',
        answer: 'Ten, in a canvas storage pouch, per the listing.',
      },
      {
        question: 'Which shapes are included?',
        answer:
          'The listing does not name them. It says two of the ten are curved tweezers suited to beauty use. Check the product photos.',
      },
      {
        question: 'Are the XOOL tweezers anti-static?',
        answer: 'The listing describes a resistive ESD coating on each tweezer and gives no resistance value.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/411Q77qalLL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-11',
  },

  // ---- Complete kits (iron + consumables in one box) ----
  {
    asin: 'B0H4QSBC4N',
    slug: 'qlouni-100w-smd-soldering-practice-kit-with-iron',
    title: 'QLOUNI 100W SMD Soldering Practice Kit with Iron',
    fullTitle:
      '100W Digital SMD/SMT Soldering Practice Kit for Beginners, 3 PCB Training Boards, 180–520°C Temp Control, Auto Sleep, 1206/0805/0603/0402 Training, QFP44 & SOP-14 IC Practice',
    brand: 'QLOUNI',
    category: 'practice',
    award: 'Best All-in-One Practice Kit',
    rank: 32,
    ourScore: 8.8,
    priceTier: '$$',
    featured: false,
    tagline: 'A digital iron and three SMD training boards in one box.',
    excerpt:
      'One of the few practice kits that ships with the iron: a 100W digital, temperature-controlled iron plus three surface-mount training boards that step down from 1206 to 0402 parts and finish with QFP44 and SOP-14 chips.',
    bestFor: 'Learners who want to start surface-mount practice without buying an iron separately.',
    pros: [
      'Digital iron with 180–520°C temperature control included',
      'Three boards graded from 1206 down to tiny 0402 parts',
      'QFP44 and SOP-14 IC footprints for real chip practice',
      'Auto sleep protects the tip between sessions',
    ],
    cons: [
      'Surface-mount only — fiddly for a very first solder',
      'Check the listing for which consumables are included',
    ],
    features: [
      '100W digital soldering iron, 180–520°C',
      '3 SMD/SMT PCB training boards',
      '1206 / 0805 / 0603 / 0402 component practice',
      'QFP44 and SOP-14 IC practice footprints',
    ],
    verdict:
      'Most practice kits leave you to buy the iron separately; this one does not. The graded boards are a sensible path from comfortable 1206 parts down to 0402 and fine-pitch ICs, and the digital iron has the temperature control that surface-mount work needs. It is a demanding first kit because everything is SMD, so absolute beginners may want a through-hole kit first — but for anyone ready for surface-mount, it is a genuinely complete starting point.',
    roundupNote:
      'The rare practice kit that ships with its own iron. Three graded SMD boards plus a 100W digital iron means one order takes you from nothing to practising surface-mount work.',
    inTheBox: [
      '100W digital soldering iron, 180–520°C',
      'Three SMD/SMT practice boards',
      'Surface-mount components from 1206 down to 0402',
      'QFP44 and SOP-14 IC practice footprints',
    ],
    firstSteps:
      'Set the iron around 320–340°C for leaded solder and start on the 1206 parts, which are large enough to hold with ordinary tweezers. Add flux generously, tack one corner, then finish the opposite side. Only move down to 0603 and 0402 once the larger parts sit flat and shiny every time; the fine-pitch ICs are best attempted with a drag-soldering technique and plenty of flux.',
    alternatives: [
      {
        slug: 'gikfun-smd-smt-welding-practice-board-ek7028',
        why: 'Much cheaper if you already own an iron and only need practice boards.',
      },
      {
        slug: 'elenco-practical-soldering-project-kit',
        why: 'A gentler start if surface-mount work feels like too big a first step — through-hole first, SMD later.',
      },
    ],
    faqs: [
      {
        question: 'Is this a good kit for a first-ever solder?',
        answer:
          'It is a demanding start, because everything on the boards is surface-mount. If you have never soldered, a through-hole kit first will make this one far less frustrating. If you are ready for SMD, having the iron included makes it excellent value.',
      },
      {
        question: 'What temperature should the included iron be set to?',
        answer:
          'Around 320–340°C suits leaded solder and small surface-mount parts, rising to about 350–370°C for lead-free. Use the lowest setting that lets the joint form in two or three seconds.',
      },
      {
        question: 'Does the kit include solder and flux?',
        answer:
          'Listings vary, so check the current one before ordering. Flux in particular is essential for surface-mount work — if it is not in the box, add a flux pen or paste to your order.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/513D2zJq8tL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B0D92PVDQH',
    slug: 'plusivo-60w-digital-soldering-iron-kit',
    title: 'Plusivo 60W Digital Soldering Iron Kit (21-in-1)',
    fullTitle:
      'Soldering Iron Kit, 60W LED Display Digital Solder Pen, 5 Replaceable Tips, 21-in-1 Fast Heating with Solder Wire, Stand, Desoldering Pump, for Electronics Repair Hobby DIY 120V US Plug from Plusivo',
    brand: 'Plusivo',
    category: 'tool',
    unlisted: true,
    award: 'Best Complete Starter Kit',
    rank: 33,
    ourScore: 8.7,
    priceTier: '$',
    featured: false,
    tagline: 'A digital-display iron plus the starter tools, in one kit.',
    excerpt:
      'A 60W iron with an LED temperature display, five replaceable tips, solder wire, a stand and a desoldering pump. It covers the essentials a beginner otherwise buys one by one — just add a practice kit.',
    bestFor: 'Beginners who want one purchase that covers the iron and the basic tools.',
    pros: [
      'LED display shows the set temperature',
      'Five replaceable tips for different joints',
      'Solder wire, stand and desoldering pump included',
      'A widely used iron kit in its category',
    ],
    cons: [
      'Pen-style iron, not a full bench station',
      'No practice board — pair it with a kit',
    ],
    features: [
      '60W digital solder pen with LED display',
      '5 replaceable tips',
      'Solder wire, stand and desoldering pump',
      '21-in-1 kit, 120V US plug',
    ],
    verdict:
      'If you are starting from nothing, this kit removes most of the shopping list in one go: an iron you can actually see the temperature on, a spread of tips, solder, a stand and a pump for fixing mistakes. A bench station holds heat more steadily for long sessions, but as a complete, low-cost way to get soldering it is hard to argue with. Add a practice kit and you are set.',
    roundupNote:
      'The best complete starter bundle at the low end. A digital pen with a readout plus the consumables a beginner otherwise forgets to order, in one box.',
    inTheBox: [
      '60W digital soldering iron with LED display',
      'Five replaceable tips',
      'Solder wire, stand and desoldering pump',
      '21-piece kit with assorted accessories, 120V plug',
    ],
    firstSteps:
      'Start at 320–340°C with leaded solder and fit the chisel tip rather than the fine one for general work. Use the included pump on a scrap joint before you need it in anger. The bundled solder is adequate for learning, but a spool of good 0.8 mm rosin-core wire is the first upgrade worth making.',
    alternatives: [
      {
        slug: 'crtsweker-100w-digital-soldering-station-kit',
        why: 'A proper bench station with helping hands for a little more money, if you have the desk space.',
      },
      {
        slug: 'meakest-60w-soldering-iron-premium-kit',
        why: 'Cheaper still, with flux paste included, if you want the lowest-risk way to try the hobby.',
      },
    ],
    faqs: [
      {
        question: 'Is a 60W pen iron enough for beginners?',
        answer:
          'Yes for practice kits, PCB work and general hobby soldering. Thick wires and large ground planes are where you would want a higher-wattage iron or a station.',
      },
      {
        question: 'What makes this different from a cheap unregulated iron?',
        answer:
          'The digital display and adjustable temperature. Knowing and setting the tip temperature is the single biggest step up from a basic plug-in iron that simply runs as hot as it runs.',
      },
      {
        question: 'Do you still need anything else?',
        answer:
          'A practice board to solder, and eventually better solder and a helping-hands holder. The kit covers the tools; it does not include anything to build.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/510KIpAw7wL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B09HXD4L14',
    slug: 'kepiog-100w-lcd-soldering-iron-kit',
    title: 'KEPIOG 100W LCD Soldering Iron Kit with Helping Hands',
    fullTitle:
      'Soldering Iron Kit, 100W High-Power LCD Digital Soldering Iron, Circuit Board Repair Soldering Kit with Magnifying Glass Helping Hands, Adjustable Temperature Solder Welding Tools',
    brand: 'KEPIOG',
    category: 'tool',
    award: 'Best Kit with Helping Hands',
    rank: 34,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'A 100W digital iron that comes with a magnifier third hand.',
    excerpt:
      'A 100W LCD digital iron with adjustable temperature, bundled with a magnifying-glass helping hands stand. The extra power recovers heat quickly, and the third hand holds your board while you work.',
    bestFor: 'Beginners who want power headroom and a board holder in the same box.',
    pros: [
      '100W recovers temperature quickly between joints',
      'LCD display with adjustable temperature',
      'Magnifying-glass helping hands included',
      'Handles both small PCB joints and heavier wires',
    ],
    cons: [
      'Pen-style iron rather than a bench station',
      'Bundle contents vary by listing option',
    ],
    features: [
      '100W LCD digital soldering iron',
      'Adjustable temperature control',
      'Magnifying glass helping hands',
      'Circuit-board repair kit bundle',
    ],
    verdict:
      'The helping hands are the quiet star here — holding the board steady is the upgrade beginners notice most, and this kit includes one with a magnifier. The 100W iron has enough headroom to stay hot on larger joints and wires. Check the listing option you choose, since bundle contents vary, but as a powerful all-in-one starter it is a strong pick.',
    roundupNote:
      'Bundles the thing most starter kits leave out: a magnifier and helping hands, alongside a 100W iron with an LCD readout.',
    inTheBox: [
      '100W LCD digital soldering iron',
      'Helping hands with magnifying glass',
      'Assorted tips and repair accessories',
      'Solder and consumables (check the current listing)',
    ],
    firstSteps:
      'Set the magnifier and arms up before your first joint and adjust them to your seated eye level — a magnifier at the wrong height gets ignored. Run the iron at a moderate temperature and let the 100W element handle recovery. Keep the board clamped rather than held; the whole point of the included arms is to free both hands.',
    alternatives: [
      {
        slug: 'meakest-60w-soldering-iron-premium-kit',
        why: 'A smaller bundle with solder, flux paste and a pump, if you already own a magnifier or helping hands.',
      },
      {
        slug: 'crtsweker-100w-digital-soldering-station-kit',
        why: 'Similar power in a bench station format, with a stand and a separate control unit.',
      },
    ],
    faqs: [
      {
        question: 'Is 100W too much for small electronics?',
        answer:
          'No. Wattage is about heat recovery, not tip temperature, and the iron is still regulated. Set a normal working temperature and the extra power simply means less stalling on bigger joints.',
      },
      {
        question: 'How useful is the included magnifier?',
        answer:
          'Genuinely useful for fine through-hole work and small surface-mount parts, and it doubles as a board holder. Fixed magnification is the limitation, but at this price it is a lot of bench for the money.',
      },
      {
        question: 'Is this a full soldering setup?',
        answer:
          'Close. You get the iron, the holder and accessories; add good solder, a brass-wool tip cleaner and something to practise on and the bench is complete.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51PSRaCG6GL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B0B3D96MN6',
    slug: 'meakest-60w-soldering-iron-premium-kit',
    title: 'MEAKEST 60W Soldering Iron Premium Kit (12-in-1)',
    fullTitle:
      'Soldering Iron Premium Kit, 60W Soldering Gun with Ceramic Heater, 12-in-1 Soldering Tool, Adjustable Temperature 200 to 450°C, Includes Soldering Iron Tip, Solder Wire, Pump and Paste',
    brand: 'MEAKEST',
    category: 'tool',
    award: 'Best Budget Complete Kit',
    rank: 35,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: 'Iron, solder, flux paste and a pump — the budget basics.',
    excerpt:
      'A 60W ceramic-heater iron with an adjustable 200–450°C dial, bundled with tips, solder wire, a desoldering pump and flux paste. The simplest, cheapest way to get every basic consumable in one box.',
    bestFor: 'Budget-minded first-timers testing whether soldering is for them.',
    pros: [
      'Adjustable 200–450°C temperature range',
      'Ceramic heater warms up quickly',
      'Solder wire, pump and flux paste included',
      'Very low-risk entry price',
    ],
    cons: [
      'Dial control, no digital temperature readout',
      'Budget build compared with a station',
    ],
    features: [
      '60W iron with ceramic heater',
      'Adjustable 200–450°C',
      'Tips, solder wire, desoldering pump, flux paste',
      '12-in-1 kit',
    ],
    verdict:
      'Not everyone wants to spend station money before they know they enjoy soldering. This kit covers the true basics — an adjustable iron, solder, flux paste and a pump — for very little. There is no digital readout and the build is budget-grade, so plan to upgrade if soldering sticks. As a first toe in the water, it does the job.',
    roundupNote:
      'The lowest-risk way to find out whether you enjoy soldering. Iron, solder, flux paste and a pump for less than the price of a restaurant meal.',
    inTheBox: [
      '60W iron with ceramic heater, adjustable 200–450°C',
      'Assorted soldering tips',
      'Solder wire and flux paste',
      'Desoldering pump — 12-in-1 kit',
    ],
    firstSteps:
      'Dial control means no readout, so calibrate by result rather than number: find the setting where solder flows in two or three seconds and mark it. Use the included flux sparingly on stubborn joints, and clean the tip often — budget irons oxidise faster, and a black tip is the most common reason a cheap iron feels dead.',
    alternatives: [
      {
        slug: 'q-ming-60w-soldering-iron-kit',
        why: 'A similar adjustable iron with five interchangeable tips, if you already have solder and flux.',
      },
      {
        slug: 'yihua-926-iii-soldering-station',
        why: 'The obvious upgrade once you know soldering will stick: steadier heat and a far better bundle.',
      },
    ],
    faqs: [
      {
        question: 'Is a dial-controlled iron good enough to learn on?',
        answer:
          'It is workable. You lose repeatability compared with a digital readout, but the important habit — adjusting until solder flows quickly without burning flux — is the same. Many people start here and upgrade later.',
      },
      {
        question: 'What is the flux paste for?',
        answer:
          'Flux cleans the metal so solder can wet it. Rosin-core solder contains some already, but a dab of extra paste rescues oxidised wire and old joints that refuse to take solder.',
      },
      {
        question: 'How long will this kit last?',
        answer:
          'Long enough to learn on. The build is budget-grade, so expect to replace tips and eventually the iron if soldering becomes regular — at which point a temperature-controlled station is the right next purchase.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51k0bP+5e6L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },

  // ---- Cordless / portable irons (2026-09) ----
  {
    asin: 'B096X6SG13',
    slug: 'pinecil-smart-mini-portable-soldering-iron',
    title: 'PINECIL Smart Mini Portable Soldering Iron',
    fullTitle: 'PINECIL – Smart Mini Portable Soldering Iron, Small',
    brand: 'PINE64',
    category: 'tool',
    award: 'Best USB-C Portable Iron',
    rank: 36,
    ourScore: 9.0,
    priceTier: '$',
    featured: false,
    tagline: 'A pocket-sized smart iron that runs from a USB-C charger or power bank.',
    excerpt:
      'A tiny, open-firmware smart iron that draws its power over USB-C instead of carrying a battery. Plug it into a strong USB-C charger or power bank and it heats fast, with proper temperature control in a pen you can drop in a pocket.',
    bestFor: 'Makers who want a genuinely portable iron and already carry USB-C power.',
    pros: [
      'Very small and light — true go-anywhere size',
      'Runs from USB-C chargers and power banks',
      'Proper temperature control and a small readout',
      'Open-source firmware with an active community',
    ],
    cons: [
      'No battery inside — performance depends on your power source',
      'Stand and extras are basic or sold separately',
    ],
    features: [
      'USB-C powered smart soldering iron',
      'Adjustable temperature with on-iron display',
      'Open-source firmware',
      'Pocket-sized pen format',
    ],
    verdict:
      'The Pinecil is the best portable iron for people who already live on USB-C. It is not cordless in the battery sense, but paired with a capable power bank it goes anywhere a battery iron does, and with a good charger at a desk it heats and recovers far better than its size suggests. Budget for a strong USB-C power source, because a weak one is the difference between a great iron and a sluggish one.',
    roundupNote:
      'The enthusiast favourite: a tiny open-firmware iron that turns any capable USB-C charger or power bank into a surprisingly serious soldering setup.',
    inTheBox: [
      'Pinecil soldering iron with display',
      'One soldering tip (check the current listing)',
      'USB-C powered — no battery inside',
      'Power supply, stand and solder not included',
    ],
    firstSteps:
      'Your power source decides how good this iron feels, so pair it with a USB-C charger or power bank that supplies high-wattage Power Delivery rather than a phone charger from a drawer. Set the sleep timeout short to protect the tip, explore the firmware settings once and then leave them, and pick up a spare tip shape early — its usefulness scales with tips, not settings.',
    alternatives: [
      {
        slug: 'fnirsi-hs-03-cordless-soldering-iron',
        why: 'A true battery iron, if you want to work without carrying a power bank.',
      },
      {
        slug: 'fnirsi-hs-02a-soldering-iron',
        why: 'Mains powered with 100W and six tips included, for a bench rather than a backpack.',
      },
    ],
    faqs: [
      {
        question: 'Is the Pinecil cordless?',
        answer:
          'Not in the battery sense — it has no internal battery and draws power over USB-C. With a capable power bank it is just as portable as a battery iron; with a good charger at a desk it performs like a compact smart iron.',
      },
      {
        question: 'What power supply does the Pinecil need?',
        answer:
          'A USB-C source that supports higher-wattage Power Delivery. A weak charger will still heat the iron, but it will recover slowly and feel underpowered on larger joints.',
      },
      {
        question: 'Why do people like the open-source firmware?',
        answer:
          'It means settings, sleep behaviour and the display can be customised, and the community keeps improving it. For most users the stock firmware is fine, but the option is part of the appeal.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/21bKPAjxqBL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B077ZXH8ZJ',
    slug: 'milwaukee-m12-soldering-iron',
    title: 'Milwaukee M12 Soldering Iron (Bare Tool)',
    fullTitle: 'M12 Soldering Iron (Bare Tool)',
    brand: 'Milwaukee',
    category: 'tool',
    award: 'Best for M12 Tool Owners',
    rank: 37,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'A jobsite-tough cordless iron for anyone already on the M12 battery system.',
    excerpt:
      'A rugged cordless soldering iron built on Milwaukee\'s M12 battery platform. It is sold as a bare tool, so it makes most sense if you already own M12 batteries — then it is a tough, truly cordless iron for automotive, electrical and field work.',
    bestFor: 'Electricians, installers and car hobbyists who already own M12 batteries.',
    pros: [
      'Truly cordless on the widely used M12 battery system',
      'Rugged build made for jobsite and vehicle work',
      'Shares batteries with other M12 tools',
      'Comfortable, tool-like handling',
    ],
    cons: [
      'Bare tool — battery and charger sold separately',
      'Bulkier than pen-style irons for fine PCB work',
    ],
    features: [
      'Cordless, M12 battery powered',
      'Sold as a bare tool (no battery or charger)',
      'Replaceable soldering tips',
      'Built for field and automotive repairs',
    ],
    verdict:
      'If you already have M12 batteries in the van or garage, this is the easiest cordless iron to justify: it slots into a system you own and handles wiring, connectors and field repairs with no cable. For delicate PCB work a slim pen iron is nicer to hold, and if you do not own M12 batteries the total cost climbs quickly — so this is a pick for existing Milwaukee users first.',
    roundupNote:
      'Here for people who already own M12 batteries. Slotting a rugged cordless iron into a battery platform you use daily is a far easier decision than buying into a new one.',
    inTheBox: [
      'M12 cordless soldering iron (bare tool)',
      'Soldering tip fitted',
      'No battery or charger included',
      'Solder and accessories not included',
    ],
    firstSteps:
      'Treat it as a field tool rather than a board-level iron: it shines on connectors, automotive wiring and repairs away from power. Bring a charged battery and a second if the job is long, and pair it with a butane or mains iron for anything fine-pitch, where a slim pen is easier to control.',
    alternatives: [
      {
        slug: 'lexivon-butane-soldering-iron-kit-lx-770',
        why: 'No batteries to charge at all, which suits vehicles, boats and remote work even better.',
      },
      {
        slug: 'fnirsi-hs-03-cordless-soldering-iron',
        why: 'Far cheaper as a complete tool, and better suited to electronics and fine joints.',
      },
    ],
    faqs: [
      {
        question: 'Does the M12 soldering iron include a battery?',
        answer:
          'No, it is sold as a bare tool. That keeps the price sensible for existing Milwaukee owners but means a battery and charger are extra if you are not already on the platform.',
      },
      {
        question: 'Is it suitable for circuit boards?',
        answer:
          'It will work, but it is built for field and automotive repair rather than delicate PCB work. A slim pen iron with fine tips gives far more control on small joints.',
      },
      {
        question: 'Who should buy this iron?',
        answer:
          'Electricians, installers and car hobbyists who already own M12 batteries and want a cordless iron that shares them. If you do not own any, a self-contained battery iron is better value.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/21ibO5MjffL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B07M9ZKK9T',
    slug: 'lexivon-butane-soldering-iron-kit-lx-770',
    title: 'LEXIVON Butane Soldering Iron Kit (LX-770)',
    fullTitle:
      'LEXIVON Butane Soldering Iron Multi-Purpose Kit | Cordless Self-Igniting Adjustable Flame 7-Tip Set | Pro Grade 125-Watt Equivalent (LX-770)',
    brand: 'LEXIVON',
    category: 'tool',
    award: 'Best Butane (No Charging)',
    rank: 38,
    ourScore: 8.2,
    priceTier: '$',
    featured: false,
    tagline: 'Gas-powered heat with no battery to charge and no outlet needed.',
    excerpt:
      'A butane-fuelled, self-igniting soldering iron with an adjustable flame and a seven-tip set. Because it runs on gas, it never needs charging — a favourite for car wiring, boats and remote repairs where there is no power at all.',
    bestFor: 'Automotive, marine and off-grid repairs where charging is not an option.',
    pros: [
      'No battery or outlet — just refill with butane',
      'Self-igniting with an adjustable flame',
      'Seven-tip multi-purpose set in the kit',
      'High heat output for wires and connectors',
    ],
    cons: [
      'Less precise temperature control than an electric iron',
      'Butane sold separately; not ideal for fine electronics',
    ],
    features: [
      'Butane-powered, self-igniting',
      'Adjustable flame',
      '7-tip multi-purpose set',
      '125-watt equivalent heat output',
    ],
    verdict:
      'A butane iron solves a problem no battery iron can: it keeps working as long as you have a can of gas. That makes the LEXIVON a great glovebox or boat-kit tool for heavier wires and connectors. It is the wrong choice for delicate circuit boards, where an electric iron with a readout gives you far more control — treat it as a specialist cordless tool, not your main electronics iron.',
    roundupNote:
      'The answer when there is no power and no way to charge. Gas keeps working in a van, on a boat or at the far end of a field, which no battery iron can promise.',
    inTheBox: [
      'Butane soldering iron with self-igniting ignition',
      'Seven-piece tip set including hot knife and blower attachments',
      'Storage case',
      'Butane fuel not included',
    ],
    firstSteps:
      'Fill with quality butane and let the iron stand for a minute before igniting so the gas settles. Set a small flame first and work up: too much gas gives you heat you cannot control on delicate work. Use it outdoors or with good ventilation, keep it away from anything flammable, and let it cool fully in the case before packing it away.',
    alternatives: [
      {
        slug: 'milwaukee-m12-soldering-iron',
        why: 'Cordless without an open flame, if you already own M12 batteries and work on vehicles.',
      },
      {
        slug: 'fnirsi-hs-03-cordless-soldering-iron',
        why: 'Precise, adjustable electronic temperature control, which butane cannot match for circuit boards.',
      },
    ],
    faqs: [
      {
        question: 'Is a butane soldering iron good for electronics?',
        answer:
          'It is workable for wires and connectors but a poor choice for circuit boards, because the heat is far harder to control than an electronically regulated tip. Keep it as a field tool and use an electric iron at the bench.',
      },
      {
        question: 'How long does a fill of butane last?',
        answer:
          'Long enough for a typical repair session, and refilling takes seconds with a standard butane can. The practical advantage is that a spare can weighs almost nothing and never needs charging.',
      },
      {
        question: 'What can the extra tips do?',
        answer:
          'The kit includes attachments beyond a plain soldering tip — hot knife and hot-air style heads — which makes it useful for cutting rope, shrinking tubing and small heat jobs as well as soldering.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51fNVstxlwL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B0H86CCCRK',
    slug: 'hoto-snapbloq-cordless-soldering-iron-kit',
    title: 'HOTO SNAPBLOQ I-A06 Cordless Soldering Iron Kit',
    fullTitle: 'HOTO SNAPBLOQ™ I-A06 Soldering Iron Kit (5-Piece), Cordless, Portable',
    brand: 'HOTO',
    category: 'tool',
    award: 'Best Design-Led Cordless Iron',
    rank: 39,
    ourScore: 8.4,
    priceTier: '$$',
    featured: false,
    tagline: 'A sleek, modular cordless iron from a design-focused tool brand.',
    excerpt:
      'A cordless soldering iron kit from HOTO\'s SNAPBLOQ range of modular, design-led tools. It pairs a tidy, portable form with interchangeable tips — a good-looking grab-and-go iron for desk repairs and small electronics.',
    bestFor: 'Hobbyists who want a neat, portable cordless iron that looks good on the desk.',
    pros: [
      'Cordless and genuinely portable',
      'Clean, design-led build from HOTO',
      'Part of a modular SNAPBLOQ tool range',
      'Five-piece kit ready to use',
    ],
    cons: [
      'Newer model with less long-term track record',
      'Battery runtime limits long bench sessions',
    ],
    features: [
      'Cordless, portable soldering iron',
      '5-piece kit',
      'Interchangeable soldering tips',
      'SNAPBLOQ modular tool range',
    ],
    verdict:
      'HOTO builds tools people are happy to leave out on the desk, and the SNAPBLOQ iron follows that pattern: tidy, portable and ready for quick electronics repairs. It is a newer model than the FNIRSI or Fanttik, so it has less of a track record, and like every battery iron it suits short jobs better than marathon sessions. If design matters to you, it is an appealing cordless option.',
    roundupNote:
      'The design-led option. HOTO builds tools people leave out on the desk, and the SNAPBLOQ iron brings that finish to a cordless kit that is ready to use out of the box.',
    inTheBox: [
      'SNAPBLOQ I-A06 cordless soldering iron',
      'Interchangeable tips',
      'Five-piece kit with stand and accessories',
      'Solder not included',
    ],
    firstSteps:
      'Charge fully, then use the first session for small, forgiving joints while you learn how quickly it recovers heat. Keep the tip tinned between jobs — compact irons lose tips to oxidation faster than bench stations because they cool quickly and often live in a drawer rather than a stand.',
    alternatives: [
      {
        slug: 'fnirsi-hs-03-cordless-soldering-iron',
        why: 'A longer track record, a bigger battery and more temperature levels for similar money.',
      },
      {
        slug: 'fanttik-t1-max-cordless-soldering-iron',
        why: 'The other premium-feeling cordless iron, with C210 precision tips for fine work.',
      },
    ],
    faqs: [
      {
        question: 'What is SNAPBLOQ?',
        answer:
          'It is HOTO\'s modular tool range, designed so tools in the family share a consistent design language and accessories. The soldering iron is one piece of that system rather than a standalone product line.',
      },
      {
        question: 'Is this iron good for beginners?',
        answer:
          'It is approachable and tidy, which suits a beginner doing small repairs. For learning at a bench, a mains station still gives steadier heat and unlimited session length.',
      },
      {
        question: 'How does it compare with the FNIRSI HS-03?',
        answer:
          'The FNIRSI has a longer track record, a larger battery and a more informative display; the HOTO wins on design and kit presentation. Both suit portable repair work rather than heavy bench sessions.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41HqBviyyhL.jpg',
    imageWidth: 400,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },

  // ---- Soldering stations (2026-09) ----
  {
    asin: 'B0D4DJW54S',
    slug: 'hakko-fx888dx-digital-soldering-station',
    title: 'Hakko FX-888DX Digital Soldering Station',
    fullTitle: 'Hakko FX888DX-010 - Digital Soldering Station with Rotary Encoder',
    brand: 'Hakko',
    category: 'tool',
    award: 'Best Pro-Grade Station',
    rank: 40,
    ourScore: 9.4,
    priceTier: '$$$',
    featured: true,
    tagline: 'The classic hobbyist-to-pro bench station, now with a rotary dial.',
    excerpt:
      'Hakko\'s FX-888DX is one of the most recommended bench stations for serious electronics work: a digital station with a 65W iron, stable temperature control, ESD-safe design and a rotary encoder that makes setting temperature quick and simple.',
    bestFor: 'Serious hobbyists and repair benches that want a proven, long-lasting station.',
    pros: [
      'Stable, precise temperature control',
      'Rotary encoder makes temperature changes quick',
      'ESD-safe design for sensitive electronics',
      'Huge range of Hakko tips available',
    ],
    cons: [
      'Premium price compared with budget stations',
      'Fewer bundled extras than kit-style stations',
    ],
    features: [
      'Digital station with a 65W iron',
      'Rotary encoder temperature control',
      'ESD-safe',
      'Uses Hakko T18-series tips',
    ],
    verdict:
      'The FX-888 line has been a default recommendation on electronics benches for years, and the DX version keeps what made it great: rock-steady heat, a comfortable iron and an enormous tip range. The rotary encoder makes it quicker to set than older button-driven models. It costs more than budget stations and does not come loaded with extras, but it is the kind of station you buy once.',
    roundupNote:
      'Top of the ranking because it is the station people stop shopping after. Steady heat, a comfortable iron and an enormous T18 tip range make it a bench fixture rather than a purchase you revisit.',
    inTheBox: [
      'Digital station with the 65W FX-8801 iron',
      'Iron holder with cleaning wire and sponge',
      'Starter T18 tip fitted',
      'Solder and extra tips not included',
    ],
    firstSteps:
      'Use the rotary encoder to set a working temperature and then leave it alone — the FX-888DX holds it well, so chasing the dial is unnecessary. Use the coiled cleaning wire rather than only the sponge; it removes oxide without the thermal shock of a wet sponge. Buy one extra T18 chisel tip early, because having the right shape makes a bigger difference than any setting.',
    alternatives: [
      {
        slug: 'weller-we1010na-soldering-station',
        why: 'The equally trusted alternative, worth choosing if you already own Weller tips or work somewhere standardised on Weller.',
      },
      {
        slug: 'yihua-939d-plus-digital-soldering-station',
        why: 'An ESD-safe station at a fraction of the price, for hobbyists who want precision without the premium.',
      },
    ],
    faqs: [
      {
        question: 'Is the Hakko FX-888DX worth it for a hobbyist?',
        answer:
          'If soldering is a regular hobby, it is easy to justify: stable heat, a light iron and tips for every job, all built to last. For someone who solders a few times a year, a budget station does the same work for much less.',
      },
      {
        question: 'What tips does the FX-888DX use?',
        answer:
          'Hakko T18-series tips, which come in a wide range of shapes and are widely available. That tip ecosystem is one of the main reasons the station stays useful for years.',
      },
      {
        question: 'Hakko FX-888DX or Weller WE1010NA?',
        answer:
          'Both are excellent. The Hakko wins on tip range and quick dial adjustment; the Weller suits anyone already in the Weller ecosystem. Our full comparison breaks down where each one pulls ahead.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/319cZZIybkL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-22',
  },
  {
    asin: 'B0DJR784YW',
    slug: 'crtsweker-100w-digital-soldering-station-kit',
    title: 'Crtsweker 100W Digital Soldering Station Kit',
    fullTitle:
      'Soldering Station, 100W Digital Display Soldering Iron Station Kit with 2 Helping Hands, 356°F - 896°F, Auto Sleep, °C/°F Conversion, Solder Wire, Tips, Stand, Pump, Tweezers, Tip Cleaner, Green',
    brand: 'Crtsweker',
    category: 'tool',
    award: 'Best Budget Station Kit',
    rank: 41,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'A 100W digital station with helping hands and consumables for a low price.',
    excerpt:
      'A 100W digital soldering station with a 356–896°F range, auto sleep and °C/°F display, bundled with two helping hands, solder, tips, a pump, tweezers and a tip cleaner. Everything a beginner needs to start on a bench, at a budget price.',
    bestFor: 'Beginners who want a digital station and the basic extras without spending much.',
    pros: [
      '100W digital station with a clear display',
      'Two helping hands, pump and tweezers included',
      'Auto sleep and °C/°F switching',
      'Strong value for a complete bench setup',
    ],
    cons: [
      'Budget-grade accessories and build',
      'Less established brand than YIHUA, Hakko or Weller',
    ],
    features: [
      '100W digital soldering station',
      '356–896°F (180–480°C)',
      'Auto sleep, °C/°F conversion',
      'Helping hands, solder, tips, pump, tweezers, tip cleaner',
    ],
    verdict:
      'For a first bench station on a tight budget, this kit covers a lot of ground: a 100W digital station that recovers heat well, plus the helping hands and consumables a beginner would otherwise buy separately. The accessories are budget-grade and the brand is less established than the big names, but as a complete starting setup it is excellent value.',
    roundupNote:
      'The most station for the least money here: 100W of heat recovery plus the helping hands, pump and consumables that beginners otherwise buy piecemeal.',
    inTheBox: [
      '100W digital soldering station, 356–896°F',
      'Two helping-hands holders',
      'Five tips, solder wire and desoldering pump',
      'Tweezers, sponge and tip cleaner',
    ],
    firstSteps:
      'Do not let the 100W rating tempt you into high settings — start at 315–340°C for leaded solder and let the wattage handle recovery between joints. Fit the helping hands before your first joint rather than after the board slides for the third time, and use the included pump to practise removing a joint deliberately, so desoldering is familiar before you need it.',
    alternatives: [
      {
        slug: 'yihua-926-iii-soldering-station',
        why: 'A better-known brand with a similar bundle, if you would rather buy the established name.',
      },
      {
        slug: 'meakest-60w-soldering-iron-premium-kit',
        why: 'Cheaper still and pen-style rather than a station, with solder and flux paste in the box.',
      },
    ],
    faqs: [
      {
        question: 'Is a 100W station overkill for beginners?',
        answer:
          'No. Wattage governs how quickly the tip recovers heat, not how hot it runs, so a regulated 100W station is simply less likely to stall on a big joint. You still set a normal working temperature.',
      },
      {
        question: 'How good are the included accessories?',
        answer:
          'Budget-grade but genuinely usable — the value is in having helping hands, a pump and solder in one box. Most people upgrade the solder and tweezers first as they get more serious.',
      },
      {
        question: 'Is the brand a concern?',
        answer:
          'It is a newer name rather than an established one, so it does not carry the track record of Hakko, Weller or YIHUA. As a first station at this price the trade-off is reasonable, but plan on a known brand if it becomes a daily tool.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51vdfzMttrL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B07RVMZNYR',
    slug: 'yihua-939d-plus-digital-soldering-station',
    title: 'YIHUA 939D+ Digital Soldering Station',
    fullTitle:
      'YIHUA 939D+ Digital Soldering Station, 75W Equivalent with Precision Heat Control (392°F to 896°F) and Built-in Transformer. ESD Safe, Lead Free with °C/°F display (Black)',
    brand: 'YIHUA',
    category: 'tool',
    award: 'Best ESD-Safe Value Station',
    rank: 42,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'A transformer-based, ESD-safe station for precise electronics work.',
    excerpt:
      'A digital soldering station with a built-in transformer, ESD-safe design and 392–896°F precision heat control. It trades the big accessory bundle for a sturdier, electronics-focused build that suits careful board work.',
    bestFor: 'Hobbyists stepping up to a sturdier, ESD-safe station for electronics.',
    pros: [
      'Built-in transformer design',
      'ESD-safe for sensitive components',
      'Precise 392–896°F temperature control',
      'Compact footprint with °C/°F display',
    ],
    cons: [
      'Fewer bundled accessories than the 926 III kit',
      '75W-equivalent — less headroom than 100W stations',
    ],
    features: [
      '75W-equivalent digital station',
      '392–896°F (200–480°C)',
      'Built-in transformer, ESD-safe',
      '°C/°F display',
    ],
    verdict:
      'The 939D+ is the YIHUA to choose when you care more about the station than the bundle. Its transformer-based, ESD-safe design and precise control make it a better fit for sensitive electronics than a kit-style station, and it stays compact on the bench. If you still need helping hands and consumables, the 926 III kit is better value; if you already have them, this is the more serious tool.',
    roundupNote:
      'The value pick for people who care about the station itself rather than the bundle: transformer-based, ESD-safe and precise, in a footprint that stays out of the way.',
    inTheBox: [
      '75W-equivalent digital station with built-in transformer',
      'Soldering iron and stand',
      'Starter tips and consumables (check the current listing)',
      'ESD-safe, °C/°F display',
    ],
    firstSteps:
      'Because this station is aimed at electronics rather than heavy wire, keep a fine or small chisel tip fitted and let the regulation do the work at 315–340°C. Ground your mat and, if you work on chips, add a wrist strap — the ESD-safe design only helps if the rest of the bench matches it. Check what consumables arrived; the box is leaner than kit-style stations.',
    alternatives: [
      {
        slug: 'yihua-926-iii-soldering-station',
        why: 'The same brand with helping hands, six tips and consumables included — better if you are starting from nothing.',
      },
      {
        slug: 'hakko-fx888dx-digital-soldering-station',
        why: 'A significant step up in build quality and tip range when you are ready to buy once and keep it.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between the YIHUA 939D+ and the 926 III?',
        answer:
          'The 939D+ is the more electronics-focused station: transformer-based, ESD-safe and compact. The 926 III is a kit — slightly less specialised, but it arrives with helping hands, tips and consumables, which is better value if you have no accessories yet.',
      },
      {
        question: 'Is 75W enough for hobby soldering?',
        answer:
          'For circuit boards, connectors and general electronics, yes. Thick wires and large ground planes benefit from a 100W station, but for the fine work this one targets it has ample headroom.',
      },
      {
        question: 'Does it work on thick wires?',
        answer:
          'It will, with a broad chisel tip and a little patience, but a higher-wattage station recovers heat faster on heavy joints. Match the tip to the wire before raising the temperature.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41l0ECVpfIL.jpg',
    imageWidth: 500,
    imageHeight: 498,
    updatedAt: '2026-09-15',
  },
  {
    asin: 'B0BX5KXBPD',
    slug: 'wep-882d-hot-air-rework-soldering-station',
    title: 'WEP 882D 2-in-1 Hot Air Rework & Soldering Station',
    fullTitle:
      'WEP 882D Soldering Iron Station 2-IN-1 SMD Hot Air Rework Station with 2 Spools of Solder Wire, 5 Soldering Tips, 3 Hot Air Nozzles, Brass Wool Tip Cleaner, Tweezers, Desoldering pump',
    brand: 'WEP',
    category: 'tool',
    award: 'Best 2-in-1 Hot Air Station',
    rank: 43,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'A soldering iron and SMD hot air rework gun in one bench unit.',
    excerpt:
      'A 2-in-1 station that combines a soldering iron with a hot air rework gun for surface-mount work, bundled with five tips, three hot air nozzles, solder, a brass tip cleaner, tweezers and a desoldering pump.',
    bestFor: 'Hobbyists moving into SMD rework who want iron and hot air in one unit.',
    pros: [
      'Soldering iron and hot air gun in one station',
      'Hot air makes SMD removal and reflow practical',
      'Five tips and three nozzles included',
      'Saves bench space versus two separate units',
    ],
    cons: [
      'More to learn than a simple iron',
      'Overkill if you only do through-hole work',
    ],
    features: [
      '2-in-1 soldering iron + hot air rework station',
      '5 soldering tips, 3 hot air nozzles',
      '2 spools of solder wire, brass wool tip cleaner',
      'Tweezers and desoldering pump',
    ],
    verdict:
      'Once you start working with surface-mount parts, hot air stops being a luxury: it lifts chips and reflows pads in a way no iron can. The WEP 882D puts that capability next to a regular soldering iron in one bench unit, with enough nozzles and tips to get going. If you only ever build through-hole kits it is more than you need — but for SMD practice and repair it is a smart, space-saving upgrade.',
    roundupNote:
      'Included because hot air stops being a luxury the moment you touch surface-mount parts. Having the iron and the rework gun in one unit saves both money and bench space.',
    inTheBox: [
      '2-in-1 soldering iron and hot air rework station',
      'Five soldering tips and three hot air nozzles',
      'Two spools of solder wire',
      'Brass wool tip cleaner, tweezers and desoldering pump',
    ],
    firstSteps:
      'Learn the hot air side on scrap boards before touching anything you care about. Start around 300–330°C with moderate airflow and a nozzle sized to the component, keep the nozzle moving, and preheat the area rather than blasting one spot. Practise lifting a part and refitting it; if the board discolours, your airflow is too high or you are too close.',
    alternatives: [
      {
        slug: 'yihua-939d-plus-digital-soldering-station',
        why: 'Cheaper and simpler if you only need a soldering iron and have no plans for surface-mount rework.',
      },
      {
        slug: 'hakko-fx888dx-digital-soldering-station',
        why: 'A better iron on its own, for people who would rather buy hot air separately later.',
      },
    ],
    faqs: [
      {
        question: 'What is hot air rework used for?',
        answer:
          'It heats a whole component at once so surface-mount parts can be removed or reflowed without touching each pin with an iron. It is the practical way to lift chips, connectors and small SMD parts without damaging pads.',
      },
      {
        question: 'Do beginners need a hot air station?',
        answer:
          'Not for through-hole kits. It becomes worth having when you start repairing devices or working with surface-mount components, which is when an iron alone stops being enough.',
      },
      {
        question: 'What temperature should the hot air be set to?',
        answer:
          'Commonly somewhere around 300–400°C depending on the part, nozzle and airflow. Start low, keep the nozzle moving and increase gradually — overheating lifts pads and warps plastic parts.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51K1RG-ctWL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-15',
  },

  // ---- Test & measurement: multimeters (2026-09) ----
  {
    asin: 'B01ISAMUA6',
    slug: 'astroai-am33d-digital-multimeter',
    title: 'AstroAI AM33D Digital Multimeter',
    fullTitle:
      'AstroAI Digital Multimeter Tester 2000 Counts with DC AC Voltmeter and Ohm Volt Amp Meter; Measures Voltage, Current, Resistance, Continuity and Diode, Blue',
    brand: 'AstroAI',
    category: 'test',
    award: 'Best Budget Multimeter',
    rank: 44,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'The inexpensive first meter that covers every check a kit builder needs.',
    excerpt:
      'A compact 2000-count meter that measures DC and AC voltage, current, resistance, continuity and diodes. It is the cheapest sensible way to stop guessing whether a joint, a battery or an LED is the problem.',
    bestFor: 'Kit builders and beginners who need a first meter for continuity and voltage checks.',
    pros: [
      'Covers voltage, current, resistance, continuity and diodes',
      'Continuity beeper makes checking joints fast',
      'Very low cost for a genuinely useful tool',
      'Small enough to live on the soldering bench',
    ],
    cons: [
      '2000-count resolution is basic for precision work',
      'Not rated for serious mains electrical work',
    ],
    features: [
      '2000-count digital display',
      'DC/AC voltage, DC current and resistance',
      'Continuity buzzer and diode test',
      'Test leads included',
    ],
    verdict:
      'Every soldering bench needs a meter, and this is the one to buy when you do not yet know how much you will use it. The continuity beeper alone finds most kit faults — a joint that looks fine but does not connect, or a solder bridge that shorts two pins. It will not satisfy an electrician, but for electronics hobby work it is all the meter many people ever need.',
    roundupNote:
      'The meter we suggest first because of the continuity beeper: it finds the unconnected joints and solder bridges behind most kit faults, for very little money.',
    inTheBox: [
      'AM33D digital multimeter',
      'Pair of test leads',
      'Battery fitted or included (check the current listing)',
      'User manual',
    ],
    firstSteps:
      'Learn continuity mode first — touch the probes together to hear the beep, then use it to check every suspicious joint on a board that does not work. Always power the circuit off before measuring resistance or continuity. When measuring current, move the red lead to the current socket and remember to move it back afterwards; leaving it there is the classic way to blow a meter fuse on the next voltage reading.',
    alternatives: [
      {
        slug: 'astroai-trms-6000-auto-ranging-multimeter',
        why: 'Auto-ranging, True RMS and capacitance for a small step up in price — less dial-turning and more measurements.',
      },
      {
        slug: 'klein-tools-mm325-multimeter',
        why: 'A tougher, trade-brand build if the meter will also come out for household electrical checks.',
      },
    ],
    faqs: [
      {
        question: 'Is a cheap multimeter good enough for soldering projects?',
        answer:
          'Yes. For kit building and hobby electronics you mostly check continuity, battery voltage and resistor values, and a 2000-count meter does all of that. Precision and safety ratings only start to matter for professional or mains work.',
      },
      {
        question: 'How do you test a solder joint with a multimeter?',
        answer:
          'With the circuit unpowered, set continuity mode and touch one probe to the component lead and the other to the track it should connect to. A beep means a connection; silence points to a cold or cracked joint. Also check neighbouring pins to catch solder bridges.',
      },
      {
        question: 'What does 2000 counts mean?',
        answer:
          'It is the display resolution: the meter can show up to 1999 before switching range. Higher-count meters show more digits at each range, which matters for precision measurements rather than everyday hobby checks.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41Ul9is2kxL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B071JL6LLL',
    slug: 'astroai-trms-6000-auto-ranging-multimeter',
    title: 'AstroAI True RMS 6000-Count Auto-Ranging Multimeter',
    fullTitle:
      'AstroAI Digital Multimeter, True RMS 6000 Counts Auto-Ranging Volt Meter for Automotive & Home Electrical Troubleshooting, AC/DC Voltage Current Resistance Continuity Capacitance Temperature Tester',
    brand: 'AstroAI',
    category: 'test',
    award: 'Best Value Multimeter',
    rank: 45,
    ourScore: 8.8,
    priceTier: '$',
    featured: true,
    tagline: 'Auto-ranging, True RMS and capacitance without leaving the budget bracket.',
    excerpt:
      'A 6000-count True RMS meter that picks its own range and adds capacitance and temperature to the usual voltage, current, resistance and continuity. It is the sweet spot for hobbyists who want one meter that covers electronics and household jobs.',
    bestFor: 'Hobbyists who want a single meter for electronics, cars and home troubleshooting.',
    pros: [
      'Auto-ranging removes most dial fiddling',
      'True RMS reads AC accurately on non-sine waveforms',
      'Capacitance and temperature modes included',
      '6000-count resolution for finer readings',
    ],
    cons: [
      'Auto-ranging is slightly slower to settle than manual',
      'Not a replacement for a professional-rated meter',
    ],
    features: [
      'True RMS, 6000-count display',
      'Auto-ranging',
      'AC/DC voltage and current, resistance, continuity',
      'Capacitance and temperature measurement',
    ],
    verdict:
      'This is the meter most hobbyists should buy. Auto-ranging means you choose what to measure rather than which range, True RMS keeps AC readings honest, and capacitance mode lets you check a suspect capacitor before blaming your soldering. It costs only a little more than a basic meter and removes the two things that make basic meters frustrating.',
    roundupNote:
      'Our overall pick for most benches: auto-ranging and True RMS remove the two frustrations of basic meters, and capacitance mode helps diagnose kits as well as test joints.',
    inTheBox: [
      'True RMS auto-ranging multimeter',
      'Test leads',
      'Temperature probe (check the current listing)',
      'Battery and user manual',
    ],
    firstSteps:
      'Use auto-ranging for everything at first, and switch to manual range only when a reading keeps hopping between ranges. Discharge capacitors before measuring them — a charged electrolytic can give a false reading or damage the meter. Keep a note of the resistance your test leads read when shorted together, and subtract it when you measure very low resistances.',
    alternatives: [
      {
        slug: 'astroai-am33d-digital-multimeter',
        why: 'Cheaper still if continuity and voltage checks are all you need.',
      },
      {
        slug: 'fluke-17b-plus-digital-multimeter',
        why: 'The buy-once professional option, with a safety rating and build quality for serious electrical work.',
      },
    ],
    faqs: [
      {
        question: 'What is True RMS and do I need it?',
        answer:
          'True RMS meters measure the real effective value of AC signals, including distorted waveforms from dimmers, motor drives and switching supplies. For batteries and DC electronics it makes no difference; for AC and anything with modern power electronics, it gives more trustworthy readings.',
      },
      {
        question: 'Is auto-ranging better than manual ranging?',
        answer:
          'For most people, yes — you pick the quantity and the meter picks the range. Manual ranging can be marginally faster for repeated readings at a known range, which is why some experienced users still prefer it.',
      },
      {
        question: 'Can it test capacitors from a kit?',
        answer:
          'Yes, within its capacitance range. Discharge the capacitor first and measure it out of circuit where possible, since other components in parallel will distort the reading.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51d2N7iy4BL.jpg',
    imageWidth: 440,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B0B57L9FNL',
    slug: 'klein-tools-mm325-multimeter',
    title: 'Klein Tools MM325 Manual-Ranging Multimeter',
    fullTitle:
      'Klein Tools MM325 Multimeter, Digital Manual-Ranging 600V AC/DC Voltage Tester, Tests Batteries, Current, Resistance, Diodes, and Continuity',
    brand: 'Klein Tools',
    category: 'test',
    award: 'Most Rugged Budget Meter',
    rank: 46,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'A trade-brand meter tough enough for the toolbox as well as the bench.',
    excerpt:
      'A manual-ranging meter from a brand electricians already trust, measuring AC/DC voltage to 600V, current, resistance, diodes, continuity and batteries. It is built to be dropped in a toolbox, not just to sit on a desk.',
    bestFor: 'People who want one sturdy meter for electronics and occasional household electrical checks.',
    pros: [
      'Trusted trade brand with a robust build',
      'Measures to 600V AC/DC',
      'Dedicated battery test function',
      'Simple, predictable manual ranging',
    ],
    cons: [
      'Manual ranging means choosing the range yourself',
      'No capacitance or temperature modes',
    ],
    features: [
      'Manual-ranging digital multimeter',
      '600V AC/DC voltage',
      'Current, resistance, diode and continuity',
      'Battery test function',
    ],
    verdict:
      'The MM325 is the meter for people whose multimeter lives in a toolbox rather than a drawer. Manual ranging is old-fashioned but predictable, the battery test is genuinely handy, and Klein builds for trade abuse. If you only do bench electronics, the auto-ranging AstroAI gives you more for the money; if the meter will travel, this is the tougher choice.',
    roundupNote:
      'The pick for a meter that lives in a toolbox as well as on the bench — a trade-brand build with a battery test function, at a budget price.',
    inTheBox: [
      'MM325 multimeter',
      'Test leads',
      'Batteries',
      'Instruction manual',
    ],
    firstSteps:
      'With manual ranging, start on a range above what you expect and step down until the reading resolves — starting too low only gives an overload indication, but it is a good habit for voltage. Use the battery test position rather than plain DC volts when checking cells, since it tests under a small load and gives a more honest picture of a tired battery.',
    alternatives: [
      {
        slug: 'astroai-trms-6000-auto-ranging-multimeter',
        why: 'Auto-ranging, True RMS and capacitance for bench electronics at a similar price.',
      },
      {
        slug: 'fluke-17b-plus-digital-multimeter',
        why: 'A professional meter with a higher voltage rating when household electrical work becomes regular.',
      },
    ],
    faqs: [
      {
        question: 'Is the Klein MM325 good for electronics?',
        answer:
          'Yes for the essentials — continuity, voltage, resistance and diode checks. It lacks capacitance and temperature modes, so a hobbyist who mainly builds kits may get more from an auto-ranging meter with those extras.',
      },
      {
        question: 'What does manual ranging mean?',
        answer:
          'You turn the dial to the range you expect, such as 20V for a 9V battery. It takes a moment more thought than auto-ranging, but the reading settles instantly and there are no surprises about which range the meter chose.',
      },
      {
        question: 'Can it test household outlets?',
        answer:
          'It measures AC voltage to 600V, so it can read an outlet, but mains work carries real risk. Follow the manual, use the correct socket and range, and leave anything beyond simple checks to a qualified electrician.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41IRyK7Ud3L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B0779621KZ',
    slug: 'fluke-17b-plus-digital-multimeter',
    title: 'Fluke 17B+ Digital Multimeter',
    fullTitle:
      'Fluke 17B+ Digital Multimeter, for Electrical Applications, Measures AC/DC Voltage 1000V, Current Measurements to 10A, Resistance, Continuity, Diode, Capacitance, Frequency, and Temperature Testing',
    brand: 'Fluke',
    category: 'test',
    award: 'Best Professional Multimeter',
    rank: 47,
    ourScore: 9.2,
    priceTier: '$$$',
    featured: false,
    tagline: 'The brand professionals trust, with capacitance, frequency and temperature built in.',
    excerpt:
      'A Fluke meter measuring AC/DC voltage to 1000V, current to 10A, resistance, continuity, diodes, capacitance, frequency and temperature. You are paying for accuracy, safety engineering and a meter that lasts for decades.',
    bestFor: 'Serious hobbyists and anyone doing regular electrical work who wants a buy-once meter.',
    pros: [
      'Fluke build quality and long-term reliability',
      'Measures to 1000V AC/DC and 10A',
      'Capacitance, frequency and temperature included',
      'Designed with electrical safety in mind',
    ],
    cons: [
      'Several times the price of a hobby meter',
      'More capability than kit building strictly needs',
    ],
    features: [
      'AC/DC voltage to 1000V, current to 10A',
      'Resistance, continuity and diode test',
      'Capacitance, frequency and temperature',
      'Test leads and temperature probe',
    ],
    verdict:
      'A Fluke is the meter people stop replacing. For pure kit building it is more than you need, but if you also work on household wiring, cars or anything where a wrong reading matters, the safety engineering and accuracy are worth paying for. Buy it when the meter has become a tool you rely on rather than an occasional helper.',
    roundupNote:
      'The buy-once meter. Overkill for kit building alone, but the one to own if the meter also comes out for household wiring or car electrics.',
    inTheBox: [
      'Fluke 17B+ multimeter',
      'Test leads',
      'Thermocouple temperature probe',
      'Batteries and manual',
    ],
    firstSteps:
      'Read the safety section of the manual once — a professional meter is only as safe as the way it is used, and the voltage ratings assume the correct sockets and leads. Keep the supplied leads rather than swapping in cheap ones, since the leads are part of the safety rating. For electronics, the capacitance and frequency modes are the features you will reach for most.',
    alternatives: [
      {
        slug: 'astroai-trms-6000-auto-ranging-multimeter',
        why: 'Most of the same measurements for a fraction of the price, if you only do hobby electronics.',
      },
      {
        slug: 'klein-tools-mm325-multimeter',
        why: 'A cheaper trade-brand meter for basic electrical and electronics checks.',
      },
    ],
    faqs: [
      {
        question: 'Is a Fluke multimeter worth it for a hobbyist?',
        answer:
          'Only if the meter will also be used for electrical work or you want one that lasts for decades. For kit building and small projects, a good budget auto-ranging meter covers the same everyday measurements.',
      },
      {
        question: 'Does the Fluke 17B+ measure capacitance?',
        answer:
          'Yes, along with frequency and temperature. Those modes make it useful for diagnosing electronics as well as electrical circuits.',
      },
      {
        question: 'Why are professional meters so much more expensive?',
        answer:
          'Largely for safety engineering — input protection, rated leads and fusing designed for high-energy electrical circuits — plus accuracy and durability. For low-voltage hobby electronics those margins are rarely tested.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31mvCY3SN5L.jpg',
    imageWidth: 500,
    imageHeight: 333,
    updatedAt: '2026-09-28',
  },

  // ---- Test & measurement: oscilloscopes (2026-09) ----
  {
    asin: 'B0FDPYNQBC',
    slug: 'fnirsi-dso152-handheld-oscilloscope',
    title: 'FNIRSI DSO152 Handheld Oscilloscope',
    fullTitle: 'FNIRSI DSO152 Handheld Oscilloscope 200kHz Bandwidth, 2.5MS/s Sampling Rate',
    brand: 'FNIRSI',
    category: 'test',
    award: 'Best First Oscilloscope',
    rank: 48,
    ourScore: 8.0,
    priceTier: '$',
    featured: false,
    tagline: 'A pocket scope for learning what a waveform actually looks like.',
    excerpt:
      'A small single-channel handheld scope with 200kHz bandwidth and a 2.5MS/s sampling rate. It is a learning instrument: enough to see audio signals, PWM and slow digital lines, at a price that makes the oscilloscope less intimidating.',
    bestFor: 'Beginners and students who want to see signals for the first time without a big outlay.',
    pros: [
      'Very low cost for a working oscilloscope',
      'Pocket-sized and battery friendly',
      'Good for audio, PWM and slow signals',
      'Makes learning scope basics approachable',
    ],
    cons: [
      '200kHz bandwidth rules out fast digital signals',
      'Single channel limits comparison work',
    ],
    features: [
      '200kHz bandwidth',
      '2.5MS/s sampling rate',
      'Handheld format with built-in display',
      'Probe included (check the current listing)',
    ],
    verdict:
      'Treat the DSO152 as a teaching tool rather than a lab instrument. Its bandwidth is far too low for microcontroller buses, but for seeing a 555 timer oscillate, checking PWM on a motor driver or watching an audio signal, it makes waveforms click in a way a multimeter never can. When you outgrow it, you will know exactly what a better scope needs to do.',
    roundupNote:
      'The cheapest way to learn what an oscilloscope shows you. Fine for audio, PWM and 555-timer kits; too slow for microcontroller signals.',
    inTheBox: [
      'DSO152 handheld oscilloscope',
      'Signal probe',
      'USB charging cable',
      'User manual',
    ],
    firstSteps:
      'Start with a known signal: many kits include a 555 timer or a PWM output, which is ideal. Set the trigger to auto, adjust the timebase until you see a few cycles, then switch to normal trigger to stabilise the trace. Keep in mind the bandwidth limit — a signal that looks rounded or smaller than expected may simply be faster than this scope can show.',
    alternatives: [
      {
        slug: 'fnirsi-2c53t-oscilloscope-multimeter',
        why: 'Two channels, 50MHz and a built-in multimeter and signal generator — the handheld to buy if you plan to keep using it.',
      },
      {
        slug: 'hantek-dso2c10-digital-oscilloscope',
        why: 'A proper 100MHz bench scope when you are ready to debug microcontroller projects.',
      },
    ],
    faqs: [
      {
        question: 'What can a 200kHz oscilloscope measure?',
        answer:
          'Audio signals, PWM from motor and LED drivers, 555 timer outputs and other slow signals. It cannot faithfully show fast digital communication such as SPI or fast I2C, which needs tens of megahertz of bandwidth.',
      },
      {
        question: 'Is a handheld scope good for beginners?',
        answer:
          'It is a low-risk way to learn triggering, timebase and voltage scale. Many people start with one and upgrade to a bench scope once they know which features they actually need.',
      },
      {
        question: 'Do you need an oscilloscope for soldering kits?',
        answer:
          'Not to build them — a multimeter handles most fault finding. A scope becomes valuable when a circuit powers up but does not behave, because it shows what the signal is actually doing over time.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/510r7Pc4JEL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B0D6VX6BFL',
    slug: 'fnirsi-2c53t-oscilloscope-multimeter',
    title: 'FNIRSI 2C53T 3-in-1 Oscilloscope, Multimeter & Signal Generator',
    fullTitle: 'FNIRSI 2C53T 3-in-1 50MHz 2CH Oscilloscope Multimeter DDS Signal Generator',
    brand: 'FNIRSI',
    category: 'test',
    award: 'Best Handheld Oscilloscope',
    rank: 49,
    ourScore: 8.9,
    priceTier: '$$',
    featured: true,
    tagline: 'A two-channel scope, a multimeter and a signal generator in one handheld.',
    excerpt:
      'A handheld 50MHz two-channel oscilloscope that also works as a multimeter and a DDS signal generator. For a hobby bench it replaces three instruments, and it is small enough to take to a repair.',
    bestFor: 'Hobbyists who want a capable scope that is portable and covers three jobs.',
    pros: [
      'Two channels and 50MHz bandwidth',
      'Built-in multimeter and signal generator',
      'Portable enough for field repairs',
      'Strong value against buying three instruments',
    ],
    cons: [
      'Small screen compared with a bench scope',
      'Handheld controls are slower than dedicated knobs',
    ],
    features: [
      '50MHz, 2-channel oscilloscope',
      'Integrated digital multimeter',
      'DDS signal generator',
      'Rechargeable handheld format',
    ],
    verdict:
      'The 2C53T is the scope that makes sense for most hobby benches. Two channels let you compare an input with an output, 50MHz covers typical microcontroller projects, and having a signal generator built in means you can inject a test signal without another box. A bench scope still wins on screen size and controls, but none of them fit in a toolbag.',
    roundupNote:
      'Our pick for most hobbyists: two channels, 50MHz, plus a multimeter and signal generator, in a handheld that also goes to repairs.',
    inTheBox: [
      '2C53T handheld oscilloscope/multimeter/generator',
      'Oscilloscope probes',
      'Multimeter test leads',
      'USB cable and manual',
    ],
    firstSteps:
      'Set each probe to the same attenuation on the probe and in the menu — a mismatch is the most common reason readings look ten times too big or too small. Compensate the probes on the built-in square-wave output before measuring anything real. Use the signal generator to feed a known waveform into a kit and watch it on the second channel; it is the quickest way to learn triggering.',
    alternatives: [
      {
        slug: 'fnirsi-dso152-handheld-oscilloscope',
        why: 'A fraction of the price if you only want to learn scope basics on slow signals.',
      },
      {
        slug: 'rigol-ds1054z-digital-oscilloscope',
        why: 'Four channels and a large screen for bench work when portability does not matter.',
      },
    ],
    faqs: [
      {
        question: 'Is 50MHz enough for hobby electronics?',
        answer:
          'For most Arduino-class projects, audio and power electronics, yes. Very fast digital edges and high-speed buses need more bandwidth, but those are rarely the first things a hobbyist needs to debug.',
      },
      {
        question: 'What is the signal generator useful for?',
        answer:
          'It produces known waveforms you can feed into a circuit — for example into an amplifier kit — and then compare input and output on the scope. That makes it much easier to see where a signal goes wrong.',
      },
      {
        question: 'Can it replace a separate multimeter?',
        answer:
          'For bench use it can, but many people keep a cheap dedicated meter anyway, because switching the handheld between modes is slower than grabbing a second instrument for continuity checks.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51eDvvHvG7L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B08Y6SKTX6',
    slug: 'hantek-dso2c10-digital-oscilloscope',
    title: 'Hantek DSO2C10 100MHz Digital Oscilloscope',
    fullTitle: 'Hantek DSO2C10 Digital Storage Oscilloscope 100MHz Bandwidth 2CH',
    brand: 'Hantek',
    category: 'test',
    award: 'Best Budget Bench Scope',
    rank: 50,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'A real benchtop scope with 100MHz bandwidth at a hobby-friendly price.',
    excerpt:
      'A two-channel 100MHz digital storage oscilloscope in a proper benchtop format, with a larger screen and dedicated controls. It is the step up from a handheld when you start debugging microcontroller projects seriously.',
    bestFor: 'Hobbyists moving to microcontroller debugging who want a bench scope on a budget.',
    pros: [
      '100MHz bandwidth on two channels',
      'Benchtop screen and dedicated controls',
      'Storage and capture functions for one-off events',
      'Affordable for a bench instrument',
    ],
    cons: [
      'Only two channels',
      'Firmware and interface less polished than premium brands',
    ],
    features: [
      '100MHz bandwidth, 2 channels',
      'Digital storage oscilloscope',
      'Benchtop format with dedicated controls',
      'Probes included',
    ],
    verdict:
      'The DSO2C10 is the budget route to a real bench scope. Dedicated knobs and a bigger screen make everyday debugging much faster than a handheld, and 100MHz covers the signals most hobby projects produce. It lacks the polish and four channels of pricier models, but for learning and troubleshooting it is a very capable first bench instrument.',
    roundupNote:
      'The cheapest route to a real benchtop scope: 100MHz and dedicated controls make microcontroller debugging much quicker than on a handheld.',
    inTheBox: [
      'DSO2C10 benchtop oscilloscope',
      'Two oscilloscope probes',
      'Power cord and USB cable',
      'User manual',
    ],
    firstSteps:
      'Compensate both probes on the front-panel calibration output before your first real measurement. Learn single-shot trigger early — capturing one event, such as a button press or a startup glitch, is what bench scopes do far better than handhelds. Ground the probe as close to the measurement point as possible; long ground leads add ringing that is not really in your circuit.',
    alternatives: [
      {
        slug: 'rigol-ds1054z-digital-oscilloscope',
        why: 'Four channels from a better-known brand, if you need to watch more signals at once.',
      },
      {
        slug: 'fnirsi-2c53t-oscilloscope-multimeter',
        why: 'Portable, with a multimeter and signal generator built in, if bench space is short.',
      },
    ],
    faqs: [
      {
        question: 'Handheld or bench oscilloscope for a beginner?',
        answer:
          'A bench scope is easier to learn on because every control has its own knob and the screen is larger. A handheld wins on portability and price. If the scope will live on your bench, choose the bench model.',
      },
      {
        question: 'Is two channels enough?',
        answer:
          'For most hobby work, yes — you typically compare one signal with another, such as input and output, or clock and data. Four channels help with more complex digital debugging.',
      },
      {
        question: 'What does digital storage mean?',
        answer:
          'The scope samples and stores the signal, so you can freeze, zoom and inspect a waveform — including one-off events — instead of watching a live trace that disappears.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51Xp5sfbn5L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B012938E76',
    slug: 'rigol-ds1054z-digital-oscilloscope',
    title: 'Rigol DS1054Z 4-Channel Digital Oscilloscope',
    fullTitle: 'Rigol DS1054Z Digital Oscilloscope, 50MHz, 4 Channel, 1GSa/s, Best Value',
    brand: 'Rigol',
    category: 'test',
    award: 'Best 4-Channel Scope',
    rank: 51,
    ourScore: 9.1,
    priceTier: '$$$',
    featured: false,
    tagline: 'The long-running hobbyist favourite: four channels and a big screen.',
    excerpt:
      'A 50MHz, four-channel benchtop oscilloscope sampling at 1GSa/s, from one of the best-known test equipment brands. It has been a standard recommendation for hobby benches for years because four channels make digital debugging far easier.',
    bestFor: 'Makers debugging digital and microcontroller circuits who want four channels.',
    pros: [
      'Four channels for watching several signals at once',
      '1GSa/s sampling rate',
      'Large benchtop display',
      'Long-standing reputation with a huge user community',
    ],
    cons: [
      '50MHz bandwidth is modest for the price',
      'Bulky compared with handheld options',
    ],
    features: [
      '50MHz bandwidth, 4 channels',
      '1GSa/s sampling rate',
      'Benchtop format with large display',
      'Probes included',
    ],
    verdict:
      'The DS1054Z earned its reputation by putting four channels on a hobby budget, and that is still its strength: watching a clock, a chip select and two data lines at once turns guesswork into diagnosis. Its bandwidth is modest, but for Arduino-class projects it is plenty, and the enormous user community means every question has already been answered online.',
    roundupNote:
      'The one to buy if you debug digital circuits: four channels let you watch clock, data and control lines together, and the user community is huge.',
    inTheBox: [
      'DS1054Z benchtop oscilloscope',
      'Oscilloscope probes',
      'Power cord and USB cable',
      'Quick guide',
    ],
    firstSteps:
      'Colour-code your probes to the channel colours on screen before you start, which saves confusion once four traces are running. Compensate every probe. When debugging a microcontroller bus, trigger on the chip-select or clock line and view data on the other channels — that single habit is why four channels are worth having.',
    alternatives: [
      {
        slug: 'hantek-dso2c10-digital-oscilloscope',
        why: 'Higher bandwidth for less money if two channels are enough for your projects.',
      },
      {
        slug: 'fnirsi-2c53t-oscilloscope-multimeter',
        why: 'A portable handheld with a multimeter and generator, for a smaller desk and budget.',
      },
    ],
    faqs: [
      {
        question: 'Is the Rigol DS1054Z still worth buying?',
        answer:
          'For four-channel hobby debugging it remains a sound choice, largely because of its channel count, sampling rate and the depth of community knowledge around it. Newer models offer higher resolution and bandwidth at higher prices.',
      },
      {
        question: 'Why would you need four channels?',
        answer:
          'Digital circuits involve several related signals — a clock, data lines and control lines. Seeing them together, aligned in time, is how you find timing problems that a single channel cannot reveal.',
      },
      {
        question: 'Is 50MHz bandwidth a limitation?',
        answer:
          'For typical microcontroller projects it is adequate. If you work with fast edges or high-speed interfaces, choose a higher-bandwidth model.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41x7+1UipnL.jpg',
    imageWidth: 500,
    imageHeight: 334,
    updatedAt: '2026-09-28',
  },

  // ---- Test & measurement: bench power supplies (2026-09) ----
  {
    asin: 'B09YSJQWRG',
    slug: 'jesverty-sps-3010-bench-power-supply',
    title: 'Jesverty SPS-3010 30V 10A Bench Power Supply',
    fullTitle:
      'Jesverty DC Power Supply Variable, 0-30V 0-10A Adjustable Switching DC Regulated Bench Power Supply with High Precision 4-Digit LED Display, 5V/2A USB Port, Coarse and Fine Adjustment SPS-3010',
    brand: 'Jesverty',
    category: 'test',
    award: 'Best Bench Power Supply',
    rank: 52,
    ourScore: 8.8,
    priceTier: '$',
    featured: true,
    tagline: 'A widely used adjustable supply: 0–30V, 0–10A with a precise 4-digit display.',
    excerpt:
      'An adjustable 0–30V, 0–10A switching bench supply with a 4-digit LED display, coarse and fine adjustment and a 5V USB port. It is the tool that lets you power a project with a current limit instead of hoping a battery or wall adapter does not cook it.',
    bestFor: 'Hobbyists who want to power and test projects safely with an adjustable current limit.',
    pros: [
      'Wide 0–30V, 0–10A adjustable range',
      '4-digit display for precise voltage and current',
      'Coarse and fine adjustment knobs',
      'Handy 5V USB output',
    ],
    cons: [
      'Switching design has more output noise than a linear supply',
      'Potentiometer controls lack memory presets',
    ],
    features: [
      '0–30V, 0–10A adjustable output',
      '4-digit LED voltage and current display',
      'Coarse and fine adjustment',
      '5V/2A USB port',
    ],
    verdict:
      'A current-limited bench supply is the most underrated tool on a hobby bench: set the voltage, set a sensible current limit, and a wiring mistake shows up as a current reading instead of a burnt component. The SPS-3010 does that simply and precisely. Its switching design is noisier than a linear supply, which matters only for sensitive audio or analogue work.',
    roundupNote:
      'The one to start with: a precise, current-limited supply that turns first power-up from a gamble into a controlled test.',
    inTheBox: [
      'SPS-3010 bench power supply',
      'Output test leads',
      'Power cord',
      'User manual',
    ],
    firstSteps:
      'Before connecting anything, set the voltage with the output open, then short the leads briefly and set the current limit — for a small kit, a few hundred milliamps is a sensible start. Connect the project and watch the current display: if it hits the limit immediately, there is a short or a reversed part. Raise the limit only when the circuit behaves.',
    alternatives: [
      {
        slug: 'wanptek-tps-c3010h-bench-power-supply',
        why: 'Adds memory presets and a key lock, useful if you switch between the same voltages often.',
      },
      {
        slug: 'nankadf-30v-10a-bench-power-supply',
        why: 'An encoder knob and an output on/off button for a similar price.',
      },
    ],
    faqs: [
      {
        question: 'Why use a bench power supply instead of batteries?',
        answer:
          'A bench supply lets you set an exact voltage and, crucially, a current limit. A short circuit or reversed component then draws only the current you allowed, instead of whatever a battery can deliver, which protects both the project and you.',
      },
      {
        question: 'What current limit should I set for a soldering kit?',
        answer:
          'Start low — a few hundred milliamps for most small kits — and check the current reading when you power up. If the supply goes straight into current limit, look for a short or a reversed part before raising it.',
      },
      {
        question: 'Switching or linear bench supply?',
        answer:
          'Switching supplies are lighter, cheaper and more efficient; linear supplies have lower output noise. For digital projects, LED kits and charging, switching is fine. For sensitive audio or analogue work, a linear supply is quieter.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/413B1lBD-hL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B09BFCF13Y',
    slug: 'nankadf-30v-10a-bench-power-supply',
    title: 'NANKADF 30V 10A Bench Power Supply',
    fullTitle:
      'DC Power Supply Variable, Bench Power Supply with Encoder Adjustment Knob, Output Enable/Disable Button, Adjustable Power Supplies with USB Quick-Charge, Short Circuit Alam (30V 10A Black)',
    brand: 'NANKADF',
    category: 'test',
    award: 'Best Output-Switch Supply',
    rank: 53,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'An encoder knob and a proper output on/off button make setup safer.',
    excerpt:
      'A 30V 10A adjustable bench supply with an encoder adjustment knob, a dedicated output enable button, USB quick-charge and a short-circuit alarm. The output switch lets you set everything before a single volt reaches your circuit.',
    bestFor: 'Beginners who want the safety of setting voltage and current before enabling the output.',
    pros: [
      'Output enable/disable button',
      'Encoder knob for precise, repeatable adjustment',
      'Short-circuit alarm',
      'USB quick-charge port',
    ],
    cons: [
      'Switching-supply noise for sensitive analogue work',
      'Lesser-known brand than the market leaders',
    ],
    features: [
      '30V 10A adjustable output',
      'Encoder adjustment knob',
      'Output enable/disable button',
      'USB quick-charge, short-circuit alarm',
    ],
    verdict:
      'The output button is the feature that matters here. Being able to dial in voltage and current with the output off, then switch it on deliberately, removes the most common way beginners damage a project with a bench supply. Add an encoder knob and a short-circuit alarm and it is a thoughtful first supply for the money.',
    roundupNote:
      'Chosen for its output on/off button: set voltage and current first, then switch power on deliberately — the safest habit a beginner can learn.',
    inTheBox: [
      '30V 10A bench power supply',
      'Output leads',
      'Power cord',
      'User manual',
    ],
    firstSteps:
      'Make the output button part of your routine: output off, set voltage, set current limit, connect the project, then enable the output while watching the current reading. Switch the output off before disconnecting or changing wiring. The short-circuit alarm is a helpful warning, but the current limit is what actually protects the circuit.',
    alternatives: [
      {
        slug: 'jesverty-sps-3010-bench-power-supply',
        why: 'A widely used supply in the category, with coarse and fine potentiometer control.',
      },
      {
        slug: 'wanptek-30v-10a-bench-power-supply',
        why: 'Adds USB-C quick charge and overcurrent protection at a similar price.',
      },
    ],
    faqs: [
      {
        question: 'Why does an output on/off button matter?',
        answer:
          'It lets you set and check voltage and current before power reaches your circuit. Without it, the supply is live the moment it is switched on, so any setting mistake goes straight into the project.',
      },
      {
        question: 'Can you charge batteries with it?',
        answer:
          'You can charge some batteries using the voltage and current limits, but lithium cells need a proper charging profile and supervision. Use a dedicated charger for lithium batteries unless you know exactly what you are doing.',
      },
      {
        question: 'Is 10A more than a hobbyist needs?',
        answer:
          'Most kits draw well under 1A, so 10A is headroom rather than a requirement. It becomes useful for motors, LED strips and higher-power projects later on.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51J2ypqHaML.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B0CN989377',
    slug: 'wanptek-30v-10a-bench-power-supply',
    title: 'WANPTEK 30V 10A Bench Power Supply with USB-C',
    fullTitle:
      'DC Power Supply Variable 0-30V 0-10A, Adjustable Switching Regulated Bench Power Supply with Encoder Coarse & Fine Knob, 3.6A USB & Type-C Quick-Charge, OCP Overcurrent Protection',
    brand: 'WANPTEK',
    category: 'test',
    award: 'Best Supply for Charging Devices',
    rank: 54,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'Encoder coarse and fine control plus USB-A and USB-C quick-charge.',
    excerpt:
      'An adjustable 0–30V, 0–10A switching supply with encoder coarse and fine adjustment, overcurrent protection and USB and Type-C quick-charge ports. It doubles as a bench supply and a charging station for the gadgets around your desk.',
    bestFor: 'Makers who want a bench supply that also charges phones, tools and USB-C devices.',
    pros: [
      'Encoder with coarse and fine adjustment',
      'Overcurrent protection',
      'USB and Type-C quick-charge ports',
      'Wide 0–30V, 0–10A range',
    ],
    cons: [
      'Switching-supply noise',
      'No memory presets on this model',
    ],
    features: [
      '0–30V, 0–10A adjustable output',
      'Encoder coarse and fine knob',
      'OCP overcurrent protection',
      'USB and Type-C quick-charge',
    ],
    verdict:
      'This WANPTEK is a practical all-rounder: the encoder makes precise adjustment easy, overcurrent protection guards the circuit, and the USB-C port turns it into the desk charger you would otherwise buy separately. It is a sensible choice when bench space is tight and one box has to do two jobs.',
    roundupNote:
      'The practical all-rounder: encoder control and overcurrent protection for projects, plus USB-C charging so one box does two jobs on a small desk.',
    inTheBox: [
      'Bench power supply',
      'Output test leads',
      'Power cord',
      'User manual',
    ],
    firstSteps:
      'Use coarse adjustment to get near the voltage you need and fine adjustment to land on it exactly. Set the current limit before connecting a project, and check whether overcurrent protection is set to cut the output or to limit current — the two behave differently when a fault occurs. Keep the USB ports for charging rather than powering sensitive circuits.',
    alternatives: [
      {
        slug: 'wanptek-tps-c3010h-bench-power-supply',
        why: 'The same brand with memory presets and a key lock for repeatable setups.',
      },
      {
        slug: 'jesverty-sps-3010-bench-power-supply',
        why: 'A common category pick, with a straightforward coarse and fine control layout.',
      },
    ],
    faqs: [
      {
        question: 'What is OCP on a bench power supply?',
        answer:
          'Overcurrent protection. When the current exceeds your set limit, the supply acts to protect the circuit — either limiting the current or switching the output off, depending on the model and setting.',
      },
      {
        question: 'Is it safe to charge a phone from the USB-C port?',
        answer:
          'The quick-charge ports are designed for charging devices, separate from the adjustable main output. Use those ports for phones and gadgets rather than the adjustable terminals.',
      },
      {
        question: 'Coarse and fine adjustment — why both?',
        answer:
          'Coarse gets you close to the target quickly and fine lets you set it precisely. Together they make it easy to hit an exact voltage such as 3.3V or 5.0V.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/417jNtg1vQL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  {
    asin: 'B0DR12RNPY',
    slug: 'wanptek-tps-c3010h-bench-power-supply',
    title: 'WANPTEK TPS-C 3010H Bench Power Supply with Memory',
    fullTitle:
      'WANPTEK DC Bench Power Supply 30V 10A, Regulated Variable Lab Power Supply with Memory Presets, Encoder Knob,OCP Protection, Output Switch, 4-Digit LED, USB Fast Charge and Key Lock for Repair',
    brand: 'WANPTEK',
    category: 'test',
    award: 'Best Supply for Repeat Setups',
    rank: 55,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Memory presets, an output switch and a key lock for repeatable, safe setups.',
    excerpt:
      'A 30V 10A bench supply with memory presets, an encoder knob, overcurrent protection, an output switch, a 4-digit display, USB fast charge and a key lock. It is built for people who power the same kinds of circuits again and again.',
    bestFor: 'Repair benches and makers who switch between the same voltages often.',
    pros: [
      'Memory presets recall common voltages instantly',
      'Output switch and key lock prevent accidents',
      'Encoder knob with 4-digit display',
      'Overcurrent protection',
    ],
    cons: [
      'Costs more than basic supplies',
      'Switching-supply noise for sensitive analogue work',
    ],
    features: [
      '30V 10A adjustable output',
      'Memory presets',
      'Output switch and key lock',
      'OCP, 4-digit LED, USB fast charge',
    ],
    verdict:
      'Memory presets change how a bench supply feels to use: 3.3V, 5V and 12V become a button press rather than a careful dial adjustment, and the key lock stops an elbow from changing a setting mid-test. For a repair bench or anyone who powers the same circuits repeatedly, those conveniences are worth the small premium.',
    roundupNote:
      'Worth the small premium for memory presets and a key lock: common voltages become one button press, and an accidental knob turn cannot ruin a test.',
    inTheBox: [
      'TPS-C 3010H bench power supply',
      'Output test leads',
      'Power cord',
      'User manual',
    ],
    firstSteps:
      'Store the voltages you use most — typically 3.3V, 5V and 12V, each with a sensible current limit — as presets on day one. Enable the key lock once a test is running. With the output switch, make it a habit to switch the output off before touching the wiring, then back on to resume.',
    alternatives: [
      {
        slug: 'wanptek-30v-10a-bench-power-supply',
        why: 'The same brand without presets for less money, if you rarely change voltages.',
      },
      {
        slug: 'jesverty-sps-3010-bench-power-supply',
        why: 'The simplest precise supply in the category if presets are not important to you.',
      },
    ],
    faqs: [
      {
        question: 'What are memory presets on a power supply?',
        answer:
          'Stored combinations of voltage and current limit that you can recall with a button. They save time and reduce setting mistakes when you regularly power circuits at standard voltages.',
      },
      {
        question: 'What does the key lock do?',
        answer:
          'It disables the front-panel controls so a setting cannot be changed accidentally during a test — useful on a busy bench.',
      },
      {
        question: 'Do I need presets as a beginner?',
        answer:
          'Not strictly. They become valuable once you regularly work with a few standard voltages. A simpler supply with a current limit covers the essentials for learning.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41flWyuwH3L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-09-28',
  },
  // ---- Wave 4 (16 Dec 2026): hot air rework stations ----
  {
    asin: 'B08BK3M6YW',
    slug: 'yihua-959d-hot-air-rework-station',
    title: 'YIHUA 959D Hot Air Rework Station',
    fullTitle:
      'YIHUA 959D-Digital Hot Air Rework Station, High Power with 3 Memories, Airflow Efficiency, °F /°C Display, Accurate Temp.(212°F~932°F), Brushed Aluminum Panel & Safety Features',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best Hot Air Station',
    rank: 115,
    ourScore: 8.8,
    priceTier: '$$',
    featured: false,
    tagline: 'A hot-air-only station with three presets, for a bench that already has an iron.',
    excerpt:
      'A standalone hot air rework station: 212–932°F, up to 120 L/min of air and three preset channels, per the listing. It cools itself in the holder and cuts the heater if the air stops.',
    bestFor: 'Adding surface-mount rework to a bench that already has a good soldering iron.',
    pros: [
      'Three preset channels for common jobs',
      'Up to 120 L/min of air, per the listing',
      'Cools down automatically in the holder',
      'Heater cut-off if the airflow fails',
    ],
    cons: [
      'Hot air only: no soldering iron',
      'The listing does not say how many nozzles come with it',
      '110–127V US plug only',
    ],
    features: [
      '212–932°F (100–500°C)',
      'Up to 120 L/min airflow',
      '3 preset channels',
      'In-holder standby and hot air fail-safe',
    ],
    verdict:
      'If you already own a soldering iron you like, a 2-in-1 station makes you buy a second iron to get hot air. The 959D is the other route: hot air only, in a separate box you can set next to the iron you have. The three preset buttons are the useful part day to day. Small passives, a QFN chip and heat-shrink all want different temperatures and airflow, and one press beats turning two knobs every time. The standby in the holder and the cut-off when the air stops are the two safety features a hot air station should have, and this one lists both.',
    roundupNote:
      'Hot air only, with three presets and up to 120 L/min. The pick when your iron is already sorted and you want rework without a second iron.',
    firstSteps:
      'Start low: about 600–650°F with medium airflow and the largest nozzle that covers the part. Practise on a scrap board, keep the nozzle moving in small circles, and use flux under every part. Save that setting to a preset once it works for you.',
    alternatives: [
      {
        slug: 'wep-858d-hot-air-rework-station',
        why: 'The classic budget 858D layout, without presets, for occasional rework.',
      },
      {
        slug: 'yihua-862bd-plus-2-in-1-rework-station',
        why: 'Adds a 75W soldering iron in the same box if you do not own one yet.',
      },
    ],
    faqs: [
      {
        question: 'What temperature range does the YIHUA 959D cover?',
        answer: 'Per the listing, 212–932°F (100–500°C), with up to 120 L/min of air.',
      },
      {
        question: 'Does the YIHUA 959D include a soldering iron?',
        answer: 'No. It is a hot-air-only station. YIHUA sells 2-in-1 stations such as the 862BD+ and 8786D-I if you need both.',
      },
      {
        question: 'Does the 959D work on 230V?',
        answer: 'No. The listing states it is designed for 110–127V with a US plug.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51G2lmFV4rL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B09HRN6J29',
    slug: 'atten-st-862d-hot-air-rework-station',
    title: 'ATTEN ST-862D 1000W Hot Air Station',
    fullTitle:
      'ATTEN ST-862D Lead-free Hot Air Gun Soldering Station Intelligent Digital Display 1000W ST862D Rework Station For PCB Chip Soldering Repair',
    brand: 'ATTEN',
    category: 'accessory',
    award: 'Best for Heavy Rework',
    rank: 116,
    ourScore: 8.7,
    priceTier: '$$$',
    featured: false,
    tagline: 'A 1000W station for boards with big ground planes and stubborn chips.',
    excerpt:
      'A 1000W hot air station rated 100–480°C with up to 120 L/min, ±1°C stability and three quick-access presets, per the listing. Comes with five nozzles and a silicone cable.',
    bestFor: 'Phone, laptop and console repair where large chips and thick boards soak up heat.',
    pros: [
      '1000W heater for boards that sink heat',
      '±1°C stability, per the listing',
      'Three preset keys for temperature and air',
      'Silicone cable stays flexible',
    ],
    cons: [
      'Far more than a hobby bench needs',
      'Hot air only, no iron',
      'Listed under the reseller brand DIYPHONE',
    ],
    features: [
      '1000W, 110V',
      '100–480°C, up to 120 L/min',
      '±1°C temperature stability',
      '3 preset keys, menu operation',
    ],
    verdict:
      'Most hobby hot air stations sit between 500 and 700 watts, and for small parts that is plenty. The difference shows on boards with large copper areas: a motherboard or a power board pulls heat away faster than a small heater can add it, so you end up turning the temperature up and cooking the parts around the one you want. A 1000W heater holds its set temperature under that load, which means you can work lower and shorter. That is what the ST-862D is for. On a kit-building bench it is too much tool; on a repair bench it is the one people grow into.',
    roundupNote:
      'The heavy-duty pick: 1000W, ±1°C and three presets. Worth it for repair work on large boards; overkill for kits and practice boards.',
    inTheBox: ['ST-862D station', 'Hot air gun', 'Gun holder', '5 nozzles', 'Ground wire', 'Manual (English)'],
    firstSteps:
      'Connect the ground wire before first use. Pick a preset, start at around 330–350°C with low airflow on small parts, and raise airflow before temperature when a part will not come free. Let the gun cool on its holder rather than switching off the mains while it is hot.',
    alternatives: [
      {
        slug: 'yihua-959d-hot-air-rework-station',
        why: 'Presets and 120 L/min in a smaller hobby station for occasional rework.',
      },
      {
        slug: 'yihua-995d-plus-2-in-1-rework-station',
        why: 'A 2-in-1 with presets if you also need a soldering iron.',
      },
    ],
    faqs: [
      {
        question: 'How powerful is the ATTEN ST-862D?',
        answer: 'Per the listing, 1000W at 110V, with a range of 100–480°C and up to 120 L/min of air.',
      },
      {
        question: 'Is 1000W too much for a beginner?',
        answer:
          'Power is not the same as heat: the station still holds the temperature you set. The extra watts help on large boards. For small kits and practice boards, a cheaper 700W station does the job.',
      },
      {
        question: 'How many nozzles come with the ST-862D?',
        answer: 'Five, according to the package list in the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/416+fKViCvL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07RY5XWVG',
    slug: 'yihua-862bd-plus-2-in-1-rework-station',
    title: 'YIHUA 862BD+ 2-in-1 Rework Station',
    fullTitle: 'YIHUA 862BD+ SMD ESD Safe 2 in 1 Soldering Iron Hot Air Rework Station °F /°C with Multiple Functions',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best 2-in-1 Upgrade',
    rank: 117,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'A 75W iron and a hot air gun with three displays and a full accessory kit.',
    excerpt:
      'An ETL-certified 2-in-1 station: 75W iron (392–896°F) with adjustable sleep, a hot air gun and three digital displays, per the listing. Ships with tips, nozzles, tweezers, a pump and solder.',
    bestFor: 'A first bench that will do both through-hole kits and surface-mount rework.',
    pros: [
      'Separate readouts for iron, air temperature and airflow',
      '75W iron with 0–99 minute sleep',
      'ETL certified, per the listing',
      'Iron and gun can be replaced separately',
    ],
    cons: [
      'Bigger footprint than a single-tool station',
      'Hot air range not given in the listing',
      '110–127V only',
    ],
    features: [
      '75W iron, 392–896°F',
      'Hot air gun with simulated airflow readout',
      'PID temperature control',
      '0–99 minute iron sleep',
    ],
    verdict:
      'A 2-in-1 station makes sense when you are buying your first serious bench tool and expect to move into surface-mount parts. The 862BD+ is a step up from the cheapest combo units in two ways that matter: three separate displays, so you can see iron temperature, air temperature and airflow at once, and an iron and gun that unplug and can be replaced without replacing the station. The box also covers most of the first purchases a new bench needs. The listing leaves out the hot air temperature range, which is the one figure we would like to see.',
    roundupNote:
      'A 75W iron plus hot air, three displays and a box of accessories. The step up from budget combos for a bench that does both kinds of work.',
    inTheBox: [
      '862BD+ station with iron and hot air gun',
      '35 g lead-free solder',
      '5 soldering tips',
      '4 hot air nozzles',
      'ESD-safe tweezers',
      'Desoldering pump',
      'Metal iron holder, brass wool and sponge',
      'IC popper',
    ],
    firstSteps:
      'Set the iron to about 650°F for lead-free solder and switch the sleep timer on. For hot air, start with the largest nozzle and medium airflow, and raise temperature in small steps. Keep the gun in its cradle between parts so it can cool.',
    alternatives: [
      {
        slug: 'wep-882d-hot-air-rework-soldering-station',
        why: 'A cheaper 2-in-1 with a similar accessory bundle.',
      },
      {
        slug: 'yihua-995d-plus-2-in-1-rework-station',
        why: 'Adds three memory presets and a single large LCD.',
      },
    ],
    faqs: [
      {
        question: 'What is included with the YIHUA 862BD+?',
        answer:
          'Per the listing: lead-free solder, 5 tips, 4 hot air nozzles, ESD-safe tweezers, a desoldering pump, a metal holder, brass wool, a sponge and an IC popper.',
      },
      {
        question: 'How hot does the 862BD+ iron get?',
        answer: 'The listing gives 392–896°F for the 75W soldering iron.',
      },
      {
        question: 'Can I use the iron and hot air at the same time?',
        answer: 'Each tool has its own switch and readout, so both can be on together.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41qWeNdkEQL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07SCPZJYS',
    slug: 'yihua-8786d-i-2-in-1-rework-station',
    title: 'YIHUA 8786D-I 2-in-1 Rework Station',
    fullTitle:
      'YIHUA 8786D I 2 in 1 Hot Air Rework and Soldering Iron Station with 10 Solder Iron Tips, 4 Hot Air Nozzles, °F /°C, Cool/Hot Air Conversion and Sleep Function',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Most Tips in the Box',
    rank: 118,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'Iron plus hot air, with ten tips so you rarely need to buy another.',
    excerpt:
      'A 2-in-1 station with PID control, ESD-safe design and a hot air fail-safe, per the listing. The box holds ten iron tips, four nozzles, an IC extractor, a pump and solder.',
    bestFor: 'A budget 2-in-1 bench where you want a tip for every job from day one.',
    pros: [
      'Ten iron tips and four nozzles in the box',
      'Air stops: heater cuts out and an alarm sounds',
      'Cool-air mode for cooling a part quickly',
      'Complies with UL standard, per the listing',
    ],
    cons: [
      'Neither temperature range is given in the listing',
      'No memory presets',
      '110–127V only',
    ],
    features: [
      'Soldering iron + hot air in one unit',
      'PID temperature control',
      'Cool/hot air switch',
      'ESD-safe design',
    ],
    verdict:
      'Tips wear, and a new station rarely comes with the shape you end up needing. The 8786D-I answers that with ten of them, from fine conicals for small pads to chisels for wire and ground planes. The hot air side has the safety feature we look for first: if the gun stops blowing, the station cuts the heater and sounds an alarm. A cool-air setting helps when you want to set a part quickly after reflow. The listing gives no temperature ranges, so buy it for the kit and the layout, not for a spec sheet.',
    roundupNote:
      'A budget 2-in-1 with ten tips, four nozzles and a hot air fail-safe. No presets, and the listing gives no temperature ranges.',
    inTheBox: [
      '8786D-I station with iron and hot air gun',
      '10 soldering tips',
      '4 hot air nozzles',
      'IC extractor',
      'Desoldering pump',
      '0.8 mm lead-free solder (35 g)',
    ],
    firstSteps:
      'Fit a medium chisel tip for your first joints; it carries more heat than the fine tips. Tin it straight away. For the hot air, test on a scrap board at medium air before working near plastic connectors, which melt first.',
    alternatives: [
      {
        slug: 'yihua-862bd-plus-2-in-1-rework-station',
        why: 'Three separate displays and stated iron range, with fewer tips.',
      },
      {
        slug: 'wep-882d-hot-air-rework-soldering-station',
        why: 'A similar budget combo with solder and tweezers included.',
      },
    ],
    faqs: [
      {
        question: 'How many tips come with the YIHUA 8786D-I?',
        answer: 'Ten soldering tips and four hot air nozzles, per the listing.',
      },
      {
        question: 'What does the hot air fail-safe do?',
        answer:
          'If the gun stops blowing air during use, the station sounds an alarm and cuts power to the heating element, per the listing.',
      },
      {
        question: 'Is the 8786D-I ESD safe?',
        answer: 'The listing describes an anti-static, ESD-safe design.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51KWqnIjiHL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07RPMR4Y4',
    slug: 'yihua-995d-plus-2-in-1-rework-station',
    title: 'YIHUA 995D+ 2-in-1 Rework Station',
    fullTitle:
      'YIHUA 995D+ 2 in 1 Hot Air Rework and Soldering Iron Station with 3 Memories, Large LCD Screen Display, Cool/Hot Air Conversion, Sleep Mode, F /C',
    brand: 'YIHUA',
    category: 'accessory',
    award: 'Best Presets on a 2-in-1',
    rank: 119,
    ourScore: 8.5,
    priceTier: '$$$',
    featured: false,
    tagline: 'Iron and hot air on one large LCD, with three memory buttons.',
    excerpt:
      'A 2-in-1 station with a large LCD, three memory presets, ±50°C temperature calibration, cool/hot air switching and iron sleep, per the listing. Built for a small footprint and low noise.',
    bestFor: 'Repeat repair work where you switch between the same few settings all day.',
    pros: [
      'Three memory presets',
      'One large LCD for both tools',
      'Temperature calibration of ±50°C',
      'Small footprint and low noise, per the listing',
    ],
    cons: [
      'Costs more than the other 2-in-1 stations here',
      'Listing does not list the box contents',
      'No temperature ranges in the listing',
    ],
    features: [
      'Soldering iron + hot air',
      '3 temperature presets',
      'Cool/hot air switch, manual or automatic gun',
      '0–99 minute iron sleep',
    ],
    verdict:
      'Presets matter more the more often you work. On a hobby bench you set the iron once and leave it; on a repair bench you go from fine-pitch rework to a connector to heat-shrink in an afternoon. The 995D+ stores three settings and shows both tools on one large screen, which keeps a crowded bench readable. Temperature calibration lets you correct the readout against a tip thermometer if it drifts. The listing is vague on what comes in the box and on temperature ranges, so check those before you buy.',
    roundupNote:
      'Three memory presets and one large LCD for iron and hot air. The 2-in-1 for repair benches that switch settings all day.',
    firstSteps:
      'Store your three most common settings first: a lead-free iron temperature, a small-part hot air setting and a larger-part setting. Use the calibration only after checking the tip with a thermometer; do not adjust it by feel.',
    alternatives: [
      {
        slug: 'yihua-862bd-plus-2-in-1-rework-station',
        why: 'Similar tools without presets, with a full accessory kit in the box.',
      },
      {
        slug: 'yihua-959d-hot-air-rework-station',
        why: 'Presets on hot air alone if you already own an iron.',
      },
    ],
    faqs: [
      {
        question: 'How many presets does the YIHUA 995D+ have?',
        answer: 'Three memory buttons, per the listing.',
      },
      {
        question: 'What is temperature compensation on the 995D+?',
        answer:
          'A calibration setting of up to ±90°F/±50°C that corrects the displayed temperature to match a measured one.',
      },
      {
        question: 'Can the 995D+ blow cool air?',
        answer: 'Yes. The listing describes a cool air / hot air switch.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51rlFeAa9WL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0BXN5JD3T',
    slug: 'wep-858d-hot-air-rework-station',
    title: 'WEP 858D Hot Air Rework Station',
    fullTitle:
      'WEP 858D Hot Air Rework Soldering Station with Temperature Control, Adjustable Air Volume, Digital Display for SMD Soldering with 4 Extra Hot Air Nozzles',
    brand: 'WEP',
    category: 'accessory',
    award: 'Best Budget Hot Air Station',
    rank: 120,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: 'The classic small 858D: hot air for occasional rework, next to your iron.',
    excerpt:
      'A compact hot air station: 212–932°F, adjustable airflow, PID control and a ceramic heating element, per the listing. It cools and shuts down in the holder. Four extra nozzles included.',
    bestFor: 'Occasional SMD rework, heat-shrink and removing a stuck part on a hobby bench.',
    pros: [
      'Small footprint',
      'Cools to 212°F and stops in the holder',
      'Ceramic heating element',
      'Four extra nozzles',
    ],
    cons: [
      'No presets',
      'Hot air only',
      '110–127V only',
    ],
    features: [
      '212–932°F',
      'Adjustable air volume',
      'PID temperature control',
      'Auto standby in the holder',
    ],
    verdict:
      'The 858D layout has been the starter hot air station for years: a small box, a gun on a cable, two knobs and a display. WEP\'s version lists a ceramic heating element and an auto standby that cools the gun to 212°F in its holder and then switches off the blower and heater. For a hobby bench that needs hot air now and then, to lift a chip, reflow a QFN or shrink tubing, that is enough. What you give up compared with the YIHUA 959D is presets and stated airflow.',
    roundupNote:
      'The budget hot-air-only station: 212–932°F, auto standby and four extra nozzles. No presets.',
    inTheBox: ['858D hot air station', '4 extra hot air nozzles'],
    firstSteps:
      'Start around 600°F with medium air and the widest nozzle that fits the part. Hold the nozzle a few millimetres above the board and keep it moving. Return the gun to the holder after each part so the standby can cool it.',
    alternatives: [
      {
        slug: 'yihua-959d-hot-air-rework-station',
        why: 'Adds three presets and a stated 120 L/min airflow.',
      },
      {
        slug: 'wep-882d-hot-air-rework-soldering-station',
        why: 'Adds a soldering iron in the same unit.',
      },
    ],
    faqs: [
      {
        question: 'What is the temperature range of the WEP 858D?',
        answer: 'Per the listing, 212–932°F, with adjustable air volume.',
      },
      {
        question: 'What does auto standby do on the 858D?',
        answer:
          'When the gun is placed in its holder it cools to 212°F, then the blower and heater stop, per the listing.',
      },
      {
        question: 'Can I use the WEP 858D for heat-shrink tubing?',
        answer: 'Yes. The listing names heat-shrink tubing alongside SMD rework and coating removal.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51xb-eB0vrL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  // ---- Wave 4 (16 Dec 2026): solder paste and PCB hot plates ----
  {
    asin: 'B07B3WV5KN',
    slug: 'chip-quik-smdltlfpt4-low-temp-solder-paste',
    title: 'Chip Quik SMDLTLFPT4 Low-Temp Solder Paste',
    fullTitle: 'Chip Quik SMDLTLFPT4 Solder Paste no Clean Sn42/Bi57.6/Ag0.4 Low Temp 138C in 5cc Syringe 15g (T4)',
    brand: 'Chip Quik',
    category: 'accessory',
    award: 'Best Solder Paste for Beginners',
    rank: 121,
    ourScore: 8.8,
    priceTier: '$$',
    featured: false,
    tagline: 'Low-temperature, lead-free paste that melts at 138°C.',
    excerpt:
      'A 15 g syringe of no-clean, lead-free solder paste: Sn42/Bi57.6/Ag0.4, 138°C melting point, T4 powder, per the listing. Low heat means less risk to parts and boards.',
    bestFor: 'First reflow projects on a hot plate or with hot air, and rework near heat-sensitive parts.',
    pros: [
      'Melts at 138°C, far below standard solders',
      'Lead-free and RoHS compliant',
      'T4 powder suits fine-pitch pads',
      'No-clean flux',
    ],
    cons: [
      'Bismuth alloys make more brittle joints than tin-lead or SAC',
      'Small 15 g syringe',
      'Listing gives no storage or shelf-life details',
    ],
    features: [
      'Sn42/Bi57.6/Ag0.4 alloy',
      '138°C melting point',
      'T4 particle size',
      '5 cc syringe, 15 g',
    ],
    verdict:
      'Low-temperature paste is the kindest way to learn reflow. At 138°C it melts well below the temperatures that warp plastic connectors or stress a board, so a small hot plate or a hot air station at a modest setting is enough. The trade-off is the alloy: bismuth-based joints are more brittle than tin-lead or SAC305, so this is a paste for prototypes, repairs and things that do not get dropped or flexed, not for a product that has to survive vibration. Chip Quik is a long-standing name in rework supplies, and the small syringe is easy to dispense straight onto pads.',
    roundupNote:
      'Lead-free paste that melts at 138°C. The easiest paste to learn reflow with; joints are more brittle than standard alloys.',
    inTheBox: ['5 cc syringe of solder paste (15 g)'],
    firstSteps:
      'Let the syringe reach room temperature before use. Press out a small dot per pad, smaller than you think: the paste shrinks as the flux burns off. Place parts with tweezers, then heat until the grey paste turns shiny and pulls onto the pads.',
    alternatives: [
      {
        slug: 'wonderway-sn42-bi58-solder-paste-30g',
        why: 'The same low-temperature alloy family in a larger, cheaper 30 g syringe.',
      },
      {
        slug: 'chip-quik-nc191ax35-leaded-solder-paste',
        why: 'Standard 63/37 tin-lead paste for stronger joints at 183°C.',
      },
    ],
    faqs: [
      {
        question: 'What temperature does Chip Quik SMDLTLFPT4 melt at?',
        answer: '138°C (280°F), per the listing.',
      },
      {
        question: 'Is low-temperature solder paste strong enough?',
        answer:
          'For prototypes, repairs and indoor electronics, usually yes. Bismuth alloys are more brittle than tin-lead or SAC305, so avoid them where a board will be flexed, dropped or vibrated.',
      },
      {
        question: 'Do I need to clean the flux after using this paste?',
        answer: 'It is a no-clean paste, so cleaning is optional. Isopropyl alcohol removes the residue if you want a clean finish.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41vNaoUpkTL.jpg',
    imageWidth: 500,
    imageHeight: 400,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B08KR9R1S6',
    slug: 'chip-quik-nc191ax35-leaded-solder-paste',
    title: 'Chip Quik NC191AX35 Leaded Solder Paste',
    fullTitle: 'Chip Quik NC191AX35 Smooth Flow Leaded Solder Paste Sn63/Pb37 T4 35g Syringe',
    brand: 'Chip Quik',
    category: 'accessory',
    award: 'Best Leaded Solder Paste',
    rank: 122,
    ourScore: 8.6,
    priceTier: '$',
    featured: false,
    tagline: 'Classic 63/37 tin-lead paste in a 35 g syringe.',
    excerpt:
      'A 35 g syringe of Sn63/Pb37 solder paste with T4 powder and halogen-free flux, per the listing. 63/37 melts at 183°C and makes forgiving, shiny joints.',
    bestFor: 'Hobby SMD boards and repairs where lead-free is not required.',
    pros: [
      'Eutectic 63/37 melts cleanly at 183°C',
      'T4 powder for fine pads',
      'Halogen-free flux',
      'Larger 35 g syringe',
    ],
    cons: [
      'Contains lead: wash hands, keep food away',
      'Not for products that must be RoHS compliant',
      'Thin listing: no shelf-life or storage details',
    ],
    features: [
      'Sn63/Pb37 alloy',
      'T4 particle size',
      'Halogen-free',
      '35 g syringe',
    ],
    verdict:
      'Tin-lead 63/37 is the easiest solder alloy to work with, and that is just as true in paste form. It goes from solid to liquid at one temperature, 183°C, with no pasty range in between, so joints form quickly and look shiny when they are right. On a hobby bench where nothing has to meet lead-free rules, it is the paste that hides the most mistakes. Chip Quik\'s NC191 line is a common choice for hand rework, and 35 g lasts a hobby bench a long time.',
    roundupNote:
      'Tin-lead 63/37 paste: melts at 183°C, forgiving, shiny joints. The easiest paste for hobby boards that do not need to be lead-free.',
    inTheBox: ['Syringe of solder paste (35 g)'],
    firstSteps:
      'Warm the syringe to room temperature, then press a small dot onto each pad. Reflow at around 220–240°C on a hot plate or with hot air until every joint turns shiny. Wash your hands after handling leaded paste.',
    alternatives: [
      {
        slug: 'chip-quik-smdltlfpt4-low-temp-solder-paste',
        why: 'Lead-free and melts at 138°C, easier on parts, with more brittle joints.',
      },
      {
        slug: 'mg-chemicals-4900p-sac305-solder-paste',
        why: 'The standard lead-free alloy if your boards must be RoHS compliant.',
      },
    ],
    faqs: [
      {
        question: 'What alloy is Chip Quik NC191AX35?',
        answer: 'Sn63/Pb37 tin-lead with T4 powder, per the listing. That alloy melts at 183°C.',
      },
      {
        question: 'Is leaded solder paste safe for hobby use?',
        answer:
          'With basic habits: ventilation, no food or drink at the bench, and washing hands afterwards. Lead is absorbed through ingestion, not through the fumes, which are mostly flux.',
      },
      {
        question: 'What does T4 mean on solder paste?',
        answer: 'The powder size. T4 is a fine grade that prints and dispenses well on small surface-mount pads.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/416PxgvvzPL.jpg',
    imageWidth: 500,
    imageHeight: 400,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0BLSJQPR6',
    slug: 'wonderway-sn42-bi58-solder-paste-30g',
    title: 'Wonderway Sn42/Bi58 Solder Paste (30 g)',
    fullTitle: 'Wonderway Sn42/Bi58 T4 Lead Free Solder Paste No Clean, 138℃ Melting Point (30g)',
    brand: 'Wonderway',
    category: 'accessory',
    award: 'Best Budget Solder Paste',
    rank: 123,
    ourScore: 8.3,
    priceTier: '$',
    featured: false,
    tagline: 'Low-temperature lead-free paste in a large, inexpensive syringe.',
    excerpt:
      'A 30 g push syringe of Sn42/Bi58 paste: 138°C melting point, T4 powder, 10.5% flux and no-clean, per the listing. A low-cost way to practise reflow.',
    bestFor: 'Practising reflow and low-heat repairs without worrying about wasting paste.',
    pros: [
      'Melts at 138°C',
      'Twice the paste of the Chip Quik low-temp syringe',
      'No-clean flux, 10.5% content',
      'Push syringe for dispensing',
    ],
    cons: [
      'Bismuth alloy joints are more brittle',
      'Less established brand than Chip Quik or MG',
      'No silver in the alloy',
    ],
    features: [
      'Sn42/Bi58 alloy',
      '138°C melting point',
      'T4 particle size',
      '30 g net paste',
    ],
    verdict:
      'The cheapest way to find out whether reflow is for you. The alloy is the same low-temperature family as the Chip Quik paste above, without the small silver addition, and the syringe holds twice as much. That makes it the paste to practise with: ruin a few boards, learn how much paste a pad needs, and keep the better syringe for work that matters. The brittleness caveat that comes with all bismuth pastes applies here too.',
    roundupNote:
      'Low-temperature Sn42/Bi58 in a 30 g syringe. The budget paste for practising reflow.',
    inTheBox: ['Push syringe of solder paste (30 g net)'],
    firstSteps:
      'Practise on a spare board first: dispense one dot per pad, place a resistor, and heat until the paste goes shiny. Too much paste causes bridges and balls; halve the dot size if you see them.',
    alternatives: [
      {
        slug: 'chip-quik-smdltlfpt4-low-temp-solder-paste',
        why: 'A similar low-temp alloy with a little silver, from a long-standing rework brand.',
      },
      {
        slug: 'chip-quik-nc191ax35-leaded-solder-paste',
        why: 'Tin-lead paste for stronger, shinier joints.',
      },
    ],
    faqs: [
      {
        question: 'What is the melting point of Wonderway Sn42/Bi58 paste?',
        answer: '138°C, per the listing.',
      },
      {
        question: 'How much paste is in the Wonderway syringe?',
        answer: '30 g of paste (39 g total weight), per the listing.',
      },
      {
        question: 'Is Sn42/Bi58 solder paste lead-free?',
        answer: 'Yes. The alloy is tin and bismuth only.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41B56cbJu1L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B00M1RC0IU',
    slug: 'mg-chemicals-4900p-sac305-solder-paste',
    title: 'MG Chemicals 4900P SAC305 Solder Paste',
    fullTitle:
      'MG Chemicals 4900P SAC305, Solder Paste, No Clean, 25 g (0.9 oz) Pneumatic Dispenser (Complete with Plunger & Dispensing Tip)',
    brand: 'MG Chemicals',
    category: 'accessory',
    award: 'Best Lead-Free Solder Paste',
    rank: 124,
    ourScore: 8.4,
    priceTier: '$$',
    featured: false,
    tagline: 'The standard lead-free alloy, in a syringe with plunger and tip.',
    excerpt:
      'A 25 g syringe of SAC305 (3% silver) no-clean solder paste with plunger and dispensing tip, per the listing. Residues are non-corrosive and non-conductive.',
    bestFor: 'Lead-free boards that need full-strength joints.',
    pros: [
      'SAC305: the common lead-free production alloy',
      'Plunger and dispensing tip included',
      'Non-corrosive, non-conductive residue',
      'Strong joints compared with bismuth pastes',
    ],
    cons: [
      'Needs more heat: SAC305 melts around 217°C',
      'Smallest syringe here at 25 g',
      'Duller joints than tin-lead',
    ],
    features: [
      'SAC305 alloy (3% silver)',
      'No-clean flux',
      '25 g pneumatic dispenser',
      'Plunger and dispensing tip',
    ],
    verdict:
      'SAC305 is the alloy most lead-free electronics are built with, so this is the paste to use when a board has to be lead-free and still hold up to handling. It asks more of your tools: it melts around 217°C, so a hot plate or hot air station has to reach and hold reflow temperatures well above that. Joints look duller than tin-lead even when they are good, which takes some getting used to. MG Chemicals includes the plunger and tip, so it is ready to dispense out of the box.',
    roundupNote:
      'Lead-free SAC305 with plunger and tip. The paste for boards that must be lead-free and strong; needs more heat than the others.',
    inTheBox: ['25 g syringe of solder paste', 'Plunger', 'Dispensing tip'],
    firstSteps:
      'Fit the plunger and tip and let the paste reach room temperature. Dispense small dots, place parts, then heat until the paste fully flows; SAC305 needs a peak of roughly 240–250°C. Expect a satin finish rather than a mirror shine.',
    alternatives: [
      {
        slug: 'chip-quik-nc191ax35-leaded-solder-paste',
        why: 'Tin-lead paste that flows at lower heat, if lead-free is not required.',
      },
      {
        slug: 'chip-quik-smdltlfpt4-low-temp-solder-paste',
        why: 'Lead-free at 138°C, gentler on parts, with more brittle joints.',
      },
    ],
    faqs: [
      {
        question: 'What is SAC305 solder paste?',
        answer:
          'A lead-free alloy of tin with 3% silver and 0.5% copper. It melts at around 217–220°C and is the most common lead-free alloy in electronics.',
      },
      {
        question: 'Does MG Chemicals 4900P come with a dispensing tip?',
        answer: 'Yes. The listing includes a plunger and dispensing tip with the 25 g syringe.',
      },
      {
        question: 'Do I need to clean 4900P flux residue?',
        answer: 'It is no-clean; the listing describes the residue as non-corrosive and non-conductive.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/21rvYYNPZVL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0FDWNMC71',
    slug: 'wep-946d-iv-pcb-hot-plate',
    title: 'WEP 946D IV Mini PCB Hot Plate',
    fullTitle:
      'WEP 946D IV 100x50mm LED PCB Hot Plate 122°F~752°F | for SMD BGA Smartphone Microcomputer Rework Reflow, 210W Small Soldering Hot Plate, ℃/℉ Digital Temperature Control',
    brand: 'WEP',
    category: 'accessory',
    award: 'Best Small Hot Plate',
    rank: 125,
    ourScore: 8.5,
    priceTier: '$',
    featured: false,
    tagline: 'A 100 × 50 mm plate for small boards and LED strips.',
    excerpt:
      'A 210W hot plate with a 100 × 50 mm aluminium heating area, PID control and a 122–752°F range, per the listing. Metal guards around the plate.',
    bestFor: 'Reflowing small boards and preheating from below while you work with hot air.',
    pros: [
      'PID temperature control',
      'Metal guards around the plate',
      '°C/°F digital readout',
      'Small enough for a crowded bench',
    ],
    cons: [
      'Only 100 × 50 mm of heating area',
      '110–127V only',
      'No timer or reflow profile',
    ],
    features: [
      '100 × 50 mm heating area',
      '122–752°F (50–400°C)',
      '210W',
      'PID control, digital readout',
    ],
    verdict:
      'A hot plate does two jobs on a surface-mount bench. It reflows a small board on its own, and it preheats a board from below so hot air from above needs less heat to lift a part. The 946D IV is sized for the boards most hobby projects use: a sensor breakout, an LED strip, a small controller. PID control keeps the plate where you set it, and the metal guard is a sensible touch on something this hot. For boards wider than 50 mm, look at the larger plate below.',
    roundupNote:
      'A compact 210W plate with PID control and a 100 × 50 mm area. Right for small boards and for preheating under hot air.',
    firstSteps:
      'Place the board on the plate cold, set the temperature about 20–30°C above your paste\'s melting point, and watch for the paste to turn shiny. Lift the board off with tweezers and let it cool on a heat-proof mat; do not move parts while the solder sets.',
    alternatives: [
      {
        slug: 'soiiw-946c-200mm-hot-plate',
        why: 'A 200 × 200 mm plate for full-size boards.',
      },
      {
        slug: 'alientek-hp15-usb-c-hot-plate',
        why: 'A pocket USB-C plate with a reflow mode, for tiny boards.',
      },
    ],
    faqs: [
      {
        question: 'How big is the WEP 946D IV heating area?',
        answer: '100 × 50 mm (3.94 × 1.97 in), per the listing.',
      },
      {
        question: 'What temperature can the WEP 946D IV reach?',
        answer: '122–752°F (50–400°C), per the listing.',
      },
      {
        question: 'Can I use a hot plate with a hot air station?',
        answer:
          'Yes, and the listing suggests it: the plate heats the board from below while hot air works from above, which helps remove larger chips.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41wffZxh7VL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B082H12PPT',
    slug: 'soiiw-946c-200mm-hot-plate',
    title: 'Soiiw 946C+ 200 mm Hot Plate',
    fullTitle:
      '850W Soldering Hot Plate 200x200mm LED Electric Preheat Rework Station | Soiiw 110V LED Microcomputer Electric Welder Hot Plate Rework Heater for PCB Rework Phone Screen Repair Welding Lab Heating',
    brand: 'Soiiw',
    category: 'accessory',
    award: 'Best Large Hot Plate',
    rank: 126,
    ourScore: 8.2,
    priceTier: '$$',
    featured: false,
    tagline: 'An 850W, 200 × 200 mm plate for full-size boards.',
    excerpt:
      'An 850W hot plate with a 200 × 200 mm aluminium plate, 30–400°C range and microcontroller temperature control, per the listing.',
    bestFor: 'Reflowing or preheating boards too big for a mini plate.',
    pros: [
      '200 × 200 mm heating area',
      '850W heater',
      '30–400°C range',
      'Cooling holes in the housing',
    ],
    cons: [
      'Large and heavy for a hobby bench',
      'Takes longer to heat and cool than small plates',
      'Listing is general-purpose, not electronics-specific',
    ],
    features: [
      '200 × 200 mm aluminium plate',
      '850W',
      '30–400°C',
      'Microcontroller temperature control',
    ],
    verdict:
      'Once a board is wider than your hand, a mini plate heats one corner while the rest stays cold. A 200 × 200 mm plate heats the whole board evenly, which is what reflow needs. This Soiiw unit has an 850W heater behind that area and a 30–400°C range, enough for any paste on this page. It is a general lab hot plate as much as an electronics tool, so it is bulky, and a big aluminium plate takes a while to cool down after use. Give it a heat-proof spot of its own.',
    roundupNote:
      'An 850W, 200 × 200 mm plate that heats full-size boards evenly. Bulky and slow to cool.',
    firstSteps:
      'Set it on a heat-proof surface with space around the vents. Heat to your target before placing the board if your paste data sheet calls for a soak, or place the board cold for a simple ramp. Never leave it on unattended; the plate stays hot long after you switch it off.',
    alternatives: [
      {
        slug: 'wep-946d-iv-pcb-hot-plate',
        why: 'A 100 × 50 mm plate that heats faster for small boards.',
      },
      {
        slug: 'yihua-959d-hot-air-rework-station',
        why: 'Hot air for single parts when a whole-board reflow is not needed.',
      },
    ],
    faqs: [
      {
        question: 'How big is the Soiiw 946C+ plate?',
        answer: '200 × 200 mm, per the listing.',
      },
      {
        question: 'What is the temperature range of the Soiiw hot plate?',
        answer: '30–400°C, per the listing.',
      },
      {
        question: 'Can I reflow lead-free paste on this hot plate?',
        answer: 'Its 400°C maximum is well above the roughly 240–250°C peak that SAC305 paste needs.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/412ga6SyP3L.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0DWSVZ8N7',
    slug: 'alientek-hp15-usb-c-hot-plate',
    title: 'ALIENTEK HP15 USB-C Mini Hot Plate',
    fullTitle:
      'ALIENTEK HP15 Soldering Hot Plate,150W Heating Power, PD/QC Protocol,LCD Digital Constant Temperature 176-662°F, Reflow Soldering Station 50 X 50mm Plate',
    brand: 'ALIENTEK',
    category: 'accessory',
    award: 'Best USB-C Hot Plate',
    rank: 127,
    ourScore: 8.3,
    priceTier: '$$',
    featured: false,
    tagline: 'A pocket hot plate with a reflow mode, powered over USB-C.',
    excerpt:
      'A 50 × 50 mm hot plate with up to 150W, 80–350°C, constant-temperature and reflow modes, and USB-C PD/QC or DC power, per the listing. Colour light shows the plate temperature.',
    bestFor: 'Tiny boards, LED modules and portable kits where a mains plate is too much.',
    pros: [
      'Reflow mode as well as constant temperature',
      'USB-C PD/QC or DC power',
      'Colour light changes with temperature',
      'Tilt detection and over-temperature protection',
    ],
    cons: [
      'Only 50 × 50 mm',
      'Full power needs a high-wattage USB-C or DC supply',
      'Listing does not say whether a power supply is included',
    ],
    features: [
      '50 × 50 mm plate',
      '80–350°C, up to 150W',
      'Constant and reflow modes',
      'USB-C PD/QC and DC input',
    ],
    verdict:
      'The HP15 belongs to the same family as the USB-C soldering irons that have made portable benches practical. It is small, 50 by 50 millimetres, but it does something the mains plates here do not: a reflow mode, which runs the heat up and back down instead of just holding one temperature. For small breakout boards and LED modules that is exactly what reflow needs. The colour light that changes with temperature is a good safety cue on something this easy to forget is hot. Check your power supply before you buy; 150W is more than many USB-C chargers deliver.',
    roundupNote:
      'A 50 × 50 mm USB-C plate with a reflow mode. Great for tiny boards; needs a strong USB-C or DC supply.',
    firstSteps:
      'Power it from the strongest USB-C PD supply you have, or a DC adapter, and check the power setting matches. Use reflow mode for paste on a small board, constant mode for preheating. Lift the board off with tweezers; the plate edge is close to your fingers.',
    alternatives: [
      {
        slug: 'wep-946d-iv-pcb-hot-plate',
        why: 'Twice the plate area on mains power with PID control.',
      },
      {
        slug: 'soiiw-946c-200mm-hot-plate',
        why: 'A 200 × 200 mm plate for full-size boards.',
      },
    ],
    faqs: [
      {
        question: 'How is the ALIENTEK HP15 powered?',
        answer: 'Per the listing, from a USB-C supply using PD or QC, or from a DC supply.',
      },
      {
        question: 'What is reflow mode on the HP15?',
        answer:
          'A mode that runs a heating cycle for solder paste rather than holding one temperature, alongside a constant-temperature mode.',
      },
      {
        question: 'How hot does the HP15 get?',
        answer: '80–350°C (176–662°F), per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41vOdJAINEL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  // ---- Wave 5 (16 Dec 2026): Arduino starter kits ----
  {
    asin: 'B01CZTLHGE',
    slug: 'elegoo-uno-r3-most-complete-starter-kit',
    title: 'ELEGOO UNO R3 Most Complete Starter Kit',
    fullTitle:
      'ELEGOO UNO R3 Project Most Complete Starter Kit, Compatible with Arduino | 63 Items, 200+ Components, 30+ Guided Projects, PDF Tutorial, Organized Storage, STEM and DIY Circuit Building',
    brand: 'ELEGOO',
    category: 'accessory',
    award: 'Best Arduino Starter Kit',
    rank: 128,
    ourScore: 9.0,
    priceTier: '$$',
    featured: false,
    tagline: 'More than 200 parts and 30+ lessons, in a case that keeps them sorted.',
    excerpt:
      'An Arduino-compatible UNO R3 kit with 200+ components across 63 types, 30+ guided projects, a PDF tutorial and a 9V power supply, per the listing. No soldering needed.',
    bestFor: 'A beginner who wants one kit that covers sensors, displays, motors and RFID.',
    pros: [
      '200+ components, 63 types',
      'RFID, real-time clock, LCD, servo and stepper included',
      'Storage case with a small-parts box',
      '9V supply, battery and USB cable in the box',
    ],
    cons: [
      'ELEGOO board, not an original Arduino',
      'Tutorial is a PDF, not a printed book',
      'More parts than a first weekend needs',
    ],
    features: [
      'ELEGOO UNO R3 controller',
      '30+ guided projects',
      'Solderless breadboard and pre-soldered modules',
      '9V 1A supply, breadboard power module',
    ],
    verdict:
      'The kit that has become the default answer to "which Arduino kit should I buy?", and the parts list explains why. Beyond the LEDs and buttons every kit has, it carries the modules people want to try next: an RFID reader, a real-time clock, an LCD, a motion sensor, an ultrasonic distance sensor, a servo and a stepper motor. Thirty-plus lessons walk through them. The board is ELEGOO\'s own UNO R3, programmed in the normal Arduino IDE. Everything plugs into a breadboard, so you can learn circuits and code before you ever pick up an iron, and the case keeps 200 small parts from ending up in a drawer.',
    roundupNote:
      'The best all-round starter: 200+ parts, 30+ lessons and the modules people want next (RFID, clock, LCD, motors). An ELEGOO board, not an original Arduino.',
    inTheBox: [
      'ELEGOO UNO R3 board and USB cable',
      '200+ components across 63 types',
      'Breadboard and jumper wires',
      '9V 1A power supply, breadboard power module, 9V battery',
      'Storage case and small-parts box',
    ],
    firstSteps:
      'Install the Arduino IDE, download ELEGOO\'s tutorial and code for this kit, select "Arduino Uno" and the right port, and upload the Blink example before wiring anything. Then follow the lessons in order; the early ones teach the breadboard rows that every later project depends on.',
    alternatives: [
      {
        slug: 'elegoo-uno-r3-super-starter-kit',
        why: 'Fewer parts and 22+ lessons, if you want a smaller first kit.',
      },
      {
        slug: 'arduino-official-starter-kit-k000007',
        why: 'An original Arduino board and a printed projects book.',
      },
    ],
    faqs: [
      {
        question: 'Does the ELEGOO Most Complete kit work with the Arduino IDE?',
        answer: 'Yes. The listing says the ELEGOO UNO R3 board is programmed with the Arduino IDE using the included tutorial and example code.',
      },
      {
        question: 'Do I need to solder anything?',
        answer: 'No. The listing describes pre-soldered modules and a solderless breadboard.',
      },
      {
        question: 'How many projects are in the ELEGOO Most Complete Starter Kit?',
        answer: 'More than 30 guided projects, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/61zD-TeluHL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B009UKZV0A',
    slug: 'arduino-official-starter-kit-k000007',
    title: 'Official Arduino Starter Kit (K000007)',
    fullTitle:
      'Official Arduino Starter Kit [K000007] - 12 DIY Projects with Electronic Components & English Projects Book - Original Kit from Italy',
    brand: 'Arduino',
    category: 'accessory',
    award: 'Best Official Kit',
    rank: 129,
    ourScore: 8.9,
    priceTier: '$$$',
    featured: false,
    tagline: 'The original kit, with a printed book that teaches the ideas, not just the wiring.',
    excerpt:
      'Arduino\'s own starter kit: an original board, components and a printed English projects book with 12 projects, per the listing.',
    bestFor: 'Learners and classrooms who want the official board and a printed, step-by-step book.',
    pros: [
      'Original Arduino board and parts',
      'Printed projects book',
      'Projects explain the concepts as they go',
      'Sold by Arduino',
    ],
    cons: [
      'Costs more than kits with more parts',
      'Only 12 projects',
      'Listing gives a 30-day defect warranty',
    ],
    features: [
      'Original Arduino board',
      '12 projects',
      'Printed English projects book',
      'Component set for all 12 projects',
    ],
    verdict:
      'The official kit costs more than the clones and has fewer parts, so why buy it? Two reasons. The book is the best part: a printed, illustrated guide that explains why each circuit works before it asks you to build it, which suits people who learn better from paper than from a PDF on a second screen. And buying the original supports the people who make the Arduino software you will use either way. For a classroom, a gift or a learner who wants the real thing, it is the kit. For the most parts per dollar, ELEGOO wins.',
    roundupNote:
      'The original board and a printed book that explains the ideas. Fewer parts than the clones, for more money; buy it for the book and the board.',
    inTheBox: ['Original Arduino board', 'Components for 12 projects', 'Printed English projects book'],
    firstSteps:
      'Read the book\'s introduction chapters before Project 1; they cover the breadboard, Ohm\'s law and how to read a schematic. Install the Arduino IDE, connect the board and run Blink to check the connection, then work through the projects in order.',
    alternatives: [
      {
        slug: 'elegoo-uno-r3-most-complete-starter-kit',
        why: 'Far more parts and 30+ lessons, with an ELEGOO board.',
      },
      {
        slug: 'sunfounder-3-in-1-ultimate-starter-kit',
        why: 'Video courses and a robot car project, if you learn better from video.',
      },
    ],
    faqs: [
      {
        question: 'How many projects does the official Arduino Starter Kit have?',
        answer: '12, per the listing, with a printed English projects book.',
      },
      {
        question: 'Is the Arduino Starter Kit good for complete beginners?',
        answer: 'Yes. The listing describes it for complete beginners, and the book explains each concept before the project that uses it.',
      },
      {
        question: 'What is the difference between Arduino and ELEGOO kits?',
        answer:
          'Arduino kits use the original board and are made by the company behind the platform. ELEGOO makes compatible boards that run the same code in the same Arduino IDE, and packs more parts for the money.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51fPv6DsjQL.jpg',
    imageWidth: 500,
    imageHeight: 375,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0GV391HB3',
    slug: 'elegoo-uno-r4-wifi-super-starter-kit',
    title: 'ELEGOO UNO R4 WiFi Super Starter Kit',
    fullTitle:
      'ELEGOO UNO R4 WiFi Super Starter Kit Compatible with Arduino for Beginners | 48MHz Processor, 200+ Premium Components, STEM, Electronics Coding Kit, Online Tutorials, Students & Makers Friendly',
    brand: 'ELEGOO',
    category: 'accessory',
    award: 'Best for Wi-Fi Projects',
    rank: 130,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'The newer R4 board with Wi-Fi, Bluetooth and a built-in LED matrix.',
    excerpt:
      'A starter kit built on ELEGOO\'s UNO R4 WiFi board: 32-bit 48 MHz processor, USB-C, a 12 × 8 LED matrix, Wi-Fi and Bluetooth, plus 200+ components, per the listing.',
    bestFor: 'Beginners who want to reach connected (IoT) projects without changing boards.',
    pros: [
      'Wi-Fi and Bluetooth on the board',
      '32-bit 48 MHz processor, USB-C',
      'Built-in 12 × 8 LED matrix and Qwiic connector',
      'Works with UNO R3 shields, per the listing',
    ],
    cons: [
      'Online tutorials only',
      'Newer board: fewer older tutorials match it exactly',
      'ELEGOO board, not an original Arduino',
    ],
    features: [
      'ELEGOO UNO R4 WiFi board',
      '200+ components',
      'RFID, OLED, PIR, ultrasonic, motors',
      'Online tutorials with sample code',
    ],
    verdict:
      'The UNO R4 is the current generation of the classic Arduino board: faster, 32-bit, USB-C, and in the WiFi version, wireless on board. That matters the moment a project wants to send a reading to your phone or fetch the time from the internet; with an R3 you would need extra modules. ELEGOO pairs its R4 WiFi board with the same kind of 200-part kit as its R3 sets. The trade is that much of the internet\'s beginner material was written for the R3, so now and then a library or pin note needs checking.',
    roundupNote:
      'The R4 generation with Wi-Fi, Bluetooth and an LED matrix on the board, plus 200+ parts. The pick if you want connected projects later.',
    inTheBox: ['ELEGOO UNO R4 WiFi board', '200+ components and modules', 'Breadboard and jumper wires'],
    firstSteps:
      'In the Arduino IDE, install the "Arduino UNO R4 Boards" package from the Boards Manager, then pick "Arduino UNO R4 WiFi". Run the LED matrix example first; it confirms the board and USB-C cable work with nothing else wired up.',
    alternatives: [
      {
        slug: 'elegoo-uno-r3-most-complete-starter-kit',
        why: 'The classic R3 version, which most online tutorials match.',
      },
      {
        slug: 'sunfounder-3-in-1-ultimate-starter-kit',
        why: 'IoT and robot car projects with video lessons.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between UNO R3 and UNO R4?',
        answer:
          'R4 uses a 32-bit 48 MHz processor and USB-C; the R4 WiFi adds Wi-Fi, Bluetooth and an LED matrix. R3 is the older 8-bit board that most beginner tutorials were written for.',
      },
      {
        question: 'Will my UNO R3 shields work on the ELEGOO R4 WiFi?',
        answer: 'The listing says the kit is compatible with existing UNO R3 shields and projects.',
      },
      {
        question: 'Does the ELEGOO R4 WiFi kit need soldering?',
        answer: 'No. Parts plug into the breadboard and modules.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51FU9p81SUL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B01D8KOZF4',
    slug: 'elegoo-uno-r3-super-starter-kit',
    title: 'ELEGOO UNO R3 Super Starter Kit',
    fullTitle:
      'ELEGOO UNO R3 Project Super Starter Kit with PDF Tutorial for Beginners | Compatible with Arduino, 22+ Hands-on Projects, Upgraded Starter Kits with Power Supply, STEM, DIY Basic Circuit Building',
    brand: 'ELEGOO',
    category: 'accessory',
    award: 'Best Mid-Size Kit',
    rank: 131,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Sensors, motors and an LCD, without the parts you will not use yet.',
    excerpt:
      'An Arduino-compatible UNO R3 kit with 22+ guided lessons: LCD, ultrasonic and temperature sensors, IR remote, servo, stepper and DC motors, per the listing.',
    bestFor: 'A first kit for a family, a homeschool unit or a coding club.',
    pros: [
      '22+ guided lessons',
      'Servo, stepper and DC motor included',
      'Pre-soldered LCD header',
      'Breadboard power module',
    ],
    cons: [
      'No RFID or real-time clock (the larger kit has both)',
      'PDF tutorial only',
      'ELEGOO board, not an original Arduino',
    ],
    features: [
      'ELEGOO UNO R3 controller',
      'LCD1602 with pre-soldered header',
      'Ultrasonic, DHT11 and IR receiver',
      'Servo, stepper, relay and DC motor',
    ],
    verdict:
      'The middle of ELEGOO\'s range, and for many beginners the better buy than the biggest box. It keeps the parts that make projects feel real: a character LCD, distance and temperature sensors, an IR remote, and three kinds of motor. What it drops are the modules most people reach only later, such as RFID and a clock. The listing\'s own setup tips are practical: check the board and port in the IDE, watch polarity and breadboard rows, and keep the power module at 9V or below.',
    roundupNote:
      'The mid-size ELEGOO kit: 22+ lessons with an LCD, sensors and three kinds of motor. Drops RFID and the clock to keep the box smaller.',
    inTheBox: [
      'ELEGOO UNO R3 board',
      'LCD1602, ultrasonic sensor, DHT11, IR receiver and remote',
      'Servo, stepper motor, relay, DC motor and fan blade',
      'Breadboard, power module, LEDs, buttons, resistors, jumper wires',
    ],
    firstSteps:
      'Download the latest tutorial and code from ELEGOO, select the UNO board and the correct port, and run Blink. Check LED and capacitor polarity before powering each circuit, and keep the breadboard power module input at 9V or below, as the listing advises.',
    alternatives: [
      {
        slug: 'elegoo-uno-r3-most-complete-starter-kit',
        why: 'Adds RFID, a real-time clock and more modules for 30+ lessons.',
      },
      {
        slug: 'elegoo-uno-r3-basic-starter-kit',
        why: 'The minimal kit, if you only want to try the basics first.',
      },
    ],
    faqs: [
      {
        question: 'How many lessons are in the ELEGOO Super Starter Kit?',
        answer: '22+ guided lessons, per the listing.',
      },
      {
        question: 'Is the ELEGOO Super Starter Kit good for kids?',
        answer: 'It is used for family and classroom builds; the listing advises younger learners to work with an experienced adult.',
      },
      {
        question: 'Does it include a power supply?',
        answer: 'It includes a breadboard power module; keep its input at 9V or below, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51QHqR9ybyL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0B778L1DZ',
    slug: 'sunfounder-3-in-1-ultimate-starter-kit',
    title: 'SunFounder 3-in-1 Ultimate Starter Kit',
    fullTitle:
      'SunFounder Ultimate Starter Kit Compatible with Arduino UNO IDE Scratch, 3 in 1 IoT/Smart Car/Basic Kit with Online Tutorials, Video Courses, 192 Items, 87 Projects, Suitable for Age 8+ Beginners',
    brand: 'SunFounder',
    category: 'accessory',
    award: 'Best Video Lessons',
    rank: 132,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'Basics, a robot car and IoT projects, taught with video courses.',
    excerpt:
      'A 3-in-1 kit (basic, smart car and IoT) with 192 items and 87 projects, online tutorials and video courses made with Circuit Basics, per the listing. Arduino IDE or Scratch.',
    bestFor: 'Learners who prefer video, and kids from 8 who start with Scratch blocks.',
    pros: [
      'Video courses with Circuit Basics',
      '87 projects including a robot car and IoT',
      'Arduino IDE or Scratch',
      'Community forum and technical support',
    ],
    cons: [
      'Online material only',
      'The listing does not list every component',
      'Compatible board, not an original Arduino',
    ],
    features: [
      'Arduino-compatible Uno board',
      '192 items, 87 projects',
      'Basic, smart car and IoT tracks',
      'Video courses and online tutorials',
    ],
    verdict:
      'Some people learn from a PDF; many learn faster by watching someone wire the circuit first. SunFounder\'s kit is built around that: video courses made with the Circuit Basics site, plus written tutorials. It also covers three tracks in one box, basic circuits, a small robot car and internet-connected projects, so it keeps going after the LED lessons. Younger learners can start in Scratch, a block-based language, and move to Arduino code later. The listing is light on a full component list, so check SunFounder\'s site if a specific module matters to you.',
    roundupNote:
      'Video courses, Scratch or Arduino code, and three tracks (basics, robot car, IoT) in one box. The pick for learners who like to watch first.',
    firstSteps:
      'Start with the first video course and follow along on the breadboard, pausing after each step. If a child is learning, begin in Scratch mode and switch to the Arduino IDE once they understand inputs and outputs.',
    alternatives: [
      {
        slug: 'elegoo-uno-r3-most-complete-starter-kit',
        why: 'More components and a full parts list, with PDF lessons.',
      },
      {
        slug: 'elegoo-smart-robot-car-kit-v4',
        why: 'A complete camera robot car as a project on its own.',
      },
    ],
    faqs: [
      {
        question: 'How many projects are in the SunFounder 3-in-1 kit?',
        answer: '87 projects and 192 items, per the listing.',
      },
      {
        question: 'Can kids use the SunFounder kit with Scratch?',
        answer: 'Yes. The listing names Scratch alongside the Arduino IDE and says it suits beginners from age 8.',
      },
      {
        question: 'Are there video lessons?',
        answer: 'Yes. The listing describes video courses and online tutorials made with Circuit Basics.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/611pt4JREIL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07KPZ8RSZ',
    slug: 'elegoo-smart-robot-car-kit-v4',
    title: 'ELEGOO Smart Robot Car Kit V4',
    fullTitle:
      'ELEGOO UNO R3 Smart Robot Car Kit V4 with Camera, Compatible with Arduino | FPV Video, Line Tracking, Obstacle Avoidance, Auto Follow, App & IR Control, Class STEM Building & Coding Kit, Gift for 12+',
    brand: 'ELEGOO',
    category: 'accessory',
    award: 'Best Next Project',
    rank: 133,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'A camera robot car you build, then reprogram.',
    excerpt:
      'A robot car kit with an ELEGOO UNO R3, an ESP32 camera and Wi-Fi module, line-tracking and ultrasonic sensors, and a 2000 mAh rechargeable battery, per the listing. App or IR remote control.',
    bestFor: 'The project after a starter kit, or a first build for a robotics-minded teen.',
    pros: [
      'Live FPV video from an ESP32 camera',
      'Line tracking, obstacle avoidance, auto follow',
      'Keyed connectors reduce wiring mistakes',
      'Rechargeable 2000 mAh battery included',
    ],
    cons: [
      'The listing title says 12+, the bullets say 8+ with adult help',
      'A single project, not a parts kit',
      'Half-year warranty, per the listing',
    ],
    features: [
      'ELEGOO UNO R3 controller',
      'ESP32-WROVER camera and Wi-Fi module',
      'Line-tracking and ultrasonic sensors',
      'App and IR remote control',
    ],
    verdict:
      'Starter kits teach parts; a robot car puts them together into something that moves. ELEGOO\'s V4 car is one of the most popular ways to make that step. You assemble the chassis, plug the modules in with keyed connectors that only fit one way, and drive it from the app with a live camera view. Then the real lesson starts: open the example code and change how it follows a line or reacts to an obstacle. The age guidance in the listing contradicts itself (12+ in the title, 8+ with an adult in the bullets); we would go with the adult for anyone under 12.',
    roundupNote:
      'The step after a starter kit: a camera robot car you build, drive from an app and then reprogram. One project, not a parts box.',
    inTheBox: [
      'ELEGOO UNO R3 board',
      'ESP32-WROVER camera and Wi-Fi module',
      'Line-tracking and ultrasonic sensors',
      'Motors, chassis and IR remote',
      '2000 mAh rechargeable lithium-ion battery',
    ],
    firstSteps:
      'Charge the battery fully before the build. Follow the illustrated tutorial in order and test each module as the guide suggests rather than at the end. Drive it from the app first, then open the line-tracking example in the Arduino IDE and change one value at a time.',
    alternatives: [
      {
        slug: 'sunfounder-3-in-1-ultimate-starter-kit',
        why: 'A starter kit that includes a simpler robot car track.',
      },
      {
        slug: 'elegoo-uno-r3-most-complete-starter-kit',
        why: 'Learn the parts first with 30+ lessons, then build a car later.',
      },
    ],
    faqs: [
      {
        question: 'What age is the ELEGOO Smart Robot Car V4 for?',
        answer:
          'The listing title says 12+, while the bullets recommend 8+ with adult guidance for first-time builders. For under-12s, plan to build it together.',
      },
      {
        question: 'Does the ELEGOO robot car have a camera?',
        answer: 'Yes. An ESP32-WROVER-based camera and Wi-Fi module streams live FPV video to the app, per the listing.',
      },
      {
        question: 'Can I program the ELEGOO robot car myself?',
        answer: 'Yes. It is programmed in the Arduino IDE, and the listing encourages modifying the example code.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51HWb2FqOwL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B01DGD2GAO',
    slug: 'elegoo-uno-r3-basic-starter-kit',
    title: 'ELEGOO UNO R3 Basic Starter Kit',
    fullTitle:
      'ELEGOO UNO R3 Basic Starter Kit with Tutorial Compatible with Arduino IDE | PDF Tutorial, Basic Electronic Components Kit for Arduino Beginner, Learn Coding with Guided Projects',
    brand: 'ELEGOO',
    category: 'accessory',
    award: 'Best Budget Kit',
    rank: 134,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'The smallest way to find out whether you like Arduino.',
    excerpt:
      'A basic Arduino-compatible kit: UNO R3 board, breadboard, LEDs, buttons, resistors, a photoresistor, tilt switch, buzzer and a 74HC595 shift register, with a tutorial, per the listing.',
    bestFor: 'Trying Arduino for the first time without committing to a big kit.',
    pros: [
      'Lowest cost way in',
      'Teaches digital I/O, analog input and PWM',
      'Includes a 74HC595 shift register lesson',
      'Same board as the bigger ELEGOO kits',
    ],
    cons: [
      'No motors, displays or distance sensors',
      'You will outgrow it quickly',
      'Six-month warranty, per the listing',
    ],
    features: [
      'ELEGOO UNO R3-compatible board',
      'Breadboard, LEDs, RGB LED, buttons, resistors',
      'Photoresistor, tilt switch, active buzzer',
      '74HC595 shift register',
    ],
    verdict:
      'Not everyone who buys an Arduino kit opens it twice. The Basic kit is the low-risk way to find out: a board, a breadboard and enough parts to learn the core ideas, digital inputs and outputs, reading a light sensor, dimming an LED with PWM and driving more LEDs through a shift register. If it clicks, the board carries over to any bigger kit or module you buy next. If it does not, you have not paid for a box of motors you will never wire.',
    roundupNote:
      'The minimal kit: board, breadboard and basic parts for the core lessons. Cheap enough to find out whether Arduino is for you.',
    inTheBox: [
      'ELEGOO UNO R3-compatible board and USB cable',
      'Breadboard and jumper wires',
      'LEDs, RGB LED, buttons, resistors',
      'Photoresistor, tilt switch, active buzzer, 74HC595 shift register',
    ],
    firstSteps:
      'Upload Blink, then build the button and LED lesson. When you reach the shift register, follow the wiring diagram pin by pin; it is the lesson where most first mistakes happen.',
    alternatives: [
      {
        slug: 'elegoo-uno-r3-super-starter-kit',
        why: 'Adds an LCD, sensors and motors for 22+ lessons.',
      },
      {
        slug: 'elegoo-uno-r3-most-complete-starter-kit',
        why: 'The full kit, if you already know you will keep going.',
      },
    ],
    faqs: [
      {
        question: 'What is in the ELEGOO Basic Starter Kit?',
        answer:
          'An UNO R3-compatible board, breadboard, USB cable, LEDs, an RGB LED, buttons, resistors, jumper wires, a photoresistor, a tilt switch, an active buzzer and a 74HC595 shift register, per the listing.',
      },
      {
        question: 'Is the Basic kit enough to learn Arduino?',
        answer: 'Enough to learn the fundamentals. For motors, displays and sensors, step up to the Super or Most Complete kit.',
      },
      {
        question: 'Does the ELEGOO Basic kit need soldering?',
        answer: 'No. Everything plugs into the breadboard.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51DR1C7IjeL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  // ---- Wave 5 (16 Dec 2026): component testers and LCR meters ----
  {
    asin: 'B0DDBPWYP8',
    slug: 'fnirsi-lcr-p1-transistor-tester',
    title: 'FNIRSI LCR-P1 Transistor Tester',
    fullTitle:
      'FNIRSI LCR-P1 Transistor Tester, LCR Meter, Capacitor Tester, Auto Test | MOSFET/PNP/NPN, Diode/Zener, R/L/C & ESR Meter, SMD Adapter, NEC IR Remote Decode, Battery Test, USB-C Rechargeable',
    brand: 'FNIRSI',
    category: 'test',
    award: 'Best Component Tester',
    rank: 135,
    ourScore: 8.8,
    priceTier: '$',
    featured: false,
    tagline: 'Drop a part in, and it tells you what it is and which leg is which.',
    excerpt:
      'An automatic component tester for transistors, MOSFETs, diodes, Zeners, resistors, capacitors (with ESR), inductors and batteries, per the listing. Color screen, USB-C battery, SMD adapter.',
    bestFor: 'Sorting a parts drawer, checking salvaged parts and identifying unmarked transistors.',
    pros: [
      'Identifies the part type and pinout automatically',
      'Discharges capacitors on insertion, per the listing',
      'Replaceable SMD test seat',
      'USB-C rechargeable, firmware updates',
    ],
    cons: [
      'Parts must come off the board to test',
      'Small 1.44-inch screen',
      'Not a precision LCR meter',
    ],
    features: [
      'Tests BJT, MOSFET, FET, diode, Zener, R, L, C, ESR',
      '1.44-inch color screen',
      '300 mAh battery, USB-C',
      'NEC infrared remote decode',
    ],
    verdict:
      'A multimeter can tell you a resistor\'s value; it struggles to tell you whether an unmarked three-legged part is an NPN transistor or a MOSFET, and which leg is the gate. This kind of tester does exactly that: put the part in the clamp, press the button, and it names the part, draws its pinout and gives the key values. The LCR-P1 is FNIRSI\'s current version, with a color screen, USB-C charging and a seat that swaps for surface-mount parts. It also discharges a capacitor as you lock it in, which protects the tester. It is the most useful single purchase after a multimeter for anyone with a parts drawer.',
    roundupNote:
      'The pick for most benches: names the part, draws the pinout and measures R, L, C and ESR. Parts must be off the board.',
    firstSteps:
      'Charge it over USB-C. Put a known resistor in the clamp first to see how a result looks. For transistors, any leg can go in any slot; the tester works out the pinout. Never test a part that is still in a powered circuit.',
    alternatives: [
      {
        slug: 'diymore-lcr-tc1-transistor-tester',
        why: 'A cheaper tester of the same kind, with an IR decoder.',
      },
      {
        slug: 'fnirsi-lcr-st1-lcr-tweezers',
        why: 'Tweezers for testing surface-mount parts where they sit.',
      },
    ],
    faqs: [
      {
        question: 'What can the FNIRSI LCR-P1 test?',
        answer:
          'Per the listing: NPN and PNP transistors, MOSFETs and FETs, diodes, Zener diodes, resistors, capacitors (with ESR), inductors and batteries, plus NEC infrared remote codes.',
      },
      {
        question: 'Can the LCR-P1 test components on a circuit board?',
        answer: 'No. Like other clamp-type testers, it tests parts removed from the board.',
      },
      {
        question: 'Is the FNIRSI LCR-P1 rechargeable?',
        answer: 'Yes. It has a 300 mAh battery and a USB-C port for charging and firmware updates.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51fPbMaETAL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0FL7QG7MX',
    slug: 'fnirsi-lc1020e-lcr-meter',
    title: 'FNIRSI LC1020E 100 kHz LCR Meter',
    fullTitle:
      'FNIRSI LC1020E 100kHz LCR Meter, 19,999 Counts Resistor Inductor Capacitor Tester, Auto Component Detect, Measures ESR/Q/D/θ/X, 2.8” Color TFT, Dual Parameter Display, Sorting & Open/Short Calibration',
    brand: 'FNIRSI',
    category: 'test',
    award: 'Best LCR Meter',
    rank: 136,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'A real LCR meter: five test frequencies, Kelvin jacks and sorting.',
    excerpt:
      'A handheld LCR meter with test frequencies from 100 Hz to 100 kHz, 19,999 counts, ESR/Q/D/θ/X readings, open/short calibration and a tolerance sorting mode, per the listing.',
    bestFor: 'Measuring inductors and capacitors properly, and sorting parts to a tolerance.',
    pros: [
      'Five test frequencies up to 100 kHz',
      'Main and secondary readings shown together',
      'Four-terminal (Kelvin) jacks',
      'Sorting mode with pass/fail alerts',
    ],
    cons: [
      'Does not identify transistors',
      'More to learn than a one-button tester',
      'Calibrate before each session',
    ],
    features: [
      '100 Hz, 120 Hz, 1 kHz, 10 kHz, 100 kHz',
      '19,999 counts',
      'C 1 pF–100 mF, R 10 mΩ–10 MΩ, L 1 µH–100 H',
      '2.8-inch TFT, 3000 mAh battery',
    ],
    verdict:
      'Component testers guess a part\'s value at one low frequency. A proper LCR meter lets you choose the frequency, and that matters: a capacitor or inductor behaves differently at 100 Hz than at 100 kHz, and the value printed on the part was measured at one specific frequency. The LC1020E offers five, shows a secondary reading such as ESR or Q next to the main value, and has Kelvin jacks for accurate low-value measurements. The sorting mode, which checks parts against a nominal value and tolerance, is handy for matching parts for audio or filter builds.',
    roundupNote:
      'A proper LCR meter: choose the test frequency (to 100 kHz), see ESR or Q alongside, sort parts to a tolerance. Does not identify transistors.',
    firstSteps:
      'Run the open and short calibration with your test leads before measuring, as the listing instructs. Discharge capacitors fully first. Measure at the frequency the part\'s data sheet uses; electrolytics are usually rated at 120 Hz, small ceramics and inductors at 1 kHz or higher.',
    alternatives: [
      {
        slug: 'fnirsi-lcr-st1-lcr-tweezers',
        why: 'Tweezers with three test frequencies, for parts on a board.',
      },
      {
        slug: 'fnirsi-lcr-p1-transistor-tester',
        why: 'Identifies transistors and pinouts, if that is what you mostly need.',
      },
    ],
    faqs: [
      {
        question: 'What test frequencies does the FNIRSI LC1020E use?',
        answer: '100 Hz, 120 Hz, 1 kHz, 10 kHz and 100 kHz, per the listing.',
      },
      {
        question: 'What is the difference between an LCR meter and a component tester?',
        answer:
          'A component tester identifies a part and its pinout at a fixed test signal. An LCR meter measures inductance, capacitance and resistance at frequencies you choose, with secondary readings such as ESR, Q and D.',
      },
      {
        question: 'Can the LC1020E measure parts on a powered board?',
        answer: 'No. The listing warns not to measure live circuits; power the board off and discharge capacitors first.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51oCgdFMujL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0DBQ4SQGK',
    slug: 'fnirsi-lcr-st1-lcr-tweezers',
    title: 'FNIRSI LCR-ST1 LCR Tweezers',
    fullTitle:
      'FNIRSI LCR-ST1 10kHz LCR Meter Tweezers, Smart SMD Component Tester | Auto Recognition, D/Z/Q/R ESR, Data Export, for Capacitance Resistance Inductance Diode Continuity Electronics Circuit Board',
    brand: 'FNIRSI',
    category: 'test',
    award: 'Best SMD Tweezers',
    rank: 137,
    ourScore: 8.6,
    priceTier: '$',
    featured: false,
    tagline: 'Pinch a tiny surface-mount part and read its value.',
    excerpt:
      'LCR tweezers with 100 Hz, 1 kHz and 10 kHz test frequencies, auto recognition, D/Z/Q/ESR readings, data export and two tip shapes, per the listing.',
    bestFor: 'Checking chip resistors and capacitors, and sorting parts salvaged from boards.',
    pros: [
      'Three test frequencies',
      'Pointed and hook tips',
      'Saves readings and exports to a PC',
      'Rechargeable over a data cable',
    ],
    cons: [
      'Screen does not flip for left-hand use, per the listing',
      'No transistor identification',
      'Readings on a board can be affected by nearby parts',
    ],
    features: [
      '100 Hz, 1 kHz, 10 kHz; 0.3 or 0.6 Vrms',
      'R 10 mΩ–10 MΩ, C 1 pF–22 mF, L 1 µH–10 H',
      'D, Z, Q, R, ESR readings',
      '1.14-inch color display',
    ],
    verdict:
      'Surface-mount parts do not fit in a component tester clamp, and holding two multimeter probes on a part smaller than a grain of rice is a lost cause. LCR tweezers solve that: the meter is the tweezers. Pinch the part and the screen shows what it is and its value. The LCR-ST1 offers three test frequencies, which most cheap tweezers do not, and stores readings you can export as a spreadsheet. The listing notes the screen is fixed, so left-handed users read it upside down.',
    roundupNote:
      'Tweezers that measure: pinch an SMD part, read its value at one of three frequencies. Fixed screen; no transistor tests.',
    inTheBox: ['LCR-ST1 tweezers', 'Pointed and hook tweezer heads', 'Data/charging cable', 'Storage bag'],
    firstSteps:
      'Charge it, fit the pointed tips for chip parts, and short the tips together to check a near-zero reading. Test loose parts first; on a board, other parts in parallel can change the reading, so lift one end if a value looks wrong.',
    alternatives: [
      {
        slug: 'fnirsi-lc1020e-lcr-meter',
        why: 'A full LCR meter with five frequencies and Kelvin jacks.',
      },
      {
        slug: 'fnirsi-lcr-p1-transistor-tester',
        why: 'Identifies transistors and diodes as well as passives.',
      },
    ],
    faqs: [
      {
        question: 'What frequencies does the FNIRSI LCR-ST1 test at?',
        answer: '100 Hz, 1 kHz and 10 kHz, with a 0.3 or 0.6 Vrms test voltage, per the listing.',
      },
      {
        question: 'Can LCR tweezers measure parts on a circuit board?',
        answer:
          'Yes, on a powered-off board, but other parts connected in parallel can affect the reading. For an exact value, lift one end or test the part loose.',
      },
      {
        question: 'Can the LCR-ST1 export readings?',
        answer: 'Yes. It saves test records and transfers them to a PC as an Excel file, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41DO52+8PPL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B005NIBEYU',
    slug: 'atlas-esr70-capacitor-esr-meter',
    title: 'Atlas ESR70 Capacitor & ESR Meter',
    fullTitle: 'Velleman Atlas ESR70 Capacitance and ESR Meter',
    brand: 'Velleman',
    category: 'test',
    award: 'Best Capacitor ESR Meter',
    rank: 138,
    ourScore: 8.4,
    priceTier: '$$$',
    featured: false,
    tagline: 'A dedicated meter for the parts that fail most: electrolytic capacitors.',
    excerpt:
      'A capacitance and ESR meter for capacitors from 1 µF to 22,000 µF, with an ESR range of 0.00–40.0 Ω, 0.01 Ω resolution and audible alerts, per the listing.',
    bestFor: 'Repairing power supplies, amplifiers and old electronics where tired capacitors are the usual fault.',
    pros: [
      'Made for capacitors of any dielectric from 1 µF up',
      'ESR resolution down to 0.01 Ω',
      'Audible alerts for ESR levels',
      'From an established test gear maker',
    ],
    cons: [
      'Capacitors only',
      'Costs more than general testers',
      'Nothing below 1 µF',
    ],
    features: [
      '1 µF–22,000 µF capacitance',
      'ESR 0.00–40.0 Ω',
      '0.01 Ω ESR resolution',
      'Audible ESR alerts',
    ],
    verdict:
      'When an old power supply, amplifier or monitor stops working, the cause is very often an electrolytic capacitor that has dried out. Its capacitance may still read close to normal while its internal resistance, the ESR, has climbed. A dedicated ESR meter measures exactly that, with fine resolution at the low values that matter, and beeps so you can keep your eyes on the probes. The ESR70 does one job; if you repair electronics regularly, it is the job you will do most.',
    roundupNote:
      'A dedicated capacitor and ESR meter for repair work: 1 µF to 22,000 µF, ESR to 0.01 Ω, audible alerts. Capacitors only.',
    firstSteps:
      'Discharge every capacitor before testing; large power-supply capacitors can hold a dangerous charge. Compare readings with a known good capacitor of the same value, and replace any part whose ESR is clearly higher than its neighbours or its data sheet.',
    alternatives: [
      {
        slug: 'fnirsi-lcr-p1-transistor-tester',
        why: 'Measures ESR too, alongside transistors and other parts, for far less.',
      },
      {
        slug: 'fnirsi-lc1020e-lcr-meter',
        why: 'Measures ESR at several frequencies, plus inductors and resistors.',
      },
    ],
    faqs: [
      {
        question: 'What is ESR on a capacitor?',
        answer:
          'Equivalent series resistance: the small internal resistance of a capacitor. It rises as electrolytic capacitors age, which makes them run hot and stop filtering even when capacitance still reads normal.',
      },
      {
        question: 'What capacitors can the Atlas ESR70 test?',
        answer: 'Any type between 1 µF and 22,000 µF, including electrolytics, motor and smoothing capacitors, per the listing.',
      },
      {
        question: 'What ESR range does the ESR70 measure?',
        answer: '0.00 to 40.0 Ω with resolution down to 0.01 Ω, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41IbZxsXYzL.jpg',
    imageWidth: 500,
    imageHeight: 375,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0CGRRN7SW',
    slug: 'diymore-lcr-tc1-transistor-tester',
    title: 'diymore LCR-TC1 Transistor Tester',
    fullTitle:
      'diymore LCR Meter Transistor Tester,Transistor Meter,LCR-TC1 Multi-Function Transistor Capacitor Tester ESR Tester Full Color Display Automatic Checker Detector for Diode Triode LCR ESR NPN PNP',
    brand: 'diymore',
    category: 'test',
    award: 'Best Budget Component Tester',
    rank: 139,
    ourScore: 8.2,
    priceTier: '$',
    featured: false,
    tagline: 'The classic color-screen transistor tester for very little money.',
    excerpt:
      'An automatic tester for NPN/PNP transistors, MOSFETs, diodes, thyristors, resistors and capacitors with ESR, plus an infrared remote decoder, per the listing. Built-in rechargeable battery.',
    bestFor: 'A first component tester, or a spare for a shared bench.',
    pros: [
      'Identifies transistors, MOSFETs and thyristors',
      'IR remote decoder',
      'Rechargeable battery with charge light',
      'Auto and manual shut-off',
    ],
    cons: [
      'Charging input must stay at 4.5 V, per the listing',
      'Thin documentation; manual by email request',
      'No SMD adapter mentioned',
    ],
    features: [
      'NPN/PNP, N/P-channel MOSFET, diode, thyristor',
      'Resistor, capacitor and ESR',
      'Full color display',
      'Built-in lithium battery',
    ],
    verdict:
      'The LCR-TC1 is the common open-design transistor tester in a case with a color screen, and it does the core job well: clamp in an unknown part and it tells you what it is, which pin does what, and the main values. It costs less than the FNIRSI LCR-P1 and adds an infrared remote decoder. What you give up is polish: the listing warns that the charging input must stay at 4.5 V, and the manual is something you ask for by email. Read that charging note before you plug it in.',
    roundupNote:
      'The cheapest good tester: identifies transistors and pinouts, measures ESR, decodes IR remotes. Mind the 4.5 V charging note.',
    firstSteps:
      'Check the charging input requirement in the listing before connecting a charger; it states 4.5 V. Test a known resistor and a known transistor first so you recognise a normal result.',
    alternatives: [
      {
        slug: 'fnirsi-lcr-p1-transistor-tester',
        why: 'USB-C charging, an SMD seat and capacitor discharge protection.',
      },
      {
        slug: 'fnirsi-lcr-st1-lcr-tweezers',
        why: 'Tweezers for surface-mount passives.',
      },
    ],
    faqs: [
      {
        question: 'What does the diymore LCR-TC1 test?',
        answer:
          'Per the listing: NPN and PNP transistors, N- and P-channel MOSFETs, diodes (including double diodes), thyristors, resistors and capacitors with ESR, plus infrared remote codes.',
      },
      {
        question: 'How is the LCR-TC1 charged?',
        answer: 'Through its built-in lithium battery charging input. The listing warns the input voltage is 4.5 V and higher voltage will damage the tester.',
      },
      {
        question: 'Does the LCR-TC1 show transistor pinouts?',
        answer: 'Yes. It detects the part automatically and shows its pin assignment and values.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/4135lINfQxL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  // ---- Wave 5b (16 Dec 2026): component kits and perfboards ----
  {
    asin: 'B07QXP4KVZ',
    slug: 'bojack-630-pcs-1-percent-resistor-kit',
    title: 'BOJACK 630-Piece 1% Resistor Kit',
    fullTitle: 'BOJACK 630 Pcs 17 Values Resistor Kit 0 Ohm-1M Ohm with 1% 1/4W Metal Film Resistors Assortment Kit',
    brand: 'BOJACK',
    category: 'accessory',
    award: 'Best Resistor Kit',
    rank: 140,
    ourScore: 8.8,
    priceTier: '$',
    featured: false,
    tagline: 'Seventeen useful values, with extra of the four you use most.',
    excerpt:
      'A 630-piece kit of 1% 1/4W metal film resistors in 17 values from 0 Ω to 1 MΩ, with 60 each of the common values and a color code guide, per the listing.',
    bestFor: 'Anyone building their own circuits who is tired of being one resistor short.',
    pros: [
      '1% metal film, not 5% carbon',
      '60 each of 100 Ω, 220 Ω, 1 kΩ and 10 kΩ',
      'Color code guide included',
      'Thicker leads, per the listing',
    ],
    cons: [
      'Only 17 values (no 330 Ω or 3.3 kΩ)',
      '1/4W only',
      'Paper card packaging, not a compartment box',
    ],
    features: ['630 resistors, 17 values', '0 Ω to 1 MΩ', '±1% tolerance, 1/4W metal film', 'Color code guide'],
    verdict:
      'Every circuit you design yourself needs resistors, and most need the same handful of values: 220 Ω for LEDs, 1 kΩ and 10 kΩ for almost everything else. This kit is weighted toward exactly those, with 60 pieces of each common value and 30 of the rarer ones, so you run out of nothing quickly. The resistors are 1% metal film, which is tighter than the 5% carbon parts in many cheap kits and matters when you build a filter or a voltage divider. If you want more values to choose from, BOJACK\'s 25-value carbon kit fills the gaps for the same kind of money.',
    roundupNote:
      'The resistor kit to buy first: 17 values weighted toward the ones you use most, in 1% metal film. Fewer values than some kits.',
    inTheBox: ['630 metal film resistors in 17 values', 'Color code guide'],
    firstSteps:
      'Learn the color code with the included guide, then confirm a few values with a multimeter; it is the quickest way to stop misreading brown and red bands under a desk lamp.',
    alternatives: [
      { slug: 'mogaopi-1390-pcs-electronic-component-kit', why: 'Resistors plus capacitors, diodes, LEDs and transistors in one box.' },
      { slug: 'bojack-630-pcs-electrolytic-capacitor-kit', why: 'The capacitor kit to pair with it.' },
    ],
    faqs: [
      {
        question: 'What values are in the BOJACK 630-piece resistor kit?',
        answer:
          '0, 10, 20, 47, 100, 220 and 470 Ω; 1, 2.2, 4.7, 10, 22, 47, 100, 220 and 470 kΩ; and 1 MΩ, per the listing.',
      },
      {
        question: 'Is 1% better than 5% for resistors?',
        answer:
          'For LEDs and pull-ups, 5% is fine. For voltage dividers, filters and anything where two resistors must match, 1% metal film gives more predictable results.',
      },
      {
        question: 'Does the kit include a color code chart?',
        answer: 'Yes. The listing mentions a color code guide to help read the resistance.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51cuUEmxo8S.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B09237GYCD',
    slug: 'mogaopi-1390-pcs-electronic-component-kit',
    title: 'MOGAOPI 1,390-Piece Electronic Component Kit',
    fullTitle:
      'MOGAOPI Electronic Component Kit Total 1390 Pcs, LED Diodes | Metal Film Resistors, Electrolytic Capacitor Package, Common Diodes, Ceramic Capacitors, Common Transistor Assortment Box',
    brand: 'MOGAOPI',
    category: 'accessory',
    award: 'Best All-in-One Parts Kit',
    rank: 141,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'Six kinds of common parts, one box, one purchase.',
    excerpt:
      'A 1,390-piece assortment of resistors, electrolytic and ceramic capacitors, diodes, LEDs and transistors, each type bagged with values stamped, per the listing.',
    bestFor: 'Stocking a first parts drawer in one go.',
    pros: [
      'Six component types in one box',
      'Resistor bags stamped with values',
      'Transistors and diodes included',
      'Good value against buying each kit separately',
    ],
    cons: [
      'Listing does not give the full value list',
      'Fewer of each value than dedicated kits',
      'Bags inside a box, not individual compartments',
    ],
    features: [
      '1,390 pieces',
      'Resistors, electrolytic and ceramic capacitors',
      'Diodes, LEDs, transistors',
      'Values stamped on resistor bags',
    ],
    verdict:
      'Separate resistor, capacitor and semiconductor kits are better organised, but buying four of them adds up. This box covers the six kinds of part a hobby circuit uses most, from LEDs and resistors to transistors and both types of capacitor, so you can build most beginner schematics without placing another order. The trade-off is depth: fewer pieces per value, and a listing that does not spell out every value included. For a first parts drawer, that is the right trade.',
    roundupNote:
      'The one-box start: resistors, both kinds of capacitor, diodes, LEDs and transistors. Less depth per value than single-type kits.',
    firstSteps:
      'Sort the bags into a labelled organiser when it arrives; a box of loose bags becomes a mess after the first project. Check unfamiliar transistors with a component tester or a data sheet before using them.',
    alternatives: [
      { slug: 'bojack-630-pcs-1-percent-resistor-kit', why: 'More resistors in tighter 1% tolerance.' },
      { slug: 'bojack-630-pcs-electrolytic-capacitor-kit', why: 'A full electrolytic range in a compartment box.' },
    ],
    faqs: [
      {
        question: 'What is in the MOGAOPI component kit?',
        answer:
          'Diodes, metal film resistors, transistors, LEDs, electrolytic capacitors and ceramic capacitors, 1,390 pieces in total, per the listing.',
      },
      {
        question: 'Are the resistor values labelled?',
        answer: 'Yes. Each type is bagged and resistor values are stamped on the bag, per the listing.',
      },
      {
        question: 'Is a component kit good for Arduino projects?',
        answer: 'Yes. Resistors, LEDs, transistors and capacitors are the parts most Arduino projects add around the board.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41EJW4zQhhL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07PBQXQNQ',
    slug: 'bojack-630-pcs-electrolytic-capacitor-kit',
    title: 'BOJACK 630-Piece Electrolytic Capacitor Kit',
    fullTitle: 'BOJACK 24Value 630pcs Aluminum Electrolytic Capacitor Assortment Box Kit Range 0.1uF－1000uF',
    brand: 'BOJACK',
    category: 'accessory',
    award: 'Best Electrolytic Capacitor Kit',
    rank: 142,
    ourScore: 8.6,
    priceTier: '$$',
    featured: false,
    tagline: 'Twenty-four values and four voltages, in a box that keeps them apart.',
    excerpt:
      'A 630-piece kit of aluminum electrolytic capacitors in 24 values from 0.1 µF to 1000 µF, rated 10V to 50V and 105°C, in a labelled compartment box, per the listing.',
    bestFor: 'Power supply filtering, audio projects and replacing tired capacitors in repairs.',
    pros: [
      '24 values, 0.1 µF to 1000 µF',
      'Labelled compartments',
      'Rated to 105°C, per the listing',
      'Values and voltages printed on each part',
    ],
    cons: ['±20% tolerance (normal for electrolytics)', 'Top voltage 50V', 'Nothing above 1000 µF'],
    features: ['630 capacitors, 24 values', '10V, 16V, 25V, 50V', '−40°C to +105°C', 'Compartment storage box'],
    verdict:
      'Electrolytic capacitors smooth power rails and couple audio stages, and they are the part most often replaced when old electronics fail. A kit with 24 values across four voltage ratings covers almost every hobby need, and BOJACK\'s compartment box keeps each value apart so you are not reading tiny print on a pile of cans. The 105°C rating is the one to want for anything that runs warm. For repairs, match or exceed the original voltage rating; the kit tops out at 50V.',
    roundupNote:
      'Twenty-four values to 1000 µF in a labelled box, rated 105°C. The capacitor kit for power and audio work and simple repairs.',
    firstSteps:
      'Electrolytics are polarised: the stripe marks the negative lead, and the longer lead is positive. Fit them the right way round and choose a voltage rating comfortably above the circuit voltage.',
    alternatives: [
      { slug: 'bojack-600-pcs-ceramic-capacitor-kit', why: 'Small-value ceramic capacitors to cover what electrolytics cannot.' },
      { slug: 'mogaopi-1390-pcs-electronic-component-kit', why: 'Capacitors as part of a mixed parts box.' },
    ],
    faqs: [
      {
        question: 'What voltages are in the BOJACK electrolytic capacitor kit?',
        answer: '10V, 16V, 25V and 50V, per the listing.',
      },
      {
        question: 'What is the temperature rating?',
        answer: '−40°C to +105°C, per the listing.',
      },
      {
        question: 'Can I use these capacitors to repair a TV or monitor?',
        answer:
          'The listing names TV, monitor and audio repair. Match the capacitance and use an equal or higher voltage rating; anything above 50V needs a different part.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51gNwxgMmcS.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07P8N8BW9',
    slug: 'bojack-600-pcs-ceramic-capacitor-kit',
    title: 'BOJACK 600-Piece Ceramic Capacitor Kit',
    fullTitle: 'BOJACK 15 Type Values 600Pcs Ceramic Capacitor Assortment Kit Capacitors from 10pf to 100nF in a Box',
    brand: 'BOJACK',
    category: 'accessory',
    award: 'Best Ceramic Capacitor Kit',
    rank: 143,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'The small values every chip and crystal needs.',
    excerpt:
      'A 600-piece kit of multilayer ceramic capacitors, 15 values from 10 pF to 100 nF, 40 of each, in a resealable case, per the listing.',
    bestFor: 'Decoupling chips, crystal load capacitors and small filters.',
    pros: ['40 of every value', 'Includes 100 nF, the decoupling standard', 'Resealable storage case', 'Through-hole, breadboard friendly'],
    cons: ['Stops at 100 nF', '10% tolerance', 'Values are printed in code (e.g. 104), not plainly'],
    features: ['600 capacitors, 15 values', '10 pF to 100 nF', 'Multilayer ceramic, 10% tolerance', 'Resealable case'],
    verdict:
      'Electrolytics handle the big values; ceramics handle the small ones. The 100 nF capacitor next to every chip\'s power pin, the 22 pF pair beside a crystal, the small cap that tames a noisy button: all ceramic. This kit gives 40 of each of 15 values in that range. You will use the 100 nF compartment far faster than the rest. Learn the three-digit code (104 = 100 nF) and the kit is easy to work from.',
    roundupNote:
      'Fifteen small values, 40 of each, including the 100 nF decoupling cap every chip needs. Stops at 100 nF.',
    firstSteps:
      'Read the code: the first two digits are the value and the third is the number of zeros, in picofarads. 104 is 100,000 pF, or 100 nF. Put one 100 nF cap as close as you can to each chip\'s power pins.',
    alternatives: [
      { slug: 'bojack-630-pcs-electrolytic-capacitor-kit', why: 'The larger values, from 0.1 µF to 1000 µF.' },
      { slug: 'mogaopi-1390-pcs-electronic-component-kit', why: 'Ceramics as part of a mixed parts box.' },
    ],
    faqs: [
      {
        question: 'What values are in the BOJACK ceramic capacitor kit?',
        answer: '10, 20, 30, 47, 56, 68, 100, 220, 330 and 680 pF; 1, 4.7, 10, 47 and 100 nF, per the listing.',
      },
      {
        question: 'How many of each value?',
        answer: '40 pieces of each of the 15 values, 600 in total, per the listing.',
      },
      {
        question: 'Are ceramic capacitors polarised?',
        answer: 'No. Ceramic capacitors can go in either way round, unlike electrolytics.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51KEPDzKnpS.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07ZYPCXZ3',
    slug: 'electrocookie-solderable-breadboard-pcb',
    title: 'ElectroCookie Solderable Breadboard (12-Pack)',
    fullTitle:
      'ElectroCookie Solderable Breadboard PCB Board for Electronics Projects Compatible for DIY Arduino Soldering Projects, Gold-Plated (9 Pack + 3 Mini, Multicolor Pack)',
    brand: 'ElectroCookie',
    category: 'accessory',
    award: 'Best Breadboard-to-Solder Board',
    rank: 144,
    ourScore: 8.8,
    priceTier: '$$',
    featured: false,
    tagline: 'The breadboard layout, but soldered: move a working circuit across hole for hole.',
    excerpt:
      'Solderable boards with the same layout as a breadboard, gold-plated and through-plated, in a pack of 9 full and 3 mini boards, per the listing.',
    bestFor: 'Making a breadboard prototype permanent without redesigning it.',
    pros: [
      'Same layout as a breadboard',
      'Gold plating resists oxidation',
      'Through-plated holes',
      'Fits Arduino Nano, Pro Mini and NodeMCU',
    ],
    cons: ['Fixed layout limits dense designs', 'Costs more per board than plain perfboard', 'Listing gives no board dimensions'],
    features: ['9 full and 3 mini boards', 'Breadboard-style connections', 'Gold-plated, through-plated holes', 'Lead free, RoHS'],
    verdict:
      'The hardest part of moving a circuit off a breadboard is redrawing it for perfboard, where every connection has to be made by hand. A solderable breadboard skips that: the rows and power rails are already connected in the same pattern, so each part goes in the same hole it used on the breadboard. That makes it the easiest first step from prototype to permanent build. ElectroCookie\'s boards add gold plating and plated-through holes. For compact or complex circuits, plain perfboard gives more freedom.',
    roundupNote:
      'Same layout as a breadboard, so a working circuit moves across hole for hole. The easiest way to make a prototype permanent.',
    firstSteps:
      'Lay the board next to your breadboard and move one part at a time, soldering as you go. Trim leads after each joint. Check the power rails for shorts with a multimeter before connecting power.',
    alternatives: [
      { slug: 'elegoo-32-pcs-pcb-prototype-board-kit', why: 'Plain perfboard in five sizes for freeform layouts.' },
      { slug: 'smraza-104-pcs-pcb-board-kit', why: 'Perfboards plus headers and screw terminals.' },
    ],
    faqs: [
      {
        question: 'What is a solderable breadboard?',
        answer:
          'A circuit board with holes connected in the same pattern as a solderless breadboard, so you can solder a prototype in place without redesigning the connections.',
      },
      {
        question: 'How many boards are in the ElectroCookie pack?',
        answer: '9 full boards and 3 mini boards, per the listing.',
      },
      {
        question: 'Does it work with an Arduino Nano?',
        answer: 'The listing names Arduino Nano, Pro Mini and NodeMCU as compatible.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/61qnEknVtoL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B072Z7Y19F',
    slug: 'elegoo-32-pcs-pcb-prototype-board-kit',
    title: 'ELEGOO 32-Piece PCB Prototype Board Kit',
    fullTitle:
      'ELEGOO 32Pcs Double Sided PCB Board Prototype Kit for DIY Soldering | FR4 PCB, Five Sizes with Pre-Tinned Plated-Through Holes, 2.54 mm Pitch and Corner Mounting Holes for Soldered Prototypes',
    brand: 'ELEGOO',
    category: 'accessory',
    award: 'Best Perfboard Kit',
    rank: 145,
    ourScore: 8.6,
    priceTier: '$',
    featured: false,
    tagline: 'Plain, sturdy perfboard in five sizes, for circuits laid out your way.',
    excerpt:
      'Thirty-two double-sided FR4 perfboards in five sizes, with pre-tinned plated-through holes on a 2.54 mm grid and corner mounting holes, per the listing.',
    bestFor: 'Soldering practice and permanent builds where you choose the layout.',
    pros: [
      'Five sizes from 2 × 8 cm to 7 × 9 cm',
      'Double-sided, pre-tinned, plated-through',
      'Rigid 1.6 mm FR4',
      'Corner mounting holes',
    ],
    cons: ['Isolated pads: every connection is made by hand', 'No headers or parts included', 'More planning than a solderable breadboard'],
    features: ['32 boards, five sizes', 'Double-sided FR4, about 1.6 mm', '2.54 mm (0.1 in) pitch', 'Corner mounting holes'],
    verdict:
      'Perfboard is the blank page of electronics: a grid of separate pads, and every connection is yours to make with a solder bridge, a trimmed lead or a piece of wire. That freedom lets you pack a circuit tightly and fit it in an enclosure. ELEGOO\'s kit uses proper FR4 glass fibre, not the brittle brown phenolic of the cheapest boards, and the holes are plated through, so pads survive a bit of rework. The listing is admirably clear about limits: no bus strips, no parts, no wire. It also doubles as cheap soldering practice.',
    roundupNote:
      'Sturdy FR4 perfboard in five sizes with plated-through holes. Every connection is yours to make, which takes planning.',
    firstSteps:
      'Sketch the layout on squared paper first, one square per hole. Place the tallest parts last. Use bent component leads to join neighbouring pads and insulated wire for longer runs, and check continuity before powering up, as the listing advises.',
    alternatives: [
      { slug: 'electrocookie-solderable-breadboard-pcb', why: 'Pre-connected rows, if you want to copy a breadboard layout.' },
      { slug: 'smraza-104-pcs-pcb-board-kit', why: 'Adds headers, screw terminals and jumper caps.' },
    ],
    faqs: [
      {
        question: 'What sizes are in the ELEGOO PCB prototype kit?',
        answer: '4 × 6 cm, 3 × 7 cm, 5 × 7 cm, 2 × 8 cm and 7 × 9 cm, 32 boards in total, per the listing.',
      },
      {
        question: 'Do these perfboards have connected strips like a breadboard?',
        answer: 'No. The listing describes isolated pads with no bus strips or stripboard traces.',
      },
      {
        question: 'Are the boards good for soldering practice?',
        answer: 'Yes. The listing names classroom soldering exercises, and plated-through FR4 holds up to repeated heating.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/61g6ip850OL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07NM68FXK',
    slug: 'smraza-104-pcs-pcb-board-kit',
    title: 'Smraza 104-Piece PCB Board Kit',
    fullTitle:
      'Smraza 104pcs Double Sided PCB Board Kit, Prototype Boards for DIY Soldering and Electronic Project Circuit Boards Compatible with Arduino Kits, 30PCS 40 Pin 2.54mm Male and Female Header Connector',
    brand: 'Smraza',
    category: 'accessory',
    award: 'Best Perfboard Starter Set',
    rank: 146,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'Perfboards plus the headers and terminals that connect them to the world.',
    excerpt:
      'Thirty-one double-sided perfboards in five sizes, with 30 pin headers, 13 screw terminal blocks and 30 jumper caps, per the listing.',
    bestFor: 'Building Arduino add-on boards and projects with wires coming in and out.',
    pros: ['Headers (male, right-angle, female) included', '13 screw terminals for wires', '31 boards in five sizes', '30 jumper caps'],
    cons: ['Board material not stated', 'Fewer large boards (one 7 × 9 cm)', 'Paper packaging'],
    features: ['31 perfboards, five sizes', '30 × 40-pin headers', '13 screw terminal blocks', '30 jumper caps'],
    verdict:
      'A finished project needs more than a board: headers so an Arduino Nano or sensor can plug in and come out again, and screw terminals so power and speaker wires can be connected without soldering. Smraza bundles those with 31 perfboards, which saves a second order. The board mix leans small, with only one 7 × 9 cm board, and the listing does not name the material, so for a big build add a larger board separately.',
    roundupNote:
      'Perfboards bundled with pin headers, screw terminals and jumper caps. Leans toward small boards.',
    firstSteps:
      'Solder female headers to the board for any module you want to remove later, such as an Arduino Nano. Tack one pin, check the header is straight, then solder the rest.',
    alternatives: [
      { slug: 'elegoo-32-pcs-pcb-prototype-board-kit', why: 'FR4 boards with more large sizes.' },
      { slug: 'electrocookie-solderable-breadboard-pcb', why: 'Breadboard-style connections already in place.' },
    ],
    faqs: [
      {
        question: 'What comes in the Smraza 104-piece PCB kit?',
        answer:
          '31 double-sided boards (10 at 2 × 8 cm, 10 at 3 × 7 cm, 5 at 4 × 6 cm, 5 at 5 × 7 cm, 1 at 7 × 9 cm), 30 pin headers, 13 screw terminal blocks and 30 jumper caps, per the listing.',
      },
      {
        question: 'What are the screw terminals rated for?',
        answer: '300V and 16A with a 5.08 mm pitch, per the listing.',
      },
      {
        question: 'Can I mount an Arduino Nano on these boards?',
        answer: 'Yes. Solder the included female headers to the board and plug the Nano in, so it can be removed later.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/612ksX68rgL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  // ---- Wave 5b (16 Dec 2026): logic analyzers ----
  {
    asin: 'B07D21GG6J',
    slug: 'innomaker-la1010-logic-analyzer',
    title: 'innomaker LA1010 16-Channel Logic Analyzer',
    fullTitle:
      'innomaker LA1010 USB Logic Analyzer 16 Input Channels 100MHz with the English PC Software Handheld Instrument,Support Windows (32bit/64bit),Mac OS,Linux',
    brand: 'innomaker',
    category: 'test',
    award: 'Best Logic Analyzer',
    rank: 147,
    ourScore: 8.7,
    priceTier: '$$',
    featured: false,
    tagline: 'Sixteen channels at 100 MHz with software that is easy to learn.',
    excerpt:
      'A USB logic analyzer with 16 channels at a 100 MHz sample rate, KingstVIS software and 30+ protocol decoders (I2C, SPI, UART, CAN), for Windows, macOS and Linux, per the listing.',
    bestFor: 'Hobbyists moving past the cheapest analyzers who want more channels and speed.',
    pros: ['16 channels', '100 MHz sample rate', 'KingstVIS software included', 'Windows, macOS and Linux'],
    cons: ['Not the fastest at its level', 'Digital only', 'Software is its own, not sigrok'],
    features: ['16 inputs', '100 MHz sampling', '30+ protocol decoders', 'USB, cross-platform'],
    verdict:
      'An oscilloscope shows one or two signals in detail. A logic analyzer shows many digital lines at once and, more usefully, decodes them: instead of squinting at pulses, you read "I2C write to address 0x3C" on screen. The LA1010 is a well-known mid-level choice. Sixteen channels cover a parallel display or several buses at once, 100 MHz is ample for hobby microcontroller work, and the bundled KingstVIS software is easy to learn. For the first time you need to see why a sensor will not answer, it is the right size of tool.',
    roundupNote:
      '16 channels at 100 MHz with friendly software and 30+ decoders. The sensible step up from the cheapest analyzers.',
    firstSteps:
      'Install KingstVIS, connect ground first, then clip one channel to the line you suspect. Set a sample rate at least four times the bus speed and add the matching protocol decoder.',
    alternatives: [
      { slug: 'lonely-binary-8-channel-logic-analyzer-kit', why: 'A low-cost 8-channel kit to start with.' },
      { slug: 'saleae-logic-8-logic-analyzer', why: 'The professional choice, with analog inputs too.' },
    ],
    faqs: [
      {
        question: 'How many channels does the innomaker LA1010 have?',
        answer: '16 input channels at a 100 MHz sample rate, per the listing.',
      },
      {
        question: 'What protocols can the LA1010 decode?',
        answer: 'More than 30, including I2C, SPI, UART and CAN, per the listing.',
      },
      {
        question: 'Does the LA1010 work on a Mac?',
        answer: 'Yes. The listing names Windows 10/11, macOS 10.12 and later, and Linux.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41mCNClJrXL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0749G85W2',
    slug: 'saleae-logic-8-logic-analyzer',
    title: 'Saleae Logic 8',
    fullTitle: 'Logic 8 (Black) - Saleae 8-Channel Logic Analyzer',
    brand: 'Saleae',
    category: 'test',
    award: 'Best Professional Analyzer',
    rank: 148,
    ourScore: 8.7,
    priceTier: '$$$',
    featured: false,
    tagline: 'The analyzer professionals reach for, with analog capture on every input.',
    excerpt:
      'An 8-input USB logic analyzer: each input works as digital (to 100 MS/s) or analog (to 10 MS/s), with SPI, I2C and 23+ more decoders, for Mac, Windows and Linux, per the listing.',
    bestFor: 'Engineers and serious hobbyists who debug firmware often.',
    pros: ['Inputs capture digital or analog', '25+ protocol decoders', 'Mac, Windows and Linux', 'Sold by Saleae'],
    cons: ['Costs many times more than hobby analyzers', 'Only 8 channels', 'Analog rate (10 MS/s) is no oscilloscope'],
    features: ['8 digital/analog inputs', '100 MS/s digital, 10 MS/s analog', 'SPI, I2C and 23+ decoders', 'USB 2.0'],
    verdict:
      'Saleae made the USB logic analyzer something engineers liked using, and its software is still the benchmark. The Logic 8\'s trick is that every input can record analog as well as digital, so you can see a slow ramp or a noisy edge alongside the decoded data. That is a real help when a bus works on the bench and fails in the enclosure. It costs far more than a hobby analyzer, though. Buy it if debugging firmware is part of your job or a serious habit; for occasional use, the clones and the LA1010 do the decoding for a fraction.',
    roundupNote:
      'The professional standard: every input records digital or analog, with excellent software. Many times the cost of hobby analyzers.',
    firstSteps:
      'Download Saleae\'s Logic software, connect ground, and enable both digital and analog on the channel you are probing. Watch the analog trace for slow edges or noise when decoded data looks wrong.',
    alternatives: [
      { slug: 'alientek-dl16-plus-logic-analyzer', why: '16 channels and a faster sample rate for far less.' },
      { slug: 'innomaker-la1010-logic-analyzer', why: '16 digital channels and friendly software at a hobby price.' },
    ],
    faqs: [
      {
        question: 'Can the Saleae Logic 8 record analog signals?',
        answer: 'Yes. Each of the 8 inputs works as digital (up to 100 MS/s) or analog (up to 10 MS/s), per the listing.',
      },
      {
        question: 'What protocols does Saleae decode?',
        answer: 'SPI, I2C and 23+ more analyzers, per the listing.',
      },
      {
        question: 'Does Saleae Logic work on Mac and Linux?',
        answer: 'Yes. The listing says it is cross-platform: Mac, Windows and Linux.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/31D-soGV5iL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0CYP2BJSN',
    slug: 'alientek-dl16-plus-logic-analyzer',
    title: 'ALIENTEK DL16 Plus Logic Analyzer',
    fullTitle:
      'DL16 Plus USB Logic Analyzer with 500MHz Max Sample Rate,16Channels, 3.5Gbits Memory, USB 2.0 Interface,ARM FPGA Debug Protocol Decoding Software (DL16 Plus+Big/Small Test Hook)',
    brand: 'ALIENTEK',
    category: 'test',
    award: 'Best for Speed',
    rank: 149,
    ourScore: 8.5,
    priceTier: '$$',
    featured: false,
    tagline: 'Sixteen channels, a 500 MHz top rate and onboard memory.',
    excerpt:
      'A 16-channel USB logic analyzer with a 500 MHz maximum sample rate, onboard memory with stream mode, 120+ protocol decoders and 2 PWM outputs, in a metal case, per the listing.',
    bestFor: 'Fast buses and FPGA work, where cheaper analyzers run out of speed.',
    pros: ['500 MHz top sample rate', '16 channels', '120+ protocol decoders', 'Two PWM outputs for testing'],
    cons: ['Listing is vague on memory figures', 'Smaller community than Saleae or sigrok tools', 'More than a beginner needs'],
    features: ['16 channels', '500 MHz max sample rate', 'Hardware memory, stream mode', 'Metal CNC case, test hooks'],
    verdict:
      'Cheap 24 MHz analyzers stream samples straight to the PC, which limits how fast they can go. Analyzers like the DL16 Plus have onboard memory, so they can capture short bursts at much higher rates, here up to 500 MHz, then hand the data over. That matters for fast SPI, FPGA signals and glitches only a few nanoseconds long. The software decodes more than 120 protocols, and the analyzer can also output two PWM signals for testing. The listing\'s memory figures are muddled (the title says 3.5 Gbits, a bullet says 1G depth), so treat them as approximate.',
    roundupNote:
      'Onboard memory and a 500 MHz top rate across 16 channels, for fast buses and FPGA work. The listing\'s memory figures conflict.',
    firstSteps:
      'Use buffer mode for short, fast captures at high sample rates, and stream mode for long, slow captures. Connect ground on every probe cable you use.',
    alternatives: [
      { slug: 'saleae-logic-8-logic-analyzer', why: 'Analog capture and best-in-class software.' },
      { slug: 'innomaker-la1010-logic-analyzer', why: '16 channels at 100 MHz, if you do not need the speed.' },
    ],
    faqs: [
      {
        question: 'What is the maximum sample rate of the ALIENTEK DL16 Plus?',
        answer: '500 MHz, per the listing title.',
      },
      {
        question: 'How many protocols does the DL16 Plus decode?',
        answer: 'More than 120, with an open decoding library for custom protocols, per the listing.',
      },
      {
        question: 'Which operating systems does it support?',
        answer: 'Windows, Ubuntu and Mac, per the listing.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/41HZhu44YsL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B0FKGN3JMZ',
    slug: 'lonely-binary-8-channel-logic-analyzer-kit',
    title: 'LONELY BINARY 8-Channel Logic Analyzer Kit',
    fullTitle:
      'LONELY BINARY Logic Analyzer Kit, 8 Channel 24MHz USB with Breakout Boards | Base Module and Breadboard Adapter, USB-A and USB-C Cables, 10 Test Clips, 5 Alligator Clips, Storage Case, I2C SPI UART',
    brand: 'LONELY BINARY',
    category: 'test',
    award: 'Best Starter Analyzer',
    rank: 150,
    ourScore: 8.4,
    priceTier: '$',
    featured: false,
    tagline: 'A cheap 24 MHz analyzer, with the adapters that make it easy to hook up.',
    excerpt:
      'An 8-channel 24 MHz USB logic analyzer kit with a breakout board, breadboard adapter, USB-A and USB-C cables, 10 test clips, 5 alligator clips and a case, per the listing.',
    bestFor: 'Arduino and ESP32 users debugging I2C, SPI and UART for the first time.',
    pros: ['Breadboard adapter and breakout board', 'USB-A and USB-C cables', 'Test clips and case included', 'Very low cost'],
    cons: ['24 MHz limits fast buses', 'Streams to the PC, no onboard memory', 'Listing does not name the software'],
    features: ['8 channels, 24 MHz', 'Breakout and breadboard adapter boards', '10 test clips, 5 alligator clips', 'Windows, Mac, Linux'],
    verdict:
      'The 8-channel 24 MHz analyzer is the classic cheap first analyzer, and it is plenty for the buses Arduino projects use: I2C, slow SPI and serial. Many sellers ship a bare board and a tangle of wires. This kit adds a breadboard adapter, a breakout with clip pads, both USB cable types and a case, which removes most of the fiddly part. Pair it with free open-source software such as PulseView (sigrok) for protocol decoding.',
    roundupNote:
      'The classic 24 MHz 8-channel analyzer, plus adapters, clips and a case that make hookup easy. Plenty for Arduino buses.',
    firstSteps:
      'Install PulseView (sigrok), plug the breadboard adapter into your circuit\'s ground and signal rows, and capture at 4–10× the bus speed. Add the I2C or UART decoder to read the data.',
    alternatives: [
      { slug: 'keeyees-24mhz-8-channel-logic-analyzer', why: 'The same class of analyzer with SMD test hooks.' },
      { slug: 'innomaker-la1010-logic-analyzer', why: '16 channels at 100 MHz when you outgrow 24 MHz.' },
    ],
    faqs: [
      {
        question: 'Is a 24 MHz logic analyzer enough for Arduino?',
        answer: 'For I2C, UART and moderate-speed SPI, yes. Fast SPI or parallel buses need a faster analyzer.',
      },
      {
        question: 'What comes in the LONELY BINARY kit?',
        answer:
          'The analyzer base module, a logic level breakout board, a breadboard adapter, USB-A and USB-C cables, 10 test clips, 5 alligator clips and a storage case, per the listing.',
      },
      {
        question: 'What software works with it?',
        answer:
          'The listing does not name one. Analyzers of this type are commonly used with the free PulseView (sigrok) software; check with the seller.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51OkC2t7HKL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
  {
    asin: 'B07K6HXDH1',
    slug: 'keeyees-24mhz-8-channel-logic-analyzer',
    title: 'KeeYees 24 MHz 8-Channel Logic Analyzer',
    fullTitle:
      'KeeYees USB Logic Analyzer Device with 12PCS 6 Colors Test Hook Clip Set USB Cable 24MHz 8CH 8 Channel UART IIC SPI Debug for Arduino FPGA M100 SCM',
    brand: 'KeeYees',
    category: 'test',
    award: 'Best Budget Analyzer',
    rank: 151,
    ourScore: 8.2,
    priceTier: '$',
    featured: false,
    tagline: 'The lowest-cost way to see your I2C and serial data.',
    excerpt:
      'An 8-channel 24 MHz USB logic analyzer with 12 SMD test hook clips, compatible with sigrok for decoding RS232, SPI, I2C and 1-Wire, per the listing.',
    bestFor: 'A first analyzer at the lowest cost.',
    pros: ['12 SMD test hook clips', 'Works with sigrok, per the listing', 'Tutorial on GitHub', 'Lowest cost here'],
    cons: ['24 MHz limits fast buses', 'Bare board, no adapter', 'Manual by request'],
    features: ['8 channels, 24 MHz', '12 test hooks in 6 colors', 'USB cable', 'sigrok compatible'],
    verdict:
      'At this price there is no reason to debug a stubborn I2C sensor by guesswork. The KeeYees board is the common 24 MHz design, and it works with the free sigrok software for protocol decoding. Its useful extra is a set of 12 small hook clips that grip chip legs, which the bare board does not come with elsewhere. It is less tidy than the LONELY BINARY kit, with no adapter boards or case, but it does the same job.',
    roundupNote:
      'The cheapest way in: a 24 MHz analyzer with 12 hook clips, decoded with free sigrok software. No adapters or case.',
    firstSteps:
      'Install PulseView (sigrok). Clip ground first, then one hook onto the signal pin, and capture at several times the bus speed before adding a decoder.',
    alternatives: [
      { slug: 'lonely-binary-8-channel-logic-analyzer-kit', why: 'The same speed, with adapters, both USB cables and a case.' },
      { slug: 'innomaker-la1010-logic-analyzer', why: 'More channels and four times the sample rate.' },
    ],
    faqs: [
      {
        question: 'Does the KeeYees logic analyzer work with sigrok?',
        answer: 'The listing says it is compatible with sigrok for RS232, SPI, I2C and 1-Wire protocol analysis.',
      },
      {
        question: 'What clips come with it?',
        answer: '12 SMD IC test hook clips in 6 colors, per the listing.',
      },
      {
        question: 'Where is the KeeYees tutorial?',
        answer: 'The listing points to a tutorial on KeeYees\' GitHub and offers a PDF on request through Amazon.',
      },
    ],
    image: 'https://m.media-amazon.com/images/I/51+EULxY1WL.jpg',
    imageWidth: 500,
    imageHeight: 500,
    updatedAt: '2026-12-16',
  },
];
