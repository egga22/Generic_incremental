import Decimal from './break_eternity.js';

const SAVE_KEY = 'pocket-foundry-save-v2';
const PRESTIGE_STYLES = ['none', 'bar', 'ring', 'pie', 'multibar', 'letters', 'color', 'pro'];
const BASE_MAX_UPGRADE_LEVEL = 1000;
const FISHING_COST = 100;
const FISHING_REEL_WINDOW = 1600;
const RED_FISH_REEL_WINDOW = 850;
const GOLD_FISH_REEL_WINDOW = 650;
const DARK_MATTER_2_MAX = 20;
const GARBAGE_COST = '1e900';
const MAINLINE_SOFT_CAP = '1e1000';
const GEN_TIME_YEAR_SECONDS = 365 * 24 * 60 * 60;
const GEN_TIME_EON_YEARS = 1e9;
const MULTIVERSE_PLANCK_EXPONENT = 365;
const MULTIVERSE_METERS_EXPONENT = 329;
const DISTANCE_SCALE_EXPONENT_STEP = 303;
const MULTIVERSE_PLANCK_LENGTHS = `8.8065e${MULTIVERSE_PLANCK_EXPONENT}`;
const MULTIVERSE_METERS = `8.8065e${MULTIVERSE_METERS_EXPONENT}`;
const SKILL_UPGRADE_MAX = [1, 20, 50, 99, 20, 1, 30, 1, 3, 8, 1, 30, 1, 1, 1, 1, 1, 1, 1, 1, 20, 5, 60, 1, 10, 1, 3, 1, 1, 50, 50, 1, 1, 1, 25, 1, 1, 1, 1, 1, 1];
const SKILL_UPGRADE_LOAD_MAX = [1, 160, 50, 99, 110, 1, 30, 1, 3, 8, 1, 30, 1, 1, 1, 1, 1, 1, 1, 1, 20, 5, 60, 1, 10, 1, 3, 1, 1, 50, 50, 1, 1, 1, 25, 1, 1, 1, 1, 1, 1];
const MAINLINE_CURRENCIES = {
  points: 'balance', tokens: 'tokens', credits: 'credits', data: 'data', spark: 'spark', ascendance: 'ascendance'
};
const CURRENCY_KEYS = ['balance', 'runEarned', 'lifetime', 'tokens', 'credits', 'data', 'cubeClicks', 'alpha', 'ascendance', 'darkMatter', 'darkMatterCoinBoost', 'spark', 'fishPoints', 'ballPoints', 'fortuneBase', 'blackjackStake', 'epsilon', 'skill', 'challengePower', 'distance'];
const D = value => value instanceof Decimal ? value : new Decimal(value ?? 0);
const DISTANCE_SCALE_NAMES = [
  'Megaverse', 'Gigaverse', 'Teraverse', 'Petaverse', 'Hexaverse', 'Heptaverse',
  'Octaverse', 'Nonaverse', 'Decaverse', 'Undecaverse', 'Dodecaverse'
];
function distanceScalePrefix(number) {
  if (number >= 13 && number <= 19) return `${['Tri', 'Tetra', 'Penta', 'Hexa', 'Hepta', 'Octa', 'Nona'][number - 13]}deca`;
  if (number === 20) return 'Icos';
  if (number >= 21 && number <= 29) return ['Henicos', 'Docos', 'Tricos', 'Tetracos', 'Pentacos', 'Hexacos', 'Heptacos', 'Octacos', 'Nonacos'][number - 21];
  const tens = Math.floor(number / 10) * 10;
  const tensPrefix = { 30: 'Triaconta', 40: 'Tetraconta', 50: 'Pentaconta', 60: 'Hexaconta', 70: 'Heptaconta', 80: 'Octaconta', 90: 'Nonaconta' }[tens];
  if (number % 10 === 0) return tensPrefix;
  const unitsPrefix = ['Hen', 'Do', 'Tri', 'Tetra', 'Penta', 'Hexa', 'Hepta', 'Octa', 'Nona'][number % 10 - 1];
  return `${unitsPrefix}${tensPrefix.toLowerCase()}`;
}
function distanceScaleName(ordinal) {
  if (ordinal <= 2 + DISTANCE_SCALE_NAMES.length) return DISTANCE_SCALE_NAMES[ordinal - 3];
  if (ordinal === 100) return 'Omniverse';
  const prefix = distanceScalePrefix(ordinal - 1);
  return `${prefix}${prefix.endsWith('s') ? 'averse' : 'verse'}`;
}
const DISTANCE_MILESTONES = [
  { planckLengths: '1e6', name: 'Quectometer', symbol: 'qm', meters: '1e-30' },
  { planckLengths: '1e9', name: 'Rontometer', symbol: 'rm', meters: '1e-27' },
  { planckLengths: '1e12', name: 'Yoctometer', symbol: 'ym', meters: '1e-24' },
  { planckLengths: '1e15', name: 'Zeptometer', symbol: 'zm', meters: '1e-21' },
  { planckLengths: '1e18', name: 'Attometer', symbol: 'am', meters: '1e-18' },
  { planckLengths: '1e21', name: 'Femtometer', symbol: 'fm', meters: '1e-15' },
  { planckLengths: '1e24', name: 'Picometer', symbol: 'pm', meters: '1e-12' },
  { planckLengths: '1e27', name: 'Nanometer', symbol: 'nm', meters: '1e-9' },
  { planckLengths: '1e33', name: 'Millimeter', symbol: 'mm', meters: '1e-3' },
  { planckLengths: '1e36', name: 'Meter', symbol: 'm', meters: '1' },
  { planckLengths: '1e39', name: 'Kilometer', symbol: 'km', meters: '1e3' },
  { planckLengths: '1e42', name: 'Megameter', symbol: 'Mm', meters: '1e6' },
  { planckLengths: '1e45', name: 'Gigameter', symbol: 'Gm', meters: '1e9' },
  { planckLengths: '1e48', name: 'Terameter', symbol: 'Tm', meters: '1e12' },
  { planckLengths: '1e51', name: 'Petameter', symbol: 'Pm', meters: '1e15' },
  { planckLengths: '3.09e52', name: 'Parsec', symbol: 'pc', meters: '3.09e16' },
  { planckLengths: '3.09e61', name: 'Gigaparsec', symbol: 'Gpc', meters: '3.09e25' },
  { planckLengths: '8.8065e62', name: 'Universe', symbol: 'universes', meters: '8.8065e26' },
  { planckLengths: MULTIVERSE_PLANCK_LENGTHS, name: 'Multiverse', symbol: 'multiverses', meters: MULTIVERSE_METERS }
];
for (let ordinal = 3; ordinal <= 100; ordinal += 1) {
  const name = distanceScaleName(ordinal);
  const exponent = DISTANCE_SCALE_EXPONENT_STEP * (ordinal - 2);
  DISTANCE_MILESTONES.push({
    planckLengths: `8.8065e${MULTIVERSE_PLANCK_EXPONENT + exponent}`,
    name,
    symbol: `${name.toLowerCase()}s`,
    meters: `8.8065e${MULTIVERSE_METERS_EXPONENT + exponent}`
  });
}
function upgradeLevelMax() { return BASE_MAX_UPGRADE_LEVEL + (state?.cyan15Bought ? 250 : 0); }
const lt = (a, b) => D(a).lt(b);
const lte = (a, b) => D(a).lte(b);
const gt = (a, b) => D(a).gt(b);
const gte = (a, b) => D(a).gte(b);
const plus = (a, b) => D(a).plus(b);
const minus = (a, b) => D(a).minus(b);
const initialState = { balance: 0, runEarned: 0, lifetime: 0, printer: false, press: false, multiplierLevel: 0, incomeLevel: 0, powerLevel: 0, clickLevel: 0, logLevel: 0, exponentLevel: 0, exponentCapLevel: 0, capLevel: 0, tokens: 0, totalPrestiges: 0, tokenResetCount: 0, tokenMultiplierLevel: 0, discountLevel: 0, tokenBoostLevel: 0, expansionUnlocked: false, maxBuyUnlocked: false, maxBuyActive: false, tokenCreditLevel: 0, tokenDiscountLevel: 0, credits: 0, totalCreditPrestiges: 0, data: 0, totalDataPrestiges: 0, dataLore: Array(5).fill(false), gainZeroBought: false, gainZeroActive: false, priceOrigins: {}, creditEngine: false, creditExponentLevel: 0, heavyMint: false, cubeUnlocked: false, cubeLevel: 0, cubeClicks: 0, cubeTarget: 'points', freeRunUpgrades: false, passiveTokens: false, alphaUnlocked: false, alpha: 0, alphaGainPurchases: 0, alphaBoostLevel: 0, alphaCapLevel: 0, alphaNeutralBought: false, alphaGeneratorBought: false, alphaButtonNamesBought: false, alphaWobbleBought: false, alphaPowerOneBought: false, alphaBouncyBallBought: false, alphaTrianBought: false, fishingUnlocked: false, fishPoints: 0, fishGainLevel: 0, redFishLevel: 0, fishAlphaLevel: 0,
fishTimingLevel: 0, fishGoldenLevel: 0, fishSchoolLevel: 0, garbageUnlocked: false, darkMatterUnlocked: false, darkMatter: 0, darkMatter1Bought: false, darkMatter2Bought: false, darkMatter2Level: 0, darkMatter3Bought: false, darkMatter4Bought: false, darkMatter5Bought: false, darkMatterCoinBoost: 1, darkMatterFlipTimer: 0, darkMatterFlipDuration: 1, pyramidUnlocked: false, activeChallenge: '', challengeEndsAt: 0, completedChallenges: [], creditChallengeBoost: false, automationsUnlocked: false, automationBought: Array(12).fill(false), automationActive: Array(12).fill(false), ascendance: 0, totalAscendances: 0, ascCurrencyBoost: false, ascCreditExponent: false, ascCubePowerLevel: 0, ascCubeAutoclicker: false, ascCubeAscendance: false, ascCubeAlpha: false, ascPointDiscountLevel: 0, ascTotalLevelBoost: false, ascAllCurrencyLevel: 0, ascMainlinePowerLevel: 0, scaryModeLevel: 0, scaryModeActive: true, spark: 0, sparkPrestiges: 0, sparkUpgrade1Level: 0, sparkUpgrade2Level: 0, sparkUpgrade3Level: 0, pointUpgrade16Bought: false, pointUpgrade17Bought: false, pointUpgrade18Bought: false, pointUpgrade19Bought: false, pointUpgrade20Bought: false, pointUpgrade21Bought: false, pointUpgrade22Level: 0, pointUpgrade23Level: 0, cyan13Bought: false, cyan14Level: 0, cyan15Bought: false, cyanSquareCounts: [0, 0, 0] };
Object.assign(initialState, {
  tokenRoyaltyLevel: 0, tokenSingularityLevel: 0,
  creditVaultLevel: 0, creditCoreLevel: 0,
  ascendantForgeLevel: 0, ascendanceCoreLevel: 0,
  darkMatter5Level: 0,
  alphaHatsBought: false, alphaRoundedButtonsBought: false,
  alphaHatsActive: true, alphaRoundedButtonsActive: true,
  alphaButtonNamesActive: true, alphaWobbleActive: true,
  alphaMazeUnlocked: false, alphaMazeUpgrades: Array(12).fill(false),
  alphaMazeX: 1, alphaMazeY: 1, alphaMazeSeen: [],
  ballPoints: 0, ballPointGainBought: false, ballPointGainLevel: 0,
  ballCustomizationBought: false, ballPoisonBought: false, ballHomingBought: false,
  ballTwinsBought: false, ballSpeedyBought: false, ballDualCustomizationBought: false,
  ballCustomization: [], ballPoisonTimers: [],
  epsilon: 0, epsilonUnlocked: false, epsilonEscapeUnlocked: false,
  epsilonUpgrade1Bought: false, epsilonUpgrade2Level: 0, epsilonUpgrade3Level: 0,
  epsilonUpgrade4Level: 0, epsilonUpgrade5Level: 0, epsilonUpgrade6Level: 0,
  epsilonUpgrade7Level: 0, epsilonUpgrade8Level: 0, epsilonUpgrade9Bought: false,
  epsilonOctahedrons: [], epsilonOctahedronTimer: 0,
  sectionOctahedrons: [], sectionOctahedronTimer: 0,
  npcProgress: [0, 0, 0], npcTalks: [0, 0, 0],
  expedition: null, expeditionSeals: 0, expeditionBest: 0, expeditionUpgrades: [0, 0, 0],
  casinoUnlocked: false,
  alphaTerms: null, blackjackStakeKind: 'base',
  americanRoulette: false, blackjackStake: 0, blackjackDeck: [], blackjackPlayer: [], blackjackDealer: [], blackjackActive: false,
  prestigeAnimation: 'bar', hardMode: false,
  copyrightMode: false, kirbyUnlocked: false, kirbyAbility: 'beam',
  kirbyBeam: false, kirbyMirror: false, kirbyFullness: 0,
  kirbyFeedAt: 0, kirbySwitchAt: 0, kirbyBurstUntil: 0, kirbyNapUntil: 0,
  kirbyStoneSeconds: 0, kirbyStoneTarget: 'points', kirbyCatches: 0,
  fortuneUnlocked: false, fortuneClue: 0, fortuneHints: 0,
  fortuneCharges: 0, fortuneTokens: 0, fortuneFrame: 0, fortuneQuality: 0,
  fortuneWedges: ['points', 'tokens', 'multiplier', 'refund'],
  fortuneMilestone: 0, fortunePending: 0, fortuneSeconds: 0,
  fortuneMultiplier: 1, fortuneLast: '', fortuneStreak: 0, fortuneRefunds: 0,
  fortuneRerolled: false, fortuneBoost: false, fortuneBoostUntil: 0,
  fortuneBase: 0, fortuneResult: 'The mechanism is waiting.',
  dieShards: 0, dieRolls: 0, dieWins: 0, dieFaces: [], dieUpgrades: [0, 0, 0], dieStance: 'balanced', dieHistory: [],
  icosahedronUnlocked: false, icosahedronReadyAt: 0, icosahedronResult: 'Ready for your first roll.',
  cubeLoadouts: ['', '', ''], researchBranch: 'none', researchLevel: 0,
  completedCombos: [], achievements: [], achievementTheme: 'default',
  sparkCharge: 0, sparkBurstUntil: 0, sparkBurstPower: 1,
  automationPresets: ['off', 'off'], automationSeconds: [30, 60],
  automationReserve: [10, 10], automationLastReset: [0, 0],
  skillUnlocked: false, totalSkillPrestiges: 0, skillUpgradeLevels: Array(41).fill(0),
  skill: 0, challengePower: 0, genTime: 0, skillFuelRemaining: 0, skillFuelCooldown: 0, distance: 1,
  skillCyanSquareCounts: Array(3).fill(0)
});
const NPCS = [
  { name: 'Mira', role: 'Foundry mechanic', arrival: 'Here from the start', unlocked: () => true,
    lines: ['Every foundry starts with one machine. Get yours running, and we can build something worth keeping.', 'A reset is a new blueprint. Bring what you learned into the next run.', 'You kept the machines alive through all that change. I think we make a good team.'],
    quests: [
      ['Start your printer', () => state.printer, 'The first hum of a printer. That never gets old.'],
      ['Reach your first Token prestige', () => state.totalPrestiges > 0, 'You let the old workshop go. Now we have room to grow.'],
      ['Unlock the Cube', () => state.cubeUnlocked, 'A machine with no obvious moving parts. Finally, a challenge for both of us!']
    ] },
  { name: 'Orin', role: 'Reset cartographer', arrival: 'Arrives after your first Token prestige', unlocked: () => state.tokenResetCount > 0 || state.totalPrestiges > 0 || state.totalCreditPrestiges > 0 || state.totalAscendances > 0,
    lines: ['I map the roads between resets. The destination matters, but so does what you carry forward.', 'Credits open a longer road. Check your next reward before leaving this run.', 'My maps used to end here. Thanks to you, I need another notebook.'],
    quests: [
      ['Reach your first Credit prestige', () => state.totalCreditPrestiges > 0, 'The first crossing is on the map. I knew you would find it.'],
      ['Reach your first Data prestige', () => state.totalDataPrestiges > 0, 'Now we can read the landscape instead of just walking through it.'],
      ['Ascend for the first time', () => state.totalAscendances > 0, 'You found a road above the map. Let me walk the next stretch with you.']
    ] },
  { name: 'Vela', role: 'Pyramid archivist', arrival: 'Arrives when the Pyramid unlocks', unlocked: () => state.pyramidUnlocked,
    lines: ['The Pyramid remembers every trial you finish. I keep the stories the stones leave out.', 'Combined trials ask you to plan around two constraints. Read both before you enter.', 'There is an empty shelf in the archive. I have reserved it for your next discovery.'],
    quests: [
      ['Complete any Pyramid trial', () => state.completedChallenges.length > 0, 'One inscription restored. One story that will not be forgotten.'],
      ['Complete three different Pyramid trials', () => state.completedChallenges.length >= 3, 'Three stories, each won a different way. You are learning to read the stones.'],
      ['Complete a combined Pyramid trial', () => state.completedCombos.length > 0, 'Two constraints, one solution. Your name belongs in the archive.']
    ] }
];
let savedSnapshot;
let saveConflict = false;
const savedState = loadState();
let state = { ...initialState, ...savedState, totalPrestiges: savedState.totalPrestiges ?? savedState.tokens ?? 0, tokenResetCount: savedState.tokenResetCount ?? savedState.totalPrestiges ?? savedState.tokens ?? 0 };
if (!PRESTIGE_STYLES.includes(state.prestigeAnimation)) state.prestigeAnimation = 'bar';
for (const key of CURRENCY_KEYS) state[key] = normalizeSavedCurrency(Object.hasOwn(savedState, key) ? savedState[key] : initialState[key]);
if (lt(state.distance, 0)) state.distance = D(0);
state.automationBought = Array.from({ length: 12 }, (_, i) => Boolean(savedState.automationBought?.[i]));
state.automationActive = Array.from({ length: 12 }, (_, i) => Boolean(savedState.automationActive?.[i] ?? savedState.automationBought?.[i]));
state.dataLore = Array.from({ length: 5 }, (_, i) => Boolean(savedState.dataLore?.[i]));
state.darkMatter2Level = Math.max(0, Math.min(DARK_MATTER_2_MAX, Number(savedState.darkMatter2Level ?? (savedState.darkMatter2Bought ? 1 : 0)) || 0));
state.darkMatter5Level = Number.isSafeInteger(savedState.darkMatter5Level) && savedState.darkMatter5Level >= 0
  ? savedState.darkMatter5Level : Number(savedState.darkMatter5Bought === true);
state.darkMatter5Bought = state.darkMatter5Level > 0;
state.pointUpgrade22Level = Number.isInteger(savedState.pointUpgrade22Level) ? Math.max(0, Math.min(2, savedState.pointUpgrade22Level)) : 0;
state.pointUpgrade23Level = Number.isInteger(savedState.pointUpgrade23Level) ? Math.max(0, Math.min(30, savedState.pointUpgrade23Level)) : 0;
state.alphaButtonNamesBought = typeof savedState.alphaButtonNamesBought === 'boolean' ? savedState.alphaButtonNamesBought : false;
state.alphaWobbleBought = typeof savedState.alphaWobbleBought === 'boolean' ? savedState.alphaWobbleBought : false;
state.alphaHatsActive = typeof savedState.alphaHatsActive === 'boolean' ? savedState.alphaHatsActive : true;
state.alphaRoundedButtonsActive = typeof savedState.alphaRoundedButtonsActive === 'boolean' ? savedState.alphaRoundedButtonsActive : true;
state.alphaPowerOneBought = typeof savedState.alphaPowerOneBought === 'boolean' ? savedState.alphaPowerOneBought : false;
state.alphaBouncyBallBought = typeof savedState.alphaBouncyBallBought === 'boolean' ? savedState.alphaBouncyBallBought : false;
state.alphaTrianBought = typeof savedState.alphaTrianBought === 'boolean' ? savedState.alphaTrianBought : false;
state.fishGainLevel = Number.isInteger(savedState.fishGainLevel) ? Math.max(0, Math.min(2, savedState.fishGainLevel)) : 0;
state.redFishLevel = Number.isInteger(savedState.redFishLevel) ? Math.max(0, Math.min(1, savedState.redFishLevel)) : 0;
state.fishAlphaLevel = Number.isInteger(savedState.fishAlphaLevel) ? Math.max(0, Math.min(1, savedState.fishAlphaLevel)) : 0;
state.fishTimingLevel = Number.isInteger(savedState.fishTimingLevel) ? Math.max(0, Math.min(5, savedState.fishTimingLevel)) : 0;
state.fishGoldenLevel = Number.isInteger(savedState.fishGoldenLevel) ? Math.max(0, Math.min(5, savedState.fishGoldenLevel)) : 0;
state.fishSchoolLevel = Number.isInteger(savedState.fishSchoolLevel) ? Math.max(0, Math.min(10, savedState.fishSchoolLevel)) : 0;
if (!state.redFishLevel) state.fishGoldenLevel = 0;
if (state.fishGainLevel < 2) state.fishSchoolLevel = 0;
state.alphaMazeUnlocked = typeof savedState.alphaMazeUnlocked === 'boolean' ? savedState.alphaMazeUnlocked : false;
state.alphaMazeUpgrades = Array.from({ length: 12 }, (_, i) => Boolean(savedState.alphaMazeUpgrades?.[i]));
state.alphaMazeX = Number.isInteger(savedState.alphaMazeX) && savedState.alphaMazeX >= 0 && savedState.alphaMazeX < 31 ? savedState.alphaMazeX : 1;
state.alphaMazeY = Number.isInteger(savedState.alphaMazeY) && savedState.alphaMazeY >= 0 && savedState.alphaMazeY < 31 ? savedState.alphaMazeY : 1;
state.alphaMazeSeen = Array.isArray(savedState.alphaMazeSeen)
  && savedState.alphaMazeSeen.length <= 961
  && savedState.alphaMazeSeen.every(item => Number.isInteger(item) && item >= 0 && item < 961)
  ? [...new Set(savedState.alphaMazeSeen)] : [];
state.ballCustomizationBought = typeof savedState.ballCustomizationBought === 'boolean' ? savedState.ballCustomizationBought : false;
state.ballPoisonBought = typeof savedState.ballPoisonBought === 'boolean' ? savedState.ballPoisonBought : false;
state.ballHomingBought = typeof savedState.ballHomingBought === 'boolean' ? savedState.ballHomingBought : false;
state.ballTwinsBought = typeof savedState.ballTwinsBought === 'boolean' ? savedState.ballTwinsBought : false;
state.ballSpeedyBought = typeof savedState.ballSpeedyBought === 'boolean' ? savedState.ballSpeedyBought : false;
state.ballDualCustomizationBought = typeof savedState.ballDualCustomizationBought === 'boolean' ? savedState.ballDualCustomizationBought : false;
state.ballPointGainLevel = Number.isInteger(savedState.ballPointGainLevel) ? Math.max(0, Math.min(10, savedState.ballPointGainLevel)) : 0;
state.ballPointGainBought = Boolean(savedState.ballPointGainBought);
state.ballCustomization = Array.isArray(savedState.ballCustomization)
  && savedState.ballCustomization.length <= (state.ballDualCustomizationBought ? 2 : 1)
  && new Set(savedState.ballCustomization).size === savedState.ballCustomization.length
  && state.ballCustomizationBought
  && savedState.ballCustomization.every(option => (
    ['poison', 'homing', 'twins', 'speedy'].includes(option)
    && state[{ poison: 'ballPoisonBought', homing: 'ballHomingBought', twins: 'ballTwinsBought', speedy: 'ballSpeedyBought' }[option]]
  ))
  ? savedState.ballCustomization : [];
state.ballPoisonTimers = Array.isArray(savedState.ballPoisonTimers)
  && savedState.ballPoisonTimers.length <= 10000
  && savedState.ballPoisonTimers.every(timer => Number.isFinite(timer) && timer >= 0 && timer <= 5)
  ? savedState.ballPoisonTimers : [];
state.darkMatterFlipDuration = Math.max(1, Number(savedState.darkMatterFlipDuration) || 1);
state.cyanSquareCounts = Array.from({ length: 3 }, (_, i) => Math.max(0, Number(savedState.cyanSquareCounts?.[i]) || 0));
state.epsilonOctahedrons = Array.isArray(savedState.epsilonOctahedrons) && savedState.epsilonOctahedrons.length <= 3 && savedState.epsilonOctahedrons.every(n => Number.isInteger(n) && n >= 1 && n <= 9) ? savedState.epsilonOctahedrons : [];
state.epsilonOctahedronTimer = Number.isFinite(savedState.epsilonOctahedronTimer) && savedState.epsilonOctahedronTimer >= 0 && savedState.epsilonOctahedronTimer < 5 ? savedState.epsilonOctahedronTimer : 0;
state.sectionOctahedrons = Array.isArray(savedState.sectionOctahedrons) && savedState.sectionOctahedrons.length <= 30 && savedState.sectionOctahedrons.every(id => typeof id === 'string' && /^upgrade-[a-z0-9-]{1,80}$/.test(id)) ? savedState.sectionOctahedrons : [];
state.sectionOctahedronTimer = Number.isFinite(savedState.sectionOctahedronTimer) && savedState.sectionOctahedronTimer >= 0 && savedState.sectionOctahedronTimer < 5 ? savedState.sectionOctahedronTimer : 0;
state.priceOrigins ||= {};
state.skillUpgradeLevels = Array.from({ length: 41 }, (_, i) => Math.max(0, Math.min(SKILL_UPGRADE_LOAD_MAX[i], Math.floor(Number(savedState.skillUpgradeLevels?.[i]) || 0))));
if (!cubeTargetAvailable(state.cubeTarget)) state.cubeTarget = 'points';
state.skillCyanSquareCounts = Array.from({ length: 3 }, (_, i) => Math.max(0, Math.min(4, Math.floor(Number(savedState.skillCyanSquareCounts?.[i]) || 0))));
state.skillUpgradeLevels[1] = Math.min(state.skillUpgradeLevels[1], 20 + state.skillUpgradeLevels[4] * 2);
state.skillUpgradeLevels[4] = Math.min(state.skillUpgradeLevels[4], 20 + state.skillUpgradeLevels[11] * 3);
state.challengePower = D(state.skillUpgradeLevels.filter(level => level > 0).length + (state.skillUpgradeLevels[38] > 0 ? 4 : 0));
state.genTime = Number.isFinite(savedState.genTime) && savedState.genTime >= 0 ? savedState.genTime : 0;
state.skillFuelRemaining = state.skillUpgradeLevels[12] > 0 && Number.isFinite(savedState.skillFuelRemaining) && savedState.skillFuelRemaining >= 0
  ? Math.min(savedState.skillFuelRemaining, skillFuelDuration()) : 0;
state.skillFuelCooldown = Number.isFinite(savedState.skillFuelCooldown) && savedState.skillFuelCooldown >= 0 ? Math.min(savedState.skillFuelCooldown, 180) : 0;
if (!validExpedition(state.expedition) || (state.activeChallenge === 'expedition') !== Boolean(state.expedition)) {
  state.expedition = null;
  if (state.activeChallenge === 'expedition') { state.activeChallenge = ''; state.challengeEndsAt = 0; }
}
let toastTimer;
let activeTab = state.epsilonUnlocked && !state.epsilonEscapeUnlocked ? 'epsilon' : 'run';
let activeSectionCategory = '';
let travelerAppears = false;
let npcListMarkup = '';
const sectionOctahedronHits = new WeakMap();
const sillyButtonLabels = new Map();
const alphaBall = { x: 0, y: 0, vx: 210, vy: 170, initialized: false };
const alphaTwinBall = { x: 0, y: 0, vx: -210, vy: 170, initialized: false };
let alphaTwinElement;
const alphaBallTrails = [];
let alphaBallTrailElapsed = 0;
let fishingBiteAt = null;
let fishingRedFish = false;
let fishingGoldFish = false;
let fishingResult = 'Ready to cast.';

function loadState() {
  try {
    savedSnapshot = localStorage.getItem(SAVE_KEY);
    return JSON.parse(savedSnapshot) || {};
  } catch { return {}; }
}
function normalizeSavedCurrency(value) {
  if (value === null || value === Infinity || value?.__numericValue === 'Infinity' || value === 'Infinity') return D(1);
  try { const result = D(value); return result.isNan() ? D(0) : result; } catch { return D(0); }
}
function serializeState() {
  ensureAlphaTerms();
  const snapshot = { ...state };
  for (const key of CURRENCY_KEYS) snapshot[key] = state[key].toString();
  return JSON.stringify(snapshot);
}
function save() {
  if (saveConflict) return;
  if (localStorage.getItem(SAVE_KEY) !== savedSnapshot) {
    saveConflict = true;
    window.alert('Another tab updated this save. Close the other tab, then reload this one to continue from the latest save.');
    return;
  }
  const serialized = serializeState();
  if (serialized === savedSnapshot) return;
  localStorage.setItem(SAVE_KEY, serialized);
  savedSnapshot = serialized;
}
function incomeBase() { return (state.printer ? 1 : 0) + (state.press ? 1 : 0) + state.incomeLevel * (state.incomeLevel + 1) / 2; }
const EPSILON_UPGRADE_MAX = [0, 1, 1, 5, 4, 1, 1, 5, 2, 1];
const SKILL_PRESTIGE_COST = D('1e1000');
function epsilonUpgradeLevel(index) { return index === 1 ? Number(state.epsilonUpgrade1Bought) : index === 9 ? Number(state.epsilonUpgrade9Bought) : state[`epsilonUpgrade${index}Level`]; }
function epsilonUpgradeCost(index, level = epsilonUpgradeLevel(index)) {
  const base = [0, 0, .15, .3, 1, 7.5, 40, 100, 125, 2000][index];
  return D(base).times([0, 1, 1, 1.5, 1.5, 1, 1, 1.5, 1.5, 1][index] ** level);
}
function epsilonUpgradeReady(index) {
  if (index === 1) return true;
  if (index === 2) return state.epsilonUpgrade1Bought;
  if (index === 3) return state.epsilonUpgrade2Level > 0;
  if (index === 4) return state.epsilonUpgrade3Level > 0;
  if (index === 5) return state.epsilonUpgrade4Level > 0;
  if (index === 6) return state.epsilonUpgrade5Level > 0;
  if (index === 7) return state.epsilonUpgrade6Level > 0;
  if (index === 8) return state.epsilonUpgrade7Level === EPSILON_UPGRADE_MAX[7];
  return index === 9 && state.epsilonUpgrade1Bought
    && [2, 3, 4, 5, 6, 7, 8].every(upgrade => epsilonUpgradeLevel(upgrade) === EPSILON_UPGRADE_MAX[upgrade]);
}
function epsilonGainRate() {
  if (!state.epsilonUpgrade1Bought) return D(0);
  return D(.01 + state.epsilonUpgrade2Level * .01 + state.epsilonUpgrade3Level * .02)
    .times(D(1.1).pow(state.epsilonUpgrade4Level))
    .times(state.epsilonUpgrade5Level ? 1.5 : 1)
    .times(state.epsilonUpgrade6Level ? 3 : 1)
    .times(D(.75).pow(state.epsilonUpgrade7Level))
    .times(D(2.5).pow(state.epsilonUpgrade8Level));
}
function skillUpgradeCost(index, level = state.skillUpgradeLevels[index - 1]) {
  const baseCost = [0, 0, .1, .5, 5, 1, 15, 30, 0, 0, 0, 40, 100, 1000, 1000, 0, 5000, 20000, 100000, 500000, 2000000, 0, 100000, 0, 200000, 500000, 0, 0, 0, 1000000000][index];
  return D(baseCost).times(D(2).pow(level));
}
function skillGenTimeCost(index, level = state.skillUpgradeLevels[index - 1]) {
  const costs = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 180, 330, 0, 0, 0, 3600, 3600, 10800, 36000, 86400, 259200, 86400, 0, 3600, 0, 0, 259200, 0, 0, 604800];
  return index === 10 ? D(costs[index]).times(D(2).pow(level)) : D(costs[index] || 0);
}
function skillCyanUpgradeCost(index) {
  const baseCost = [0, D(259200), D(1000000), D(20000000)][index - 25];
  return baseCost.pow(D(2).pow(state.skillCyanSquareCounts[index - 26]));
}
function skillFuelMultiplier() { return (state.skillUpgradeLevels[19] > 0 ? 10 : 5) + state.skillUpgradeLevels[24]; }
function skillUpgradeMax(index) {
  if (index === 2) return 20 + state.skillUpgradeLevels[4] * 2;
  if (index === 5) return 20 + state.skillUpgradeLevels[11] * 3;
  return SKILL_UPGRADE_MAX[index - 1];
}
function distanceUpgradeCost(level = state.skillUpgradeLevels[29]) { return D(10).pow(level); }
function distanceMultiplierUpgradeCost(level = state.skillUpgradeLevels[30]) {
  return D(MULTIVERSE_PLANCK_LENGTHS).times(D(10).pow(level));
}
function distanceSkillUpgradeCost(index, level = state.skillUpgradeLevels[index - 1]) {
  if (index === 35) return D('20e9').times(D(20).pow(level));
  if (index === 36) return D(0);
  if (index === 34) return D(0);
  if (index === 37) return D('250e12');
  if (index === 38) return D(0);
  if (index === 39) return D('600e12');
  if (index === 40) return D('750e12');
  if (index === 41) return D(0);
  return index === 32 ? D('1e9') : D('750e6');
}
function distanceSkillUpgradeDistanceCost(index, level = state.skillUpgradeLevels[index - 1]) {
  if (index === 36) return D(MULTIVERSE_PLANCK_LENGTHS).times(D(10).pow(1000 + DISTANCE_SCALE_EXPONENT_STEP * 5));
  if (index === 37) return D('1e10036');
  if (index === 38) return D('1e12536');
  if (index === 39) return D('1e20036');
  if (index === 34) return D(MULTIVERSE_PLANCK_LENGTHS).times(D('1e20'));
  if (index === 35) return D(MULTIVERSE_PLANCK_LENGTHS).times(D('1e400')).times(D(20).pow(level));
  return index === 33 ? D(MULTIVERSE_PLANCK_LENGTHS).times(100) : D(0);
}
function distanceSkillUpgradeGenTimeCost(index) { return index === 39 ? D(200 * 86400) : index === 41 ? D(40 * 86400) : D(0); }
function distanceTravelMultiplier(travelLevel = state.skillUpgradeLevels[29], doublingLevel = state.skillUpgradeLevels[30]) {
  return D(1).plus(D(travelLevel).times(.2)).times(D(2).pow(doublingLevel));
}
function formatDistanceMultiplier(travelLevel = state.skillUpgradeLevels[29], doublingLevel = state.skillUpgradeLevels[30]) {
  return fmt(distanceTravelMultiplier(travelLevel, doublingLevel));
}
function skillUpgradeReady(index) {
  if (index === 1) return true;
  if (index === 38) return state.skillUpgradeLevels[35] > 0 && state.cubeUnlocked;
  if (index === 39) return state.skillUpgradeLevels[37] > 0;
  if (index === 40) return state.skillUpgradeLevels[38] > 0 && state.cubeUnlocked;
  if (index === 41) return state.skillUpgradeLevels[39] > 0 && state.cubeUnlocked;
  const prerequisite = { 2: 1, 3: 2, 4: 3, 5: 3, 6: 4, 7: 6, 8: 7, 9: 8, 10: 8, 11: 10, 12: 11, 13: 12, 14: 13, 15: 14, 16: 15, 17: 16, 18: 17, 19: 18, 20: 19, 21: 18, 22: 19, 23: 21, 24: 22, 25: 24, 26: 25, 27: 25, 28: 25, 29: 25, 30: 29, 31: 30, 32: 31, 33: 32, 34: 32, 35: 34, 36: 35, 37: 36 }[index];
  return state.skillUpgradeLevels[prerequisite - 1] > 0;
}
function skillUpgradeEffect(index) {
  if (index === 1) return 'Base Skill rate: +1 Skill/sec before debuff';
  if (index === 2) return 'Base Skill rate: +0.5 Skill/sec per level before debuff';
  if (index === 3) return `Base Skill rate: +${state.challengePower} Skill/sec per level before debuff`;
  if (index === 4) return `Skill gain multiplier: ×${(0.01 * (1 + state.skillUpgradeLevels[3])).toFixed(2)}`;
  if (index === 5) return `2S max level: ${skillUpgradeMax(2)}`;
  if (index === 6) return state.skillUpgradeLevels[5] > 0 ? 'Hover bonus: ×2 Skill gain' : 'Unlock: hover doubles Skill gain';
  if (index === 7) return 'Base Skill rate: +5 Skill/sec per level before debuff';
  if (index === 8) return 'Unlocks +1 GenTime/sec';
  if (index === 9) return 'Skill gain: ×1.2 per level';
  if (index === 10) return 'GenTime gain: ×1.05 per level';
  if (index === 11) return 'Hovered Small Dodecahedron: ×2 GenTime';
  if (index === 12) return `5S max level: ${skillUpgradeMax(5)}`;
  if (index === 13) return 'Unlocks 10 seconds of 5× Skill and GenTime gain, once every 3 minutes';
  if (index === 14) return 'Base Skill rate: +25 Skill/sec before debuff';
  if (index === 15) return `GenTime gain: ×${D(1).plus(state.challengePower.times(.25)).toNumber().toFixed(2)} from 1 + (0.25 × DP)`;
  if (index === 16) return 'Base Skill rate: +25 Skill/sec before debuff';
  if (index === 17) return 'GenTime gain: ×2';
  if (index === 18) return 'Fuel lasts 15 seconds instead of 10';
  if (index === 19) return 'Skill gain: ×2';
  if (index === 20) return 'Fuel multiplies Skill and GenTime gain by ×10';
  if (index === 21) return `Fuel duration: ${skillFuelDuration()} seconds`;
  if (index === 22) return `Skill gain: ×${D(2).pow(state.skillUpgradeLevels[21]).toString()}`;
  if (index === 23) return `Fuel cooldown: ${skillFuelCooldownDuration()} seconds`;
  if (index === 24) return `Base Skill rate: +${state.challengePower.times(1.5 * state.skillUpgradeLevels[23])} Skill/sec before debuff`;
  if (index === 25) return `Fuel multiplies Skill and GenTime gain by ×${skillFuelMultiplier()}`;
  if (index === 26) return 'GenTime gain: raised to the power of 1.1';
  if (index === 27) return `Skill gain: raised to the power of ${D(1.05).pow(state.skillUpgradeLevels[26])}`;
  if (index === 28) return 'Skill and GenTime gain: raised to the power of 1.025';
  if (index === 29) return 'Unlocks the Distance minigame';
  if (index === 30) return `Distance travel multiplier: ×${formatDistanceMultiplier()}`;
  if (index === 31) return `Distance gain: ×${D(2).pow(state.skillUpgradeLevels[30])}`;
  if (index === 32) return `Skill gain: ×${distanceSkillMultiplier()}`;
  if (index === 33) return '32S has no effect below 1 meter';
  if (index === 34) return `Active Fuel: Distance gain ×${skillFuelMultiplier()}`;
  if (index === 35) return `32S logarithm base: ${distanceSkillLogBase()}`;
  if (index === 36) return `Distance gain: ×${state.skillUpgradeLevels[35] ? state.challengePower : 1} DP`;
  if (index === 37) return `Travel button Distance gain: ×${state.skillUpgradeLevels[36] ? state.challengePower : 1} DP`;
  if (index === 38) return `Cube multiplier: ×${cubeMultiplier('distance')} Travel button Distance gain`;
  if (index === 39) return 'Skill and GenTime gain: ×2';
  if (index === 40) return `Skill gain: +10/sec before debuff · Cube multiplier: ×${cubeMultiplier('skill')}`;
  if (index === 41) return `GenTime gain: ×${cubeMultiplier('genTime')} with the Cube`;
  return '';
}
function distanceMilestoneStatus() {
  let current = 'Planck Length';
  for (const milestone of DISTANCE_MILESTONES) {
    if (gte(state.distance, milestone.planckLengths)) current = milestone.name;
    else return {
      current,
      next: `${milestone.name} (${milestone.symbol}) at ${fmt(milestone.planckLengths)} Planck Lengths (${formatDistanceMeters(milestone.meters)} m)`
    };
  }
  return gt(state.distance, DISTANCE_MILESTONES.at(-1).planckLengths)
    ? { current: 'Beyond the Omniverse', next: 'Keep going beyond the Omniverse' }
    : { current, next: `${current} milestone reached` };
}
function formatDistanceMeters(meters) {
  const distanceInMeters = D(meters);
  if (distanceInMeters.eq(0)) return '0';
  if (distanceInMeters.layer === 1 && Math.abs(distanceInMeters.e) >= 10000) {
    return `${distanceInMeters.m.toFixed(2).replace(/\.?0+$/, '')}e${distanceInMeters.e}`;
  }
  return distanceInMeters.toExponential(2).replace(/\.?0+e/, 'e').replace(/e\+/g, 'e');
}
function distanceUnit(value) {
  let unit = { planckLengths: '1', symbol: 'Planck Length', meters: '1e-36' };
  for (const milestone of DISTANCE_MILESTONES) {
    if (gte(value, milestone.planckLengths)) unit = milestone;
    else break;
  }
  return unit;
}
function formatDistanceAmount(value) {
  const unit = distanceUnit(value);
  const amount = D(value).div(unit.planckLengths);
  const formattedAmount = fmt(amount);
  const symbol = unit.symbol.endsWith('verses') && formattedAmount === '1' ? unit.symbol.slice(0, -1)
    : unit.symbol === 'Planck Length' && !amount.eq(1) ? 'Planck Lengths' : unit.symbol;
  return `${formattedAmount} ${symbol}`;
}
function formatDistance() {
  const unit = distanceUnit(state.distance);
  const amount = D(state.distance).div(unit.planckLengths);
  return `${formatDistanceAmount(state.distance)} (${formatDistanceMeters(D(unit.meters).times(amount))} m)`;
}
function advanceDistance() {
  if (!state.skillUnlocked || !state.skillUpgradeLevels[28]) return;
  const startingDistance = gt(state.distance, 0) ? state.distance : D(1);
  const fuelMultiplier = state.skillUpgradeLevels[33] > 0 && state.skillFuelRemaining > 0 ? skillFuelMultiplier() : 1;
  const dpMultiplier = state.skillUpgradeLevels[35] > 0 ? state.challengePower : D(1);
  const travelDpMultiplier = state.skillUpgradeLevels[36] > 0 ? state.challengePower : D(1);
  const cubeMultiplierValue = state.skillUpgradeLevels[37] > 0 ? cubeMultiplier('distance') : D(1);
  state.distance = startingDistance.times(distanceTravelMultiplier()).times(fuelMultiplier).times(dpMultiplier).times(travelDpMultiplier).times(cubeMultiplierValue);
  render(); save();
}
function distanceSkillLogBase() {
  return 100 - state.skillUpgradeLevels[34];
}
function distanceSkillMultiplier() {
  if (!state.skillUpgradeLevels[31]) return D(1);
  if (state.skillUpgradeLevels[32] && lt(state.distance, '1e36')) return D(1);
  if (!gt(state.distance, 0)) return D(0);
  const base = distanceSkillLogBase();
  return D(state.distance).log(base).minus(D('1e36').log(base));
}
let smallDodecahedronHovered = false;
function formatGenTime(seconds) {
  const total = Math.floor(seconds);
  const years = total / GEN_TIME_YEAR_SECONDS;
  if (years >= GEN_TIME_EON_YEARS) return `${(years / GEN_TIME_EON_YEARS).toFixed(3)} eons`;
  if (years > 1) return `${years.toFixed(3)} years`;
  const days = Math.floor(total / 86400);
  const hours = Math.floor(total % 86400 / 3600);
  const minutes = Math.floor(total % 3600 / 60);
  const remainder = total % 60;
  return `${days}d ${hours}h ${minutes}m ${remainder}s`;
}
function skillGainRate(fuelActive = false) {
  const levels = state.skillUpgradeLevels;
  const baseRate = D(Number(levels[0] > 0) + levels[1] * .5 + D(state.challengePower).toNumber() * levels[2] + levels[6] * 5 + (levels[13] > 0 ? 25 : 0) + (levels[15] > 0 ? 25 : 0) + (levels[39] > 0 ? 10 : 0))
    .plus(state.challengePower.times(1.5 * levels[23]));
  const debuff = .01 * (1 + levels[3]);
  const dodecahedron = levels[5] > 0 && smallDodecahedronHovered ? 2 : 1;
  return baseRate.times(debuff).times(D(1.2).pow(levels[8])).times(dodecahedron)
    .times(levels[18] > 0 ? 2 : 1).times(D(2).pow(levels[21]))
    .times(fuelActive && levels[12] > 0 ? skillFuelMultiplier() : 1)
    .pow(D(1.05).pow(levels[26]).times(D(1.025).pow(levels[27])))
    .times(distanceSkillMultiplier()).times(levels[38] > 0 ? 2 : 1).times(cubeMultiplier('skill'))
}
function genTimeGainRate(fuelActive = false) {
  const levels = state.skillUpgradeLevels;
  if (!levels[7]) return D(0);
  const speed = D(1.05).pow(levels[9]);
  const dodecahedron = levels[10] > 0 && smallDodecahedronHovered ? 2 : 1;
  const dpMultiplier = levels[14] > 0 ? D(1).plus(state.challengePower.times(.25)) : D(1);
  return speed.times(dodecahedron).times(dpMultiplier).times(levels[16] > 0 ? 2 : 1)
    .times(fuelActive && levels[12] > 0 ? skillFuelMultiplier() : 1)
    .pow(D(1.1).pow(levels[25]).times(D(1.025).pow(levels[27])))
    .times(levels[38] > 0 ? 2 : 1).times(cubeMultiplier('genTime'));
}
function skillFuelDuration() { return (state.skillUpgradeLevels[17] > 0 ? 15 : 10) + state.skillUpgradeLevels[20]; }
function skillFuelCooldownDuration() {
  const cooldown = Math.max(1, 180 - state.skillUpgradeLevels[22]);
  return cooldown * (kirbyBonus('spark') > 1 ? .8 : 1);
}
function startSkillFuel() {
  if (!state.skillUpgradeLevels[12] || state.skillFuelRemaining > 0 || state.skillFuelCooldown > 0) return;
  state.skillFuelRemaining = skillFuelDuration();
  state.skillFuelCooldown = skillFuelCooldownDuration();
  toast('Fuel activated');
  render(); save();
}
function tickSkill(elapsed) {
  const fueledElapsed = Math.min(elapsed, state.skillFuelRemaining);
  const normalElapsed = elapsed - fueledElapsed;
  const earned = skillGainRate(true).times(fueledElapsed).plus(skillGainRate(false).times(normalElapsed));
  if (gt(earned, 0)) state.skill = plus(state.skill, earned);
  const genTimeEarned = genTimeGainRate(true).times(fueledElapsed).plus(genTimeGainRate(false).times(normalElapsed));
  state.genTime += genTimeEarned.toNumber();
  state.skillFuelRemaining = Math.max(0, state.skillFuelRemaining - elapsed);
  state.skillFuelCooldown = Math.max(0, state.skillFuelCooldown - elapsed);
}
function buySkillUpgrade(index) {
  if (!Number.isInteger(index) || index < 1 || index > 41 || !state.skillUnlocked || !skillUpgradeReady(index) || state.skillUpgradeLevels[index - 1] >= skillUpgradeMax(index)) return;
  if (index === 30) {
    const cost = distanceUpgradeCost();
    if (lt(state.distance, cost)) return;
    state.distance = minus(state.distance, cost);
    if (state.skillUpgradeLevels[29] === 0) state.challengePower = plus(state.challengePower, 1);
    state.skillUpgradeLevels[29] += 1;
    toast('Upgrade 30S bought');
    render(); save();
    return;
  }
  if (index >= 32 && index <= 41) {
    const skillCost = distanceSkillUpgradeCost(index);
    const distanceCost = distanceSkillUpgradeDistanceCost(index);
    const genTimeCost = distanceSkillUpgradeGenTimeCost(index);
    if (lt(state.skill, skillCost) || lt(state.distance, distanceCost) || lt(state.genTime, genTimeCost)) return;
    state.skill = minus(state.skill, skillCost);
    state.distance = minus(state.distance, distanceCost);
    state.genTime -= genTimeCost.toNumber();
    if (state.skillUpgradeLevels[index - 1] === 0) state.challengePower = plus(state.challengePower, index === 39 ? 5 : 1);
    state.skillUpgradeLevels[index - 1] += 1;
    toast(`Upgrade ${index}S bought`);
    render(); save();
    return;
  }
  if (index === 31) {
    const cost = distanceMultiplierUpgradeCost();
    if (lt(state.distance, cost)) return;
    state.distance = D(1);
    if (state.skillUpgradeLevels[30] === 0) state.challengePower = plus(state.challengePower, 1);
    state.skillUpgradeLevels[30] += 1;
    toast('Upgrade 31S bought');
    render(); save();
    return;
  }
  const isCyan = index >= 26 && index <= 28;
  const cost = isCyan ? skillCyanUpgradeCost(index) : skillUpgradeCost(index);
  const skillCost = isCyan && index === 26 ? D(0) : cost;
  const timeCost = index === 26 ? cost : isCyan ? D(0) : skillGenTimeCost(index);
  if (lt(state.skill, skillCost) || lt(state.genTime, timeCost)) return;
  state.skill = minus(state.skill, skillCost);
  state.genTime -= timeCost.toNumber();
  if (state.skillUpgradeLevels[index - 1] === 0) state.challengePower = plus(state.challengePower, 1);
  state.skillUpgradeLevels[index - 1] += 1;
  if (isCyan) {
    for (let other = 26; other <= 28; other += 1) {
      if (other !== index) state.skillCyanSquareCounts[other - 26] += 1;
    }
  }
  toast(`Upgrade ${index}S bought`);
  render(); save();
}
function epsilonOctahedronCount() { return state.epsilonOctahedrons.length; }
function syncEpsilonOctahedrons() {
  const created = Number(state.epsilonUpgrade2Level > 0)
    + Number(state.epsilonUpgrade5Level > 0)
    + Number(state.epsilonUpgrade6Level > 0);
  const removed = Math.min(3, state.epsilonUpgrade7Level);
  const count = Math.max(0, created - removed);
  while (state.epsilonOctahedrons.length > count) state.epsilonOctahedrons.pop();
  while (state.epsilonOctahedrons.length < count) state.epsilonOctahedrons.push(1 + Math.floor(Math.random() * 9));
  if (!count) state.epsilonOctahedronTimer = 0;
}
function updateEpsilonOctahedrons(elapsed) {
  syncEpsilonOctahedrons();
  if (!epsilonOctahedronCount()) return;
  state.epsilonOctahedronTimer += elapsed;
  while (state.epsilonOctahedronTimer >= 5) {
    state.epsilonOctahedronTimer -= 5;
    state.epsilonOctahedrons = state.epsilonOctahedrons.map(position => {
      const next = 1 + Math.floor(Math.random() * 8);
      return next >= position ? next + 1 : next;
    });
  }
}
function sectionUpgradeTargets() {
  const sections = ['run-upgrades', 'token-upgrades', 'credit-upgrades', 'skill-upgrades', 'data-upgrades', 'spark-upgrades', 'cube-panel', 'alpha-upgrades', 'darkmatter-upgrades', 'ascendance-upgrades', 'epsilon-upgrades'];
  return sections.flatMap(id => Array.from(document.querySelectorAll(`#${id} .upgrade[id^="upgrade-"]`)))
    .concat(Array.from(document.querySelectorAll('#icosahedron-panel article[id^="upgrade-"]')))
    .filter(card => !card.hidden && card.querySelector('button[id^="buy-"], button[data-die-upgrade]'));
}
function sectionUpgradeCurrency(card) {
  if (card.id.startsWith('upgrade-fish-')) return 'fishPoints';
  if (card.id.startsWith('upgrade-ball-')) return 'ballPoints';
  if (card.id.startsWith('upgrade-skill-')) return 'skill';
  const section = card.closest('#run-upgrades, #token-upgrades, #credit-upgrades, #skill-upgrades, #data-upgrades, #spark-upgrades, #cube-panel, #alpha-upgrades, #darkmatter-upgrades, #ascendance-upgrades, #epsilon-upgrades, #icosahedron-panel');
  return ({
    'run-upgrades': 'balance', 'token-upgrades': 'tokens', 'credit-upgrades': 'credits', 'skill-upgrades': 'skill',
    'data-upgrades': 'data', 'spark-upgrades': 'spark', 'cube-panel': 'cubeClicks',
    'alpha-upgrades': 'alpha', 'darkmatter-upgrades': 'darkMatter',
    'ascendance-upgrades': 'ascendance', 'epsilon-upgrades': 'epsilon', 'icosahedron-panel': 'dieShards'
  })[section?.id];
}
function syncSectionOctahedrons() {
  const count = Math.max(0, state.pointUpgrade22Level * 15 - state.pointUpgrade23Level);
  while (state.sectionOctahedrons.length > count) state.sectionOctahedrons.pop();
  const targets = sectionUpgradeTargets();
  const targetIds = new Set(targets.map(card => card.id));
  state.sectionOctahedrons = state.sectionOctahedrons.map(id => (
    targetIds.has(id) || !targets.length ? id : targets[Math.floor(Math.random() * targets.length)].id
  ));
  while (state.sectionOctahedrons.length < count && targets.length) {
    state.sectionOctahedrons.push(targets[Math.floor(Math.random() * targets.length)].id);
  }
  if (!count) state.sectionOctahedronTimer = 0;
}
function updateSectionOctahedrons(elapsed) {
  syncSectionOctahedrons();
  if (!state.sectionOctahedrons.length) return;
  const targets = sectionUpgradeTargets();
  if (!targets.length) return;
  state.sectionOctahedronTimer += elapsed;
  while (state.sectionOctahedronTimer >= 5) {
    state.sectionOctahedronTimer -= 5;
    state.sectionOctahedrons = state.sectionOctahedrons.map(current => {
      if (targets.length < 2) return current;
      const options = targets.filter(card => card.id !== current);
      return options[Math.floor(Math.random() * options.length)].id;
    });
  }
}
function renderSectionOctahedrons() {
  const counts = new Map();
  for (const id of state.sectionOctahedrons) counts.set(id, (counts.get(id) || 0) + 1);
  for (const card of sectionUpgradeTargets()) {
    let marker = card.querySelector('[data-section-octahedrons]');
    const count = counts.get(card.id) || 0;
    if (!marker && count) {
      marker = document.createElement('span');
      marker.className = 'epsilon-threats';
      marker.dataset.sectionOctahedrons = '';
      card.querySelector('h3, h4')?.after(marker);
    }
    if (!marker) continue;
    if (marker.childElementCount !== count) {
      marker.replaceChildren(...Array.from({ length: count }, () => {
        const octahedron = document.createElement('span');
        octahedron.className = 'epsilon-octahedron';
        octahedron.setAttribute('aria-hidden', 'true');
        return octahedron;
      }));
    }
    marker.hidden = count === 0;
    marker.setAttribute('aria-label', count ? `${count} octahedron${count === 1 ? '' : 's'} targeting ${card.querySelector('h3, h4')?.textContent.trim() || card.id}` : '');
  }
}
function restoreSillyButtonLabels() {
  for (const [button, original] of sillyButtonLabels) {
    if (!button.isConnected) continue;
    button.innerHTML = original.html;
    if (original.ariaLabel === null) button.removeAttribute('aria-label');
    else button.setAttribute('aria-label', original.ariaLabel);
  }
  sillyButtonLabels.clear();
}
function applyAlphaButtonNames() {
  document.body.classList.toggle('alpha-wobble', state.alphaWobbleBought && state.alphaWobbleActive);
  document.body.classList.toggle('alpha-hats', state.alphaHatsBought && state.alphaHatsActive);
  document.body.classList.toggle('alpha-rounded-buttons', state.alphaRoundedButtonsBought && state.alphaRoundedButtonsActive);
  if (!state.alphaButtonNamesBought || !state.alphaButtonNamesActive) return;
  const names = ['Bonk', 'Boop', 'Why', 'Poke', 'Clicky', 'Absolutely not'];
  const cycle = Math.floor(Date.now() / 5000);
  Array.from(document.querySelectorAll('button:not(.tab):not([data-alpha-label-control])')).forEach((button, index) => {
    if (button.children.length) return;
    const text = button.textContent.trim();
    if (!text) return;
    sillyButtonLabels.set(button, { html: button.innerHTML, ariaLabel: button.getAttribute('aria-label') });
    if (!button.hasAttribute('aria-label')) button.setAttribute('aria-label', text);
    button.textContent = names[(cycle + index) % names.length];
  });
}
const BALL_OPTION_COLORS = { poison: '#a342d7', homing: '#dedede', twins: '#ed3c47', speedy: '#ffd92f' };
const BALL_UPGRADE_COSTS = [0, 20, 250, 300, 1000, 2000, 3000, 8000];
function ballOptionActive(option) { return state.ballCustomization.includes(option); }
function ballPointGain() {
  return D(state.ballPointGainBought ? 1 + state.ballPointGainLevel : 0)
    .times(ballOptionActive('twins') ? 0.75 : 1);
}
function ballVisibleUpgrades() {
  return Array.from(document.querySelectorAll('.upgrade')).filter(upgrade =>
    !upgrade.hidden && upgrade.getClientRects().length && upgrade.querySelector('button[id^="buy-"]'));
}
function aimAlphaBallAtUpgrade(ball, excludeId) {
  const ballSize = 24;
  const centerX = ball.x + ballSize / 2;
  const centerY = ball.y + ballSize / 2;
  const target = ballVisibleUpgrades()
    .filter(upgrade => upgrade.id !== excludeId)
    .map(upgrade => {
      const rect = upgrade.getBoundingClientRect();
      const x = (rect.left + rect.right) / 2;
      const y = (rect.top + rect.bottom) / 2;
      return { x, y, distance: (x - centerX) ** 2 + (y - centerY) ** 2 };
    })
    .sort((a, b) => a.distance - b.distance)[0];
  if (!target) return;
  const angle = Math.atan2(target.y - centerY, target.x - centerX);
  const speed = Math.hypot(ball.vx, ball.vy) || 270;
  ball.vx = Math.cos(angle) * speed;
  ball.vy = Math.sin(angle) * speed;
}
function registerAlphaBallBounce(ball, upgradeId = null) {
  state.ballPoints = plus(state.ballPoints, ballPointGain());
  if (ballOptionActive('poison')) state.ballPoisonTimers.push(5);
  if (ballOptionActive('homing')) aimAlphaBallAtUpgrade(ball, upgradeId);
}
function tickAlphaBallPoison(elapsed) {
  if (elapsed <= 0 || !state.ballPoisonTimers.length) return;
  let activeSeconds = 0;
  state.ballPoisonTimers = state.ballPoisonTimers.flatMap(timer => {
    activeSeconds += Math.min(timer, elapsed);
    const remaining = timer - elapsed;
    return remaining > 0 ? [remaining] : [];
  });
  if (activeSeconds > 0) {
    state.ballPoints = plus(state.ballPoints, D(10).times(activeSeconds).times(ballOptionActive('twins') ? 0.75 : 1));
  }
}
function updateAlphaBallMotion(ball, size, elapsed, speedMultiplier) {
  const maxX = Math.max(0, window.innerWidth - size);
  const maxY = Math.max(0, window.innerHeight - size);
  const steps = Math.max(1, Math.ceil(Math.min(elapsed, 1) * 60));
  const step = Math.min(elapsed, 1) / steps;
  for (let i = 0; i < steps; i += 1) {
    let nextX = ball.x + ball.vx * speedMultiplier * step;
    let nextY = ball.y + ball.vy * speedMultiplier * step;
    if (nextX < 0 || nextX > maxX) {
      ball.vx *= -1;
      nextX = Math.max(0, Math.min(maxX, nextX));
      registerAlphaBallBounce(ball);
    }
    if (nextY < 0 || nextY > maxY) {
      ball.vy *= -1;
      nextY = Math.max(0, Math.min(maxY, nextY));
      registerAlphaBallBounce(ball);
    }
    for (const upgrade of ballVisibleUpgrades()) {
      const rect = upgrade.getBoundingClientRect();
      const overlapX = Math.min(nextX + size, rect.right) - Math.max(nextX, rect.left);
      const overlapY = Math.min(nextY + size, rect.bottom) - Math.max(nextY, rect.top);
      if (overlapX <= 0 || overlapY <= 0) continue;
      const wasOverlapping = ball.x < rect.right && ball.x + size > rect.left
        && ball.y < rect.bottom && ball.y + size > rect.top;
      const crossedLeft = ball.x + size <= rect.left && nextX + size > rect.left && ball.vx > 0;
      const crossedRight = ball.x >= rect.right && nextX < rect.right && ball.vx < 0;
      const crossedTop = ball.y + size <= rect.top && nextY + size > rect.top && ball.vy > 0;
      const crossedBottom = ball.y >= rect.bottom && nextY < rect.bottom && ball.vy < 0;
      const enteredFromEdge = !wasOverlapping && (crossedLeft || crossedRight || crossedTop || crossedBottom);
      let side;
      if (enteredFromEdge) {
        side = crossedLeft ? 'left' : crossedRight ? 'right' : crossedTop ? 'top' : 'bottom';
      } else {
        const pushLeft = nextX + size - rect.left;
        const pushRight = rect.right - nextX;
        const pushTop = nextY + size - rect.top;
        const pushBottom = rect.bottom - nextY;
        side = [
          ['left', pushLeft], ['right', pushRight],
          ['top', pushTop], ['bottom', pushBottom]
        ].sort((a, b) => a[1] - b[1])[0][0];
      }
      if (side === 'left') {
        nextX = rect.left - size;
        if (ball.vx > 0) ball.vx *= -1;
      } else if (side === 'right') {
        nextX = rect.right;
        if (ball.vx < 0) ball.vx *= -1;
      } else if (side === 'top') {
        nextY = rect.top - size;
        if (ball.vy > 0) ball.vy *= -1;
      } else {
        nextY = rect.bottom;
        if (ball.vy < 0) ball.vy *= -1;
      }
      if (enteredFromEdge) registerAlphaBallBounce(ball, upgrade.id);
      break;
    }
    ball.x = Math.max(0, Math.min(maxX, nextX));
    ball.y = Math.max(0, Math.min(maxY, nextY));
  }
}
function bounceAlphaBallsTogether(size) {
  if (!alphaTwinBall.initialized) return;
  let dx = alphaTwinBall.x - alphaBall.x;
  let dy = alphaTwinBall.y - alphaBall.y;
  const distance = Math.hypot(dx, dy);
  if (distance >= size) return;
  if (!distance) { dx = 1; dy = 0; }
  const normalX = dx / (distance || 1);
  const normalY = dy / (distance || 1);
  const relativeSpeed = (alphaTwinBall.vx - alphaBall.vx) * normalX
    + (alphaTwinBall.vy - alphaBall.vy) * normalY;
  if (relativeSpeed < 0) {
    alphaBall.vx += relativeSpeed * normalX;
    alphaBall.vy += relativeSpeed * normalY;
    alphaTwinBall.vx -= relativeSpeed * normalX;
    alphaTwinBall.vy -= relativeSpeed * normalY;
    registerAlphaBallBounce(alphaBall);
    registerAlphaBallBounce(alphaTwinBall);
  }
  const separation = (size - distance) / 2;
  alphaBall.x -= normalX * separation;
  alphaBall.y -= normalY * separation;
  alphaTwinBall.x += normalX * separation;
  alphaTwinBall.y += normalY * separation;
}
function setAlphaBallAppearance(element, option, twinColor = '') {
  element.classList.toggle('homing-ball', ballOptionActive('homing'));
  element.classList.toggle('speedy-ball', ballOptionActive('speedy'));
  element.classList.toggle('afterimage-ball', false);
  const color = twinColor || (option ? BALL_OPTION_COLORS[option] : '#e94444');
  element.style.background = option === 'homing' && !twinColor
    ? 'radial-gradient(circle at 35% 30%, #fff 0 8%, #dedede 28%, #b8b8b8 75%)'
    : `radial-gradient(circle at 35% 30%, #fff 0 8%, ${color} 28%, ${color} 75%)`;
  if (state.ballCustomization.length > 1 && !twinColor) {
    const [first, second] = state.ballCustomization.map(name => BALL_OPTION_COLORS[name]);
    element.style.background = `linear-gradient(135deg, ${first}, ${second})`;
  }
}
function addAlphaBallAfterimage(x, y, size, option, twinColor) {
  const trail = document.createElement('span');
  trail.className = 'alpha-ball-afterimage';
  trail.style.left = `${x}px`;
  trail.style.top = `${y}px`;
  trail.style.width = `${size}px`;
  trail.style.height = `${size}px`;
  const color = twinColor || (option ? BALL_OPTION_COLORS[option] : '#ffd92f');
  trail.style.background = color;
  document.body.append(trail);
  alphaBallTrails.push({ element: trail, createdAt: performance.now() });
}
function updateAlphaBouncyBall(elapsed = 0) {
  const ball = document.querySelector('#alpha-bouncy-ball');
  const twins = state.ballTwinsBought && ballOptionActive('twins');
  const twinElement = alphaTwinElement || (alphaTwinElement = document.createElement('span'));
  tickAlphaBallPoison(elapsed);
  if (!state.alphaBouncyBallBought || activeTab !== 'alpha') {
    ball.hidden = true;
    twinElement.hidden = true;
    for (const trail of alphaBallTrails) trail.element.remove();
    alphaBallTrails.length = 0;
    return;
  }
  ball.hidden = false;
  const size = 24;
  const twinSize = twins ? size * 0.75 : size;
  const ballSize = twins ? twinSize : size;
  if (!alphaBall.initialized) {
    alphaBall.x = Math.max(0, window.innerWidth - ballSize) / 2;
    alphaBall.y = Math.max(0, window.innerHeight - ballSize) / 2;
    alphaBall.initialized = true;
  }
  if (twins && !alphaTwinBall.initialized) {
    alphaTwinBall.x = Math.min(window.innerWidth - twinSize, alphaBall.x + ballSize);
    alphaTwinBall.y = alphaBall.y;
    alphaTwinBall.vx = -Math.abs(alphaBall.vx);
    alphaTwinBall.vy = alphaBall.vy;
    alphaTwinBall.initialized = true;
  }
  const speedMultiplier = ballOptionActive('speedy') ? 1.5 : 1;
  if (elapsed > 0) {
    updateAlphaBallMotion(alphaBall, ballSize, elapsed, speedMultiplier);
    if (twins) updateAlphaBallMotion(alphaTwinBall, twinSize, elapsed, speedMultiplier);
    if (twins) bounceAlphaBallsTogether(twinSize);
    if (ballOptionActive('speedy')) {
      alphaBallTrailElapsed += elapsed;
      while (alphaBallTrailElapsed >= 0.1) {
        alphaBallTrailElapsed -= 0.1;
        addAlphaBallAfterimage(alphaBall.x, alphaBall.y, ballSize, state.ballCustomization[0]);
        if (twins) addAlphaBallAfterimage(alphaTwinBall.x, alphaTwinBall.y, twinSize, 'twins', '#00d7e8');
      }
    }
  }
  const now = performance.now();
  for (let index = alphaBallTrails.length - 1; index >= 0; index -= 1) {
    if (now - alphaBallTrails[index].createdAt < 500) continue;
    alphaBallTrails[index].element.remove();
    alphaBallTrails.splice(index, 1);
  }
  setAlphaBallAppearance(ball, state.ballCustomization[0]);
  ball.style.left = `${alphaBall.x}px`;
  ball.style.top = `${alphaBall.y}px`;
  ball.style.width = `${ballSize}px`;
  ball.style.height = `${ballSize}px`;
  twinElement.hidden = !twins;
  if (twins) {
    if (!twinElement.isConnected) document.body.append(twinElement);
    twinElement.id = 'alpha-bouncy-ball-twin';
    twinElement.setAttribute('aria-hidden', 'true');
    setAlphaBallAppearance(twinElement, state.ballCustomization[0], '#00d7e8');
    twinElement.style.width = `${twinSize}px`;
    twinElement.style.height = `${twinSize}px`;
    twinElement.style.left = `${alphaTwinBall.x}px`;
    twinElement.style.top = `${alphaTwinBall.y}px`;
  }
}
function tickEpsilon(elapsed) {
  updateEpsilonOctahedrons(elapsed);
  updateSectionOctahedrons(elapsed);
  const earned = epsilonGainRate().times(elapsed);
  if (gt(earned, 0)) state.epsilon = plus(state.epsilon, earned);
}
function buyEpsilonUpgrade(index) {
  if (!state.epsilonUnlocked || !epsilonUpgradeReady(index) || epsilonUpgradeLevel(index) >= EPSILON_UPGRADE_MAX[index]) return;
  const cost = epsilonUpgradeCost(index);
  if (lt(state.epsilon, cost)) return;
  const hit = state.epsilonOctahedrons.includes(index);
  state.epsilon = minus(state.epsilon, cost);
  if (index === 1) state.epsilonUpgrade1Bought = true;
  else if (index === 9) { state.epsilonUpgrade9Bought = true; state.epsilonEscapeUnlocked = true; }
  else state[`epsilonUpgrade${index}Level`] += 1;
  if (index === 7 && state.epsilonUpgrade7Level <= 3) state.epsilonOctahedrons.pop();
  syncEpsilonOctahedrons();
  if (hit) state.epsilon = D(0);
  toast(hit ? `Upgrade ${index}ε bought · Octahedron reset ε to 0` : `Upgrade ${index}ε bought`);
  render(); save();
}
function currencyGainMultiplier() { return state.gainZeroActive ? 0 : D(100).pow(state.ascCurrencyBoost ? 1 : 0).times(D(2).pow(state.ascAllCurrencyLevel)); }
function applyCurrencyGain(amount) {
  if (state.gainZeroActive) return D(0);
  const powered = D(amount).pow(D(1.3).pow(state.ascMainlinePowerLevel));
  if (state.activeChallenge !== 'additionpower') return powered.times(D(100).pow(state.ascCurrencyBoost ? 1 : 0)).times(D(2).pow(state.ascAllCurrencyLevel));
  return applyGainUpgrades(powered, [
    [D(100).pow(state.ascCurrencyBoost ? 1 : 0), D(state.ascCurrencyBoost ? 100 : 0)],
    [D(2).pow(state.ascAllCurrencyLevel), D(2).times(state.ascAllCurrencyLevel)]
  ]);
}
function mainlineGainDivisor(currency) {
  const balance = state[currency];
  return balance.gt(MAINLINE_SOFT_CAP) ? D(2).pow(balance.log10().minus(1000)) : D(1);
}
function softenGain(amount, currency) {
  return D(amount).div(mainlineGainDivisor(currency));
}
function fishAlphaMultiplier() {
  return state.fishAlphaLevel ? state.fishPoints.div(50).plus(1) : D(1);
}
function applyAlphaGain(amount) {
  const gain = state.gainZeroActive ? D(0) : D(amount).times(fishAlphaMultiplier());
  const mazeMultiplier = D(state.alphaMazeUpgrades?.[9] ? 2 : 1)
    .times(D(state.alphaMazeUpgrades?.[2] ? 1.1 : 1))
    .times(D(state.alphaMazeUpgrades?.[4] ? 1.25 : 1));
  const boosted = gain.times(mazeMultiplier);
  return state.alphaPowerOneBought ? boosted.pow(1) : boosted;
}
function pointCost(amount) { return D(amount).div(D(2).pow(state.ascPointDiscountLevel || 0)); }
function priceLevel(key, level) { return Math.max(0, level - (state.priceOrigins?.[key] || 0)); }
function resetUpgradePrices() {
  state.priceOrigins = {
    multiplierLevel: state.multiplierLevel, incomeLevel: state.incomeLevel, powerLevel: state.powerLevel, clickLevel: state.clickLevel,
    discountLevel: state.discountLevel, tokenBoostLevel: state.tokenBoostLevel, tokenCreditLevel: state.tokenCreditLevel,
    tokenDiscountLevel: state.tokenDiscountLevel, exponentCapLevel: state.exponentCapLevel, logLevel: state.logLevel,
    exponentLevel: state.exponentLevel, capLevel: state.capLevel, creditExponentLevel: state.creditExponentLevel,
    cubeLevel: state.cubeLevel, alphaBoostLevel: state.alphaBoostLevel, alphaCapLevel: state.alphaCapLevel,
    tokenCostMultiplier: state.heavyMint ? 7.5 : 1
  };
}
function resetPriceOrigins(keys) {
  for (const key of keys) state.priceOrigins[key] = 0;
}
function restoreCurrencyGain() {
  state.gainZeroActive = false;
  state.balance = D(1);
  resetUpgradePrices();
  toast('P$ restored to 1 · Upgrade prices reset');
  render(); save();
}
function sparkRateMultiplier() { return D(1.1).pow(state.sparkUpgrade1Level).times(D(2).pow(state.sparkUpgrade2Level)).times(D(10).pow(state.sparkUpgrade3Level)); }
function kirbyAvailable() {
  return !state.copyrightMode && state.kirbyUnlocked && !state.activeChallenge && !state.gainZeroActive;
}
function kirbyAbilities() {
  return { beam: state.kirbyBeam, mirror: state.kirbyMirror, spark: state.sparkPrestiges > 0,
    stone: state.cubeUnlocked, fisher: state.fishingUnlocked };
}
function kirbyFriendship() {
  return Math.min(5, Object.values(kirbyAbilities()).filter(Boolean).length);
}
function kirbyBonus(ability) {
  if (!kirbyAvailable() || state.kirbyAbility !== ability || !kirbyAbilities()[ability] || Date.now() < state.kirbyNapUntil && Date.now() >= state.kirbyBurstUntil) return 1;
  const strength = 1 + kirbyFriendship() * .05;
  const burst = Date.now() < state.kirbyBurstUntil ? 2 : 1;
  const base = {beam: .2, mirror: .1, spark: .25, stone: state.kirbyStoneTarget === state.cubeTarget ? Math.min(300, state.kirbyStoneSeconds) / 1500 : 0, fisher: 0}[ability];
  return 1 + base * strength * burst;
}
function feedKirby(currency) {
  const now = Date.now();
  if (!kirbyAvailable() || now < state.kirbyFeedAt || now < state.kirbyNapUntil || state.kirbyFullness >= 100) return;
  if (!['balance', 'tokens'].includes(currency)) return;
  const cost = state[currency].times(.01).max(currency === 'tokens' ? 1 : 10);
  if (state[currency].lt(cost)) return;
  state[currency] = state[currency].minus(cost);
  state[currency === 'tokens' ? 'kirbyMirror' : 'kirbyBeam'] = true;
  state.kirbyFullness = Math.min(100, state.kirbyFullness + 25);
  state.kirbyFeedAt = now + 30000;
  render(); save();
}
function renderKirby() {
  if (state.tokenResetCount > 0 || state.totalCreditPrestiges > 0 || state.totalAscendances > 0) state.kirbyUnlocked = true;
  const panel = document.getElementById('kirby-panel');
  panel.hidden = state.copyrightMode || !state.kirbyUnlocked;
  document.getElementById('copyright-mode').checked = state.copyrightMode;
  if (panel.hidden) return;
  const now = Date.now(), available = kirbyAvailable(), napping = now < state.kirbyNapUntil;
  const bursting = now < state.kirbyBurstUntil;
  panel.dataset.ability = state.kirbyAbility;
  document.getElementById('kirby-face').textContent = bursting ? '( > ◡ < ) ★' : napping ? '( − . − ) zZ' : '( • ◡ • )';
  document.getElementById('kirby-status').textContent = !available ? 'Resting during trials or zero gain.' : bursting ? 'Hypernova! Poyo!' : napping ? `Nap: ${Math.ceil((state.kirbyNapUntil-now)/1000)}s` : `Poyo! ${state.kirbyAbility === 'stone' ? 'Too square. ' : ''}Ready for a snack.`;
  document.getElementById('kirby-progress').textContent = `Fullness ${state.kirbyFullness}% · Friendship ${kirbyFriendship()}/5 · Feed cooldown ${Math.max(0, Math.ceil((state.kirbyFeedAt-now)/1000))}s`;
  for (const currency of ['balance', 'tokens']) {
    const b = document.querySelector(`[data-kirby-feed="${currency}"]`);
    const cost = state[currency].times(.01).max(currency === 'tokens' ? 1 : 10);
    b.textContent = `Feed ${fmt(cost)} ${currency === 'tokens' ? 'tokens' : 'P$'}`;
    b.disabled = !available || napping || now < state.kirbyFeedAt || state.kirbyFullness >= 100 || state[currency].lt(cost);
  }
  document.querySelectorAll('[data-kirby-ability]').forEach(b => {
    const ability = b.dataset.kirbyAbility;
    b.disabled = !available || napping || now < state.kirbySwitchAt || !kirbyAbilities()[ability];
    b.setAttribute('aria-pressed', String(state.kirbyAbility === ability));
  });
  document.getElementById('kirby-hypernova').disabled = !available || napping || state.kirbyFullness < 100 || !kirbyAbilities()[state.kirbyAbility];
}
function rate() {
  if (state.activeChallenge !== 'additionpower') {
    let value = D(incomeBase()).times(D(1.1).pow(state.multiplierLevel)).times(D(1.3).pow(state.powerLevel)).times(D(2).pow(state.tokenMultiplierLevel)).times(D(1.5).pow(state.tokenBoostLevel)).times(1 + state.totalPrestiges * 0.5).times(pointMultiplier()).times(state.researchBranch === 'production' ? D(2).pow(state.researchLevel) : 1).times(Date.now() < state.sparkBurstUntil ? state.sparkBurstPower : 1);
    if (state.logLevel) value = value.times(state.balance.max(10).log10().max(1).pow(state.logLevel));
    if (state.exponentLevel && value.gt(0)) value = value.pow(D(1.1).pow(state.exponentLevel));
    const exponent = challengeExponent();
    const challenged = exponent < 1 && value.gt(0) ? value.pow(exponent) : value;
    return softenGain(applyCurrencyGain(challenged.times(sparkRateMultiplier())), 'balance').times(Date.now() < state.fortuneBoostUntil && !state.activeChallenge ? 2 : 1).times(kirbyBonus('beam')).times(kirbyBonus('stone')).times(expeditionMultiplier(0));
  }
  if (state.gainZeroActive) return D(0);
  let value = applyGainUpgrades(incomeBase(), [
    [D(1.1).pow(state.multiplierLevel), D(1.1).times(state.multiplierLevel)],
    [D(1.3).pow(state.powerLevel), D(1.3).times(state.powerLevel)],
    [D(2).pow(state.tokenMultiplierLevel), D(2).times(state.tokenMultiplierLevel)],
    [D(1.5).pow(state.tokenBoostLevel), D(1.5).times(state.tokenBoostLevel)],
    [D(1 + state.totalPrestiges * 0.5), D(state.totalPrestiges * 0.5)],
    ...pointGainUpgrades(),
    [D(state.researchBranch === 'production' ? 2 : 1).pow(state.researchLevel), D(state.researchBranch === 'production' ? 2 * state.researchLevel : 0)]
  ]);
  if (Date.now() < state.sparkBurstUntil) value = value.times(state.sparkBurstPower);
  if (state.logLevel) {
    const logMultiplier = state.balance.max(10).log10().max(1);
    value = applyGainUpgrades(value, [[logMultiplier.pow(state.logLevel), logMultiplier.times(state.logLevel)]]);
  }
  if (state.exponentLevel && value.gt(0)) value = value.pow(D(1.1).pow(state.exponentLevel));
  const exponent = challengeExponent();
  const challenged = exponent < 1 && value.gt(0) ? value.pow(exponent) : value;
  const sparkGain = applyGainUpgrades(challenged, [
    [D(1.1).pow(state.sparkUpgrade1Level), D(1.1).times(state.sparkUpgrade1Level)],
    [D(2).pow(state.sparkUpgrade2Level), D(2).times(state.sparkUpgrade2Level)],
    [D(10).pow(state.sparkUpgrade3Level), D(10).times(state.sparkUpgrade3Level)]
  ]);
  const softened = softenGain(applyCurrencyGain(sparkGain), 'balance')
    .times(Date.now() < state.fortuneBoostUntil && !state.activeChallenge ? 2 : 1)
    .times(kirbyBonus('beam'))
    .times(kirbyBonus('stone'));
  return applyGainUpgrades(softened, [[expeditionMultiplier(0), D(1.1).times(state.expeditionUpgrades[0])]]);
}
function applyGainUpgrades(amount, upgrades) {
  return upgrades.reduce((gain, [multiplier, additive]) => gain.plus(additive), D(amount));
}
function pointGainUpgrades() {
  const cubePoints = state.cubeUnlocked && state.cubeTarget === 'points' ? D(state.cubeLevel).max(1) : D(1);
  const totalLevels = totalUpgradeLevels();
  return [
    [D(state.creditEngine ? 25 : 1), D(state.creditEngine ? 25 : 0)],
    [D(state.heavyMint ? 5 : 1), D(state.heavyMint ? 5 : 0)],
    [cubePoints, cubePoints.gt(1) ? cubePoints : D(0)],
    [D(state.ascTotalLevelBoost ? Math.max(1, totalLevels) : 1), D(state.ascTotalLevelBoost ? totalLevels : 0)],
    [D(state.pointUpgrade16Bought ? 10 : 1), D(state.pointUpgrade16Bought ? 10 : 0)],
    [D(state.pointUpgrade17Bought ? 100 : 1), D(state.pointUpgrade17Bought ? 100 : 0)],
    [D(state.pointUpgrade18Bought ? 1000 : 1), D(state.pointUpgrade18Bought ? 1000 : 0)],
    [D(state.pointUpgrade19Bought ? 1e6 : 1), D(state.pointUpgrade19Bought ? 1e6 : 0)],
    [D(state.pointUpgrade20Bought ? 1e12 : 1), D(state.pointUpgrade20Bought ? 1e12 : 0)],
    [D(state.pointUpgrade21Bought ? 2 : 1), D(state.pointUpgrade21Bought ? 2 : 0)]
  ];
}
const challengeNames = { expedition: 'Pyramid Expedition', deduction1: 'Deduction I', deduction2: 'Deduction II', deduction3: 'Deduction III', time1: 'Time Limit I', time2: 'Time Limit II', time3: 'Time Limit III', additionpower: 'Addition Power', time4: 'Time Limit IV' };
for (const deduction of ['deduction1', 'deduction2', 'deduction3']) {
  for (const time of ['time1', 'time2', 'time3']) challengeNames[`${deduction}+${time}`] = `${challengeNames[deduction]} + ${challengeNames[time]}`;
}
function saleGain() {
  if (state.activeChallenge === 'additionpower') {
    const gained = applyGainUpgrades(D(1 + state.clickLevel * 2), pointGainUpgrades()).pow(challengeExponent());
    return softenGain(applyCurrencyGain(gained), 'balance');
  }
  return softenGain(applyCurrencyGain(D(1 + state.clickLevel * 2).times(pointMultiplier()).pow(challengeExponent())), 'balance');
}
function challengeExponent() { if (state.expedition?.room) return Math.min(1, expeditionRoom().exponent + state.expedition.relics[0] * .03); return ({ deduction1: .9, deduction2: .8, deduction3: .7 })[state.activeChallenge.split('+')[0]] || 1; }
function challengeDuration(id) {
  if (id === 'time4') return 5 / 60;
  const base = ({ time1: 7, time2: 6, time3: 5 })[id.split('+').at(-1)] || 0;
  return base ? base + state.cyan14Level : 0;
}
function resetCreditRun() {
  clearFortuneChain(true);
  // Permanent upgrades, including Automations and the Pyramid, stay bought across this reset.
  state.tokens = D(0); state.totalPrestiges = 0; state.balance = D(0); state.runEarned = D(0);
  state.printer = false; state.press = false; state.multiplierLevel = 0; state.incomeLevel = 0;
  state.powerLevel = 0; state.clickLevel = 0; state.logLevel = 0; state.exponentLevel = 0;
  state.exponentCapLevel = 0; state.capLevel = 0; state.tokenMultiplierLevel = 0;
  state.discountLevel = 0; state.tokenBoostLevel = 0; state.expansionUnlocked = false;
  state.tokenCreditLevel = 0; state.tokenDiscountLevel = 0;
  state.maxBuyUnlocked = false; state.maxBuyActive = false;
  state.pointUpgrade16Bought = false; state.pointUpgrade17Bought = false; state.pointUpgrade18Bought = false; state.pointUpgrade19Bought = false; state.pointUpgrade20Bought = false; state.pointUpgrade21Bought = false;
  state.pointUpgrade22Level = 0; state.pointUpgrade23Level = 0; state.sectionOctahedrons = []; state.sectionOctahedronTimer = 0;
  applyAscendanceMilestones();
  resetPriceOrigins(['multiplierLevel', 'incomeLevel', 'powerLevel', 'clickLevel', 'discountLevel', 'tokenBoostLevel', 'tokenCreditLevel', 'tokenDiscountLevel', 'exponentCapLevel', 'logLevel', 'exponentLevel', 'capLevel']);
}
function resetAscendanceRun() {
  if (state.expedition) endExpedition(false);
  state.kirbyFullness = 0; state.kirbyBurstUntil = 0; state.kirbyNapUntil = 0; state.kirbyStoneSeconds = 0;
  updateFortuneProgress();
  clearFortuneChain(true);
  state.balance = D(0); state.runEarned = D(0); state.lifetime = D(0);
  state.printer = false; state.press = false; state.multiplierLevel = 0; state.incomeLevel = 0;
  state.powerLevel = 0; state.clickLevel = 0; state.logLevel = 0; state.exponentLevel = 0;
  state.exponentCapLevel = 0; state.capLevel = 0; state.tokens = D(0); state.totalPrestiges = 0;
  state.maxBuyUnlocked = false; state.maxBuyActive = false;
  state.tokenResetCount = 0; state.tokenMultiplierLevel = 0; state.discountLevel = 0;
  state.tokenBoostLevel = 0; state.expansionUnlocked = false; state.tokenCreditLevel = 0;
  state.tokenDiscountLevel = 0; state.credits = D(0); state.totalCreditPrestiges = 0;
  state.data = D(0); state.totalDataPrestiges = 0; state.dataLore = Array(5).fill(false);
  state.gainZeroBought = false; state.gainZeroActive = false; state.priceOrigins = {};
  state.creditEngine = false; state.creditExponentLevel = 0; state.heavyMint = false;
  state.cubeLevel = 0; state.cubeClicks = D(0); state.cubeTarget = 'points';
  state.freeRunUpgrades = false; state.passiveTokens = false;
  state.pointUpgrade16Bought = false; state.pointUpgrade17Bought = false; state.pointUpgrade18Bought = false; state.pointUpgrade19Bought = false; state.pointUpgrade20Bought = false; state.pointUpgrade21Bought = false;
  state.pointUpgrade22Level = 0; state.pointUpgrade23Level = 0; state.sectionOctahedrons = []; state.sectionOctahedronTimer = 0;
  state.activeChallenge = ''; state.challengeEndsAt = 0; state.creditChallengeBoost = false;
  state.automationsUnlocked = false; state.automationBought = Array(12).fill(false);
  state.automationActive = Array(12).fill(false);
  state.researchBranch = 'none'; state.researchLevel = 0;
  applyAscendanceMilestones();
}
function nextGoal() { return 500 * (state.totalPrestiges + 1); }
const DATA_PRESTIGE_COST = D('1e200');
const SPARK_PRESTIGE_COST = D('1e300');
const dataUpgradeInfo = [
  { cost: 5, currency: 'points', amount: D('1e210'), lore: 'Points are the foundry’s raw measure of work. P$ is that same output counted as spendable production.' },
  { cost: 10, currency: 'tokens', amount: D('1e230'), lore: 'Tokens record completed production cycles. Each reset turns a run’s scale into a permanent foothold for the next one.' },
  { cost: 20, currency: 'credits', amount: D('1e250'), lore: 'Credits sit beyond tokens: they preserve progress through a deeper reset and fund upgrades that outlast ordinary runs.' },
  { cost: 30, currency: 'data', lore: 'Data is the record left behind when P$ is cleared. It remembers what the foundry has learned without carrying the old balance forward.' },
  { cost: 40, currency: 'data', lore: 'The Pyramid was built as a test of repeatability. Its trials strip away accumulated credit, and each completed challenge leaves a permanent mark in the record.' }
];
function challengeGainMultiplier() { return (state.creditChallengeBoost ? state.completedChallenges.length + 1 : 1) * (1 + state.completedCombos.length * .1); }
function applyTokenGainUpgrades(amount) {
  const gain = D(amount);
  if (gain.lte(0)) return gain;
  return gain.times(D(10).pow(state.tokenRoyaltyLevel)).pow(D(1.1).pow(state.tokenSingularityLevel));
}
function tokenIncomeRate() {
  if (!state.passiveTokens || state.tokenResetCount <= 0) return D(0);
  return softenGain(applyTokenGainUpgrades(applyCurrencyGain(state.balance.div(state.tokenResetCount * 1000).times(challengeGainMultiplier()))), 'tokens');
}
function tokenReward() {
  let reward = state.balance.div(nextGoal()).floor();
  if (state.activeChallenge === 'additionpower') {
    reward = applyGainUpgrades(reward, [[D(1.25).pow(state.tokenBoostLevel), D(1.25).times(state.tokenBoostLevel)]]);
  } else reward = reward.times(D(1.25).pow(state.tokenBoostLevel));
  if (state.creditExponentLevel) reward = reward.pow(D(1.01).pow(state.creditExponentLevel));
  const researchMultiplier = state.researchBranch === 'resets' ? D(2).pow(state.researchLevel) : D(1);
  const tokenMultiplierUpgrades = [
    [D(state.creditEngine ? 25 : 1), D(state.creditEngine ? 25 : 0)],
    [D(state.heavyMint ? 5 : 1), D(state.heavyMint ? 5 : 0)],
    [cubeMultiplier('tokens'), cubeMultiplier('tokens').gt(1) ? cubeMultiplier('tokens') : D(0)]
  ];
  const rewardMultiplier = state.activeChallenge === 'additionpower'
    ? applyGainUpgrades(reward, [
      [researchMultiplier, researchMultiplier.gt(1) ? researchMultiplier : D(0)],
      ...tokenMultiplierUpgrades
    ]).times(challengeGainMultiplier())
    : reward.times(researchMultiplier).times(tokenMultiplier()).times(challengeGainMultiplier());
  return softenGain(applyTokenGainUpgrades(applyCurrencyGain(rewardMultiplier)), 'tokens').times(kirbyBonus('mirror')).times(expeditionMultiplier(1));
}
function cubeMultiplier(target) {
  const unlocked = state.cubeUnlocked && (target === 'distance' ? state.skillUpgradeLevels[37] > 0 : target === 'skill' ? state.skillUpgradeLevels[39] > 0 : target === 'genTime' ? state.skillUpgradeLevels[40] > 0 : target === 'ascendance' ? state.ascCubeAscendance : target === 'alpha' ? state.ascCubeAlpha : true);
  return unlocked && state.cubeTarget === target ? D(state.cubeLevel).max(1) : D(1);
}
function cubeClickPower() { return 2 ** state.ascCubePowerLevel; }
function cubeClickGain() { return D(cubeClickPower()).times(applyCurrencyGain(1)); }
function ascendanceGain(amount) {
  const exponent = D(1.2).pow(state.pointUpgrade22Level);
  if (state.gainZeroActive) return D(0);
  let gain = D(amount).pow(exponent).times(cubeMultiplier('ascendance')).times(D(10).pow(state.ascendantForgeLevel));
  if (gain.gt(0)) gain = gain.pow(D(1.05).pow(state.ascendanceCoreLevel));
  return softenGain(gain, 'ascendance');
}
function addCubeClicks(amount) {
  state.cubeClicks = plus(state.cubeClicks, amount);
  while (gte(state.cubeClicks, cubeNextCost())) {
    state.cubeClicks = minus(state.cubeClicks, cubeNextCost());
    state.cubeLevel += 1;
  }
}
function totalUpgradeLevels() {
  const levels = [state.multiplierLevel,state.incomeLevel,state.powerLevel,state.clickLevel,state.logLevel,state.exponentLevel,state.exponentCapLevel,state.capLevel,state.tokenMultiplierLevel,state.discountLevel,state.tokenBoostLevel,state.tokenCreditLevel,state.tokenDiscountLevel,state.creditExponentLevel,state.tokenRoyaltyLevel,state.tokenSingularityLevel,state.creditVaultLevel,state.creditCoreLevel,state.ascendantForgeLevel,state.ascendanceCoreLevel,state.sparkUpgrade1Level,state.sparkUpgrade2Level,state.sparkUpgrade3Level,state.alphaGainPurchases,state.alphaBoostLevel,state.alphaCapLevel,state.ascCubePowerLevel,state.ascPointDiscountLevel,state.cyan14Level,state.darkMatter2Level,state.darkMatter5Level];
  const bought = [state.printer,state.press,state.expansionUnlocked,state.maxBuyUnlocked,state.creditEngine,state.heavyMint,state.cubeUnlocked,state.freeRunUpgrades,state.passiveTokens,state.alphaUnlocked,state.casinoUnlocked,state.alphaNeutralBought,state.alphaGeneratorBought,state.darkMatterUnlocked,state.darkMatter1Bought,state.darkMatter3Bought,state.darkMatter4Bought,state.pyramidUnlocked,state.creditChallengeBoost,state.automationsUnlocked,state.ascCurrencyBoost,state.ascCreditExponent,state.ascCubeAutoclicker,state.ascCubeAscendance,state.ascCubeAlpha,state.ascTotalLevelBoost,state.pointUpgrade16Bought,state.pointUpgrade17Bought,state.pointUpgrade18Bought,state.pointUpgrade19Bought,state.pointUpgrade20Bought,state.pointUpgrade21Bought,state.cyan13Bought,state.cyan15Bought];
  return levels.reduce((sum, level) => sum + (Number(level) || 0), state.automationBought.filter(Boolean).length + state.dataLore.filter(Boolean).length + bought.filter(Boolean).length + state.ascAllCurrencyLevel + state.ascMainlinePowerLevel);
}
function pointMultiplier() { return D(state.creditEngine ? 25 : 1).times(state.heavyMint ? 5 : 1).times(cubeMultiplier('points')).times(state.ascTotalLevelBoost ? D(totalUpgradeLevels()).max(1) : 1).times(state.pointUpgrade16Bought ? 10 : 1).times(state.pointUpgrade17Bought ? 100 : 1).times(state.pointUpgrade18Bought ? 1000 : 1).times(state.pointUpgrade19Bought ? 1e6 : 1).times(state.pointUpgrade20Bought ? 1e12 : 1).times(state.pointUpgrade21Bought ? 2 : 1); }
function tokenMultiplier() { return D(state.creditEngine ? 25 : 1).times(state.heavyMint ? 5 : 1).times(cubeMultiplier('tokens')); }
function creditMultiplier() { return applyCurrencyGain(D(state.researchBranch === 'resets' ? 2 : 1).pow(state.researchLevel).times(cubeMultiplier('credits').times(state.tokenCreditLevel || 1).times(challengeGainMultiplier()))); }
function tokenCostMultiplier() { return D(state.heavyMint ? 7.5 : 1).div(state.priceOrigins?.tokenCostMultiplier || 1); }
function tokenAmplifierCost() { return D(3).times(tokenCostMultiplier()); }
function discountTokenCost() { return D(3).times(tokenCostMultiplier()); }
function multiplierCost(level = state.multiplierLevel) { return pointCost(D(100).times(D(1.5).pow(priceLevel('multiplierLevel', level))).times(D(0.7).pow(priceLevel('discountLevel', state.discountLevel))).max(1).ceil()); }
function incomeCost(level = state.incomeLevel) { return pointCost(D(50).times(D(1.5).pow(priceLevel('incomeLevel', level))).ceil()); }
function powerCost(level = state.powerLevel) { return pointCost(D(250).times(D(1.5).pow(priceLevel('powerLevel', level))).ceil()); }
function clickCost(level = state.clickLevel) { return pointCost(D(100).times(D(1.5).pow(priceLevel('clickLevel', level))).ceil()); }
function tokenBoostCost(level = state.tokenBoostLevel) { return D(5).times(D(1.5).pow(priceLevel('tokenBoostLevel', level))).times(tokenCostMultiplier()); }
function expansionCost() { return D(10).times(tokenCostMultiplier()); }
function maxBuyCost() { return D(25).times(tokenCostMultiplier()); }
function creditPowerCost(level = state.tokenCreditLevel) { return D('1e15').times(D(2.5).pow(priceLevel('tokenCreditLevel', level))).times(D(0.99).pow(priceLevel('tokenDiscountLevel', state.tokenDiscountLevel))).times(tokenCostMultiplier()); }
function tokenDiscountCost(level = state.tokenDiscountLevel) { return D('5e8').times(D(1.5).pow(priceLevel('tokenDiscountLevel', level))).times(tokenCostMultiplier()); }
function exponentCapCost(level = state.exponentCapLevel) { return pointCost(D('1e29').times(D(2).pow(priceLevel('exponentCapLevel', level)))); }
function logCost(level = state.logLevel) { return pointCost(D('1e9').times(D(1.5).pow(priceLevel('logLevel', level)))); }
function exponentCost(level = state.exponentLevel) { return pointCost(D('5e10').times(D(1.5).pow(priceLevel('exponentLevel', level)))); }
function capCost(level = state.capLevel) { return pointCost(D('5e8').times(D(1.5).pow(priceLevel('capLevel', level)))); }
function ascPointDiscountCost(level = state.ascPointDiscountLevel) { return D('1e300').times(D(1.5).pow(level)); }
function ascAllCurrencyCost(level = state.ascAllCurrencyLevel) { return D('1e12').times(D(10).pow(level)); }
function ascMainlinePowerCost(level = state.ascMainlinePowerLevel) { return D('1e600').times(D(1e6).pow(level)); }
function tokenRoyaltyCost(level = state.tokenRoyaltyLevel) { return D('1e40').times(D('1e10').pow(level)); }
function tokenSingularityCost(level = state.tokenSingularityLevel) { return D('1e100').times(D('1e25').pow(level)); }
function creditVaultCost(level = state.creditVaultLevel) { return D('1e1500').times(D('1e100').pow(level)); }
function creditCoreCost(level = state.creditCoreLevel) { return D('1e3000').times(D('1e300').pow(level)); }
function ascendantForgeCost(level = state.ascendantForgeLevel) { return D('1e1000').times(D('1e100').pow(level)); }
function ascendanceCoreCost(level = state.ascendanceCoreLevel) { return D('1e2500').times(D('1e500').pow(level)); }
function highPointUpgradeReady(index) {
  if (index === 16) return state.expansionUnlocked;
  if (index === 22) return state.pointUpgrade21Bought && state.expansionUnlocked && state.ascCurrencyBoost && state.epsilonUpgrade9Bought;
  if (index === 23) return state.pointUpgrade22Level > 0;
  return state[`pointUpgrade${index - 1}Bought`];
}
function highPointUpgradeCost(index) {
  const cost = index === 22
    ? state.pointUpgrade22Level === 0 ? '1e3000' : '1e5000'
    : index === 23 ? '1e7000' : ['1e180','1e200','1e220','1e240','1e260','1e280'][index - 16];
  return pointCost(D(cost));
}
function sparkPrestigeCost() { return pointCost(SPARK_PRESTIGE_COST); }
function sparkReward(balance) { const ratio = D(balance).div(sparkPrestigeCost()); return ratio.lt(1) ? D(0) : softenGain(ratio.log10().floor().plus(1), 'spark'); }
function sparkUpgradeCost(index, level = state[`sparkUpgrade${index}Level`]) { const base = [0, 1, 10, 100][index]; const growth = [0, 1.5, 2, 3][index]; return D(base).times(D(growth).pow(level)); }
function cyanUpgradeCost(index) { return pointCost(D(10).pow([150, 160, 170][index] * (2 ** state.cyanSquareCounts[index]))); }
function cyanUpgradeReady(index) { return index === 0 ? state.automationsUnlocked : index === 1 ? state.pyramidUnlocked : true; }
function applyCyanAutomation() { if (state.cyan13Bought && state.creditChallengeBoost && !state.automationsUnlocked) { state.automationsUnlocked = true; return true; } return false; }
function buyCyanUpgrade(index) {
  const max = index === 1 ? 2 : 1;
  const level = index === 1 ? state.cyan14Level : index === 0 ? Number(state.cyan13Bought) : Number(state.cyan15Bought);
  const cost = cyanUpgradeCost(index);
  if (!cyanUpgradeReady(index) || level >= max || lt(state.balance, cost)) return;
  state.balance = minus(state.balance, cost);
  if (index === 0) state.cyan13Bought = true;
  if (index === 1) { state.cyan14Level += 1; if (state.activeChallenge && state.activeChallenge !== 'time4' && challengeDuration(state.activeChallenge)) state.challengeEndsAt += 60000; }
  if (index === 2) state.cyan15Bought = true;
  for (let other = 0; other < 3; other += 1) if (other !== index) state.cyanSquareCounts[other] += 1;
  toast(`Cyan upgrade ${13 + index} bought`); render(); save();
}
function creditPrestigeReward() {
  let reward = state.tokens.div('1e33').floor().times(creditMultiplier());
  if (state.ascCreditExponent) reward = reward.pow(1.5);
  reward = reward.times(D(10).pow(state.creditVaultLevel)).pow(D(1.1).pow(state.creditCoreLevel));
  return softenGain(reward, 'credits').times(expeditionMultiplier(1));
}
function dataReward(cost) {
  return softenGain(applyCurrencyGain(state.balance.div(cost).floor()), 'data');
}
function powerMax() { return 100 + state.capLevel * 2; }
function exponentMax() { return 1 + state.exponentCapLevel; }
// Quote the same credits and Ascendance as a credit prestige followed by Ascend.
function tokenAscendanceReward() {
  if (state.activeChallenge || lt(state.tokens, '1e33')) return D(0);
  return ascendanceGain(plus(state.credits, creditPrestigeReward()).div('1e250').floor());
}
function creditExponentCost(level = state.creditExponentLevel) { return D(2).times(D(2).pow(priceLevel('creditExponentLevel', level))); }
function cubeNextCost() { return D(2).pow(priceLevel('cubeLevel', state.cubeLevel)); }
function cubeClicksToNext() { return cubeNextCost().minus(state.cubeClicks).max(0); }
// Keep irrational components symbolic; alpha is the numeric projection used by progression.
function alphaTermsValue(terms) {
  return D(terms.base).plus(D(terms.e).times(Math.E)).plus(D(terms.pi).times(Math.PI));
}
function ensureAlphaTerms() {
  if (!state.alphaTerms || !alphaTermsValue(state.alphaTerms).eq(state.alpha)) {
    state.alphaTerms = { base: state.alpha.toString(), e: '0', pi: '0' };
  }
  return state.alphaTerms;
}
function changeAlpha(amount, kind = 'base') {
  const terms = ensureAlphaTerms();
  terms[kind] = D(terms[kind]).plus(amount).toString();
  state.alpha = alphaTermsValue(terms);
}
function symbolicAmount(terms) {
  const pieces = [];
  for (const [key, suffix] of [['base', ''], ['e', 'e'], ['pi', 'π']]) {
    const n = D(terms[key]);
    if (n.eq(0)) continue;
    const sign = n.lt(0) ? '−' : '+';
    const coefficient = suffix && n.abs().eq(1) ? '' : n.abs().toString();
    pieces.push(`${pieces.length ? ` ${sign} ` : n.lt(0) ? '−' : ''}${coefficient}${suffix}`);
  }
  return pieces.join('') || '0';
}
function alphaDisplay() {
  const terms = ensureAlphaTerms();
  return D(terms.e).eq(0) && D(terms.pi).eq(0) ? fmt(state.alpha) : symbolicAmount(terms);
}
function casinoStakeKind() {
  const raw = document.querySelector('#casino-stake').value.trim().toLowerCase();
  return raw === 'e' ? 'e' : ['pi', 'π'].includes(raw) ? 'pi' : 'base';
}
function casinoStakeLabel(amount, kind) {
  return symbolicAmount({ base: kind === 'base' ? amount : 0, e: kind === 'e' ? amount : 0, pi: kind === 'pi' ? amount : 0 });
}
const CASINO_UNLOCK_COST = D(250);
const ROULETTE_RED = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
function casinoStake() {
  const raw = document.querySelector('#casino-stake').value.trim().toLowerCase();
  const constants = { e: Math.E, pi: Math.PI, 'π': Math.PI };
  if (Object.hasOwn(constants, raw)) return D(constants[raw]);
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)) return D(0);
  const stake = D(raw);
  return stake.isFinite() && stake.gte(1) ? stake : D(0);
}
function casinoAvailable() {
  return state.alphaUnlocked && state.casinoUnlocked && !state.gainZeroActive && !state.activeChallenge && !saveConflict;
}
function renderCasino() {
  document.querySelector('#alpha-casino').hidden = !state.alphaUnlocked || !state.casinoUnlocked;
  const unlock = document.querySelector('#buy-casino');
  unlock.disabled = !state.alphaUnlocked || state.casinoUnlocked || lt(state.alpha, CASINO_UNLOCK_COST);
  unlock.textContent = state.casinoUnlocked ? 'Unlocked' : `${fmt(CASINO_UNLOCK_COST)} α`;
  document.querySelector('#upgrade-casino').classList.toggle('locked', !state.alphaUnlocked);
  const stake = casinoStake(), ready = casinoAvailable();
  document.querySelector('#american-roulette').checked = state.americanRoulette;
  document.querySelector('#roulette-rules').textContent = state.americanRoulette ? 'American wheel: 38 pockets, including green 0 and 00.' : 'European wheel: 37 pockets, including green 0.';
  const numbers = document.querySelector('#roulette-number');
  if (numbers.options.length !== (state.americanRoulette ? 38 : 37)) {
    const selected = numbers.value;
    numbers.replaceChildren(...Array.from({length: 37}, (_, n) => new Option(String(n), String(n))));
    if (state.americanRoulette) numbers.add(new Option('00', '00'));
    numbers.value = selected === '00' && !state.americanRoulette ? '0' : selected || '0';
  }
  document.querySelector('#roulette-spin').disabled = !ready || stake.lt(1) || stake.gt(state.alpha);
  document.querySelector('#blackjack-deal').disabled = !ready || state.blackjackActive || stake.lt(1) || stake.gt(state.alpha);
  for (const action of ['hit', 'stand']) document.querySelector(`#blackjack-${action}`).disabled = !ready || !state.blackjackActive;
  const player = state.blackjackPlayer.map(cardName).join(' · ');
  const dealer = state.blackjackActive ? `${cardName(state.blackjackDealer[0])} · Hidden` : state.blackjackDealer.map(cardName).join(' · ');
  document.querySelector('#blackjack-cards').textContent = player ? `You: ${player} (${handTotal(state.blackjackPlayer)}). Dealer: ${dealer}${state.blackjackActive ? '' : ` (${handTotal(state.blackjackDealer)})`}.` : 'No hand in play.';
}
function spinRoulette() {
  const stake = casinoStake(), bet = document.querySelector('#roulette-bet').value;
  const number = document.querySelector('#roulette-number').value;
  if (!casinoAvailable() || stake.lt(1) || stake.gt(state.alpha) || !['red','black','number'].includes(bet)) return;
  const roll = Math.floor(Math.random() * (state.americanRoulette ? 38 : 37));
  const pocket = roll === 37 ? '00' : String(roll);
  const color = roll === 0 || roll === 37 ? 'green' : ROULETTE_RED.includes(roll) ? 'red' : 'black';
  const won = bet === 'number' ? number === pocket : bet === color;
  const kind = casinoStakeKind(), units = kind === 'base' ? stake : D(1);
  const net = won ? units.times(bet === 'number' ? 35 : 1) : units.neg();
  changeAlpha(net, kind);
  document.querySelector('#casino-result').textContent = `Roulette: ${pocket} ${color}. ${won ? `Won ${casinoStakeLabel(units.times(bet === 'number' ? 36 : 2), kind)} α including stake.` : `Lost ${casinoStakeLabel(units, kind)} α.`}`;
  render(); save();
}
function cardName(card) { return `${['A','2','3','4','5','6','7','8','9','10','J','Q','K'][card % 13]}${['♠','♥','♦','♣'][Math.floor(card / 13)]}`; }
function handTotal(cards) {
  let total = 0, aces = 0;
  for (const card of cards) { const rank = card % 13; total += rank === 0 ? 11 : Math.min(rank + 1, 10); if (rank === 0) aces++; }
  while (total > 21 && aces-- > 0) total -= 10;
  return total;
}
function settleBlackjack(multiplier, message) {
  const kind = state.blackjackStakeKind;
  const units = kind === 'base' ? state.blackjackStake : D(1);
  changeAlpha(units.times(multiplier), kind);
  state.blackjackActive = false;
  document.querySelector('#casino-result').textContent = `Blackjack: ${message} Payout ${casinoStakeLabel(units.times(multiplier), kind)} α including stake.`;
  state.blackjackStake = D(0);
}
function dealBlackjack() {
  const stake = casinoStake();
  if (!casinoAvailable() || state.blackjackActive || stake.lt(1) || stake.gt(state.alpha)) return;
  state.blackjackDeck = Array.from({length:52}, (_, i) => i);
  for (let i = 51; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [state.blackjackDeck[i], state.blackjackDeck[j]] = [state.blackjackDeck[j], state.blackjackDeck[i]]; }
  state.blackjackStakeKind = casinoStakeKind();
  changeAlpha(state.blackjackStakeKind === 'base' ? stake.neg() : -1, state.blackjackStakeKind); state.blackjackStake = stake; state.blackjackActive = true;
  state.blackjackPlayer = [state.blackjackDeck.pop(), state.blackjackDeck.pop()];
  state.blackjackDealer = [state.blackjackDeck.pop(), state.blackjackDeck.pop()];
  const playerNatural = handTotal(state.blackjackPlayer) === 21, dealerNatural = handTotal(state.blackjackDealer) === 21;
  if (playerNatural || dealerNatural) settleBlackjack(playerNatural ? dealerNatural ? 1 : 2.5 : 0, playerNatural ? dealerNatural ? 'Both blackjack. Push.' : 'Natural blackjack!' : 'Dealer blackjack.');
  else document.querySelector('#casino-result').textContent = `Stake ${casinoStakeLabel(state.blackjackStakeKind === 'base' ? stake : 1, state.blackjackStakeKind)} α placed. Hit or stand.`;
  render(); save();
}
function playBlackjack(action) {
  if (!casinoAvailable() || !state.blackjackActive || !['hit','stand'].includes(action)) return;
  if (action === 'hit') state.blackjackPlayer.push(state.blackjackDeck.pop());
  const player = handTotal(state.blackjackPlayer);
  if (player > 21) settleBlackjack(0, 'Bust.');
  else if (action === 'stand' || player === 21) {
    while (handTotal(state.blackjackDealer) < 17) state.blackjackDealer.push(state.blackjackDeck.pop());
    const dealer = handTotal(state.blackjackDealer);
    settleBlackjack(dealer > 21 || player > dealer ? 2 : player === dealer ? 1 : 0, dealer > 21 ? 'Dealer busts. You win!' : player > dealer ? 'You win!' : player === dealer ? 'Push.' : 'Dealer wins.');
  }
  render(); save();
}

function alphaBoostPrice() { return D(25).times(D(1.5).pow(priceLevel('alphaBoostLevel', state.alphaBoostLevel))).ceil(); }
function alphaCapPrice() { return D(100).times(D(1.5).pow(priceLevel('alphaCapLevel', state.alphaCapLevel))).ceil(); }
const ALPHA_SILLY_UPGRADES = [
  { id: 'button-names', key: 'alphaButtonNamesBought', cost: 10 },
  { id: 'wobble', key: 'alphaWobbleBought', cost: 20 },
  { id: 'power-one', key: 'alphaPowerOneBought', cost: 50 },
  { id: 'bouncy-ball', key: 'alphaBouncyBallBought', cost: 100 },
  { id: 'hats', key: 'alphaHatsBought', cost: 150 },
  { id: 'rounded-buttons', key: 'alphaRoundedButtonsBought', cost: 250 }
];

const ALPHA_MAZE_SIZE = 31;
const ALPHA_MAZE_UPGRADE_POSITIONS = [
  [3, 3], [27, 27], [3, 27], [27, 3], [15, 3], [15, 27],
  [3, 15], [27, 15], [9, 9], [21, 21], [9, 21], [21, 9]
];

function createAlphaMaze() {
  const maze = Array.from({ length: ALPHA_MAZE_SIZE }, () => Array(ALPHA_MAZE_SIZE).fill(1));
  let seed = 1985;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stack = [[1, 1]];
  maze[1][1] = 0;
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const choices = [[0, -2], [2, 0], [0, 2], [-2, 0]]
      .map(([dx, dy]) => [x + dx, y + dy])
      .filter(([nx, ny]) => nx > 0 && ny > 0 && nx < ALPHA_MAZE_SIZE - 1 && ny < ALPHA_MAZE_SIZE - 1 && maze[ny][nx] === 1);
    if (!choices.length) {
      stack.pop();
      continue;
    }
    const [nx, ny] = choices[Math.floor(random() * choices.length)];
    maze[(y + ny) / 2][(x + nx) / 2] = 0;
    maze[ny][nx] = 0;
    stack.push([nx, ny]);
  }
  return maze;
}

const ALPHA_MAZE_GRID = createAlphaMaze();

const ALPHA_MAZE_UPGRADE_NAMES = [
  '1αm · Widened sight', '2αm · Flashlight', '3αm · Pale resolve',
  '4αm · Alpha cache', '5αm · Long sight', '6αm · Quiet generator',
  '7αm · Ball cache', '8αm · Red hand', '9αm · Oath of the hall',
  '10αm · Double echo', '11αm · Heavy breathing', '12αm · The exit'
];
const ALPHA_MAZE_UPGRADE_EFFECTS = [
  'Extends your visible radius from 3 to 5 tiles.',
  'Adds 4 tiles to your visible radius.',
  'Multiplies α gains by ×1.1.',
  'Gives 50 α when found.',
  'Adds 3 tiles to your visible radius and multiplies α gains by ×1.25.',
  'Generates 1 α per second while the maze is unlocked.',
  'Gives 100 BP when found.',
  'Gives 100 BP when found.',
  'No additional gameplay effect. Get trolled lmao',
  'Doubles α gains.',
  'Generates 5 α per second while the maze is unlocked.',
  'Gives 1000 α when found.'
];

function installAlphaMazeUpgradeList() {
  const list = document.createElement('section');
  list.id = 'alpha-maze-upgrade-list';
  list.className = 'alpha-maze-upgrade-list';
  list.hidden = true;
  list.setAttribute('aria-label', 'Upgrades found in The Back Hallway');
  list.innerHTML = `<h3>Found in The Back Hallway</h3>${ALPHA_MAZE_UPGRADE_NAMES.map((name, index) => `
    <article id="alpha-maze-upgrade-${index}" class="upgrade alpha-maze-upgrade" hidden>
      <div><h3>${name}</h3><p>${ALPHA_MAZE_UPGRADE_EFFECTS[index]}</p></div>
    </article>`).join('')}`;
  document.querySelector('#upgrade-alpha-maze').after(list);
}

function renderAlphaMazeUpgradeList() {
  const foundCount = state.alphaMazeUpgrades.filter(Boolean).length;
  document.querySelector('#alpha-maze-upgrade-list').hidden = foundCount === 0;
  state.alphaMazeUpgrades.forEach((found, index) => {
    document.querySelector(`#alpha-maze-upgrade-${index}`).hidden = !found;
  });
}

installAlphaMazeUpgradeList();

function mazeVisibleDistance() {
  let distance = state.alphaMazeUpgrades[0] ? 5 : 3;
  if (state.alphaMazeUpgrades[4]) distance += 3;
  if (state.alphaMazeUpgrades[1]) distance += 4;
  return distance;
}

function collectAlphaMazeUpgrade(index) {
  if (!Number.isInteger(index) || index < 0 || index >= 12 || state.alphaMazeUpgrades[index]) return;
  state.alphaMazeUpgrades[index] = true;
  if (index === 3) changeAlpha(D(50));
  if (index === 6) state.ballPoints = D(state.ballPoints).plus(100);
  if (index === 7) state.ballPoints = D(state.ballPoints).plus(100);
  if (index === 11) changeAlpha(D(1000));
  renderAlphaMazeUpgradeList();
  toast(`${ALPHA_MAZE_UPGRADE_NAMES[index]} found`);
  save();
  renderMaze();
}

function moveAlphaMaze(dx, dy) {
  if (!state.alphaMazeUnlocked || activeTab !== 'alpha') return;
  const nx = state.alphaMazeX + dx;
  const ny = state.alphaMazeY + dy;
  if (nx < 0 || ny < 0 || nx >= ALPHA_MAZE_SIZE || ny >= ALPHA_MAZE_SIZE) return;
  if (ALPHA_MAZE_GRID[ny][nx]) return;
  state.alphaMazeX = nx;
  state.alphaMazeY = ny;
  const tile = ny * ALPHA_MAZE_SIZE + nx;
  if (!state.alphaMazeSeen.includes(tile)) state.alphaMazeSeen.push(tile);
  const upgradeIndex = ALPHA_MAZE_UPGRADE_POSITIONS.findIndex(([x, y]) => x === nx && y === ny);
  if (upgradeIndex >= 0) collectAlphaMazeUpgrade(upgradeIndex);
  save();
  renderMaze();
}

function renderMaze() {
  const canvas = document.querySelector('#alpha-maze-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const tile = canvas.width / ALPHA_MAZE_SIZE;
  ctx.fillStyle = '#020302';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const vision = mazeVisibleDistance();
  for (let y = 0; y < ALPHA_MAZE_SIZE; y += 1) {
    for (let x = 0; x < ALPHA_MAZE_SIZE; x += 1) {
      const distance = Math.hypot(x - state.alphaMazeX, y - state.alphaMazeY);
      const seen = state.alphaMazeSeen.includes(y * ALPHA_MAZE_SIZE + x);
      if (distance > vision && seen) {
        ctx.fillStyle = '#070907';
      } else if (distance > vision) {
        continue;
      } else {
        ctx.fillStyle = ALPHA_MAZE_GRID[y][x] ? '#263026' : '#101510';
      }
      ctx.fillRect(x * tile, y * tile, tile, tile);
      if (distance <= vision) {
        ctx.strokeStyle = 'rgba(200,220,194,.12)';
        ctx.strokeRect(x * tile, y * tile, tile, tile);
      }
    }
  }

  ALPHA_MAZE_UPGRADE_POSITIONS.forEach(([x, y], index) => {
    const distance = Math.hypot(x - state.alphaMazeX, y - state.alphaMazeY);
    const seen = state.alphaMazeSeen.includes(y * ALPHA_MAZE_SIZE + x);
    if (distance > vision && !seen) return;
    if (state.alphaMazeUpgrades[index]) return;
    const boxInset = tile * .18;
    const boxSize = tile - boxInset * 2;
    ctx.fillStyle = '#050605';
    ctx.fillRect(x * tile + boxInset, y * tile + boxInset, boxSize, boxSize);
    ctx.strokeStyle = '#5f735b';
    ctx.lineWidth = Math.max(1, tile * .08);
    ctx.strokeRect(x * tile + boxInset, y * tile + boxInset, boxSize, boxSize);
    ctx.fillStyle = '#95a190';
    ctx.font = `${Math.floor(tile * .55)}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(index + 1), x * tile + tile / 2, y * tile + tile / 2);
  });

  ctx.fillStyle = '#f7fff2';
  ctx.beginPath();
  ctx.arc(state.alphaMazeX * tile + tile / 2, state.alphaMazeY * tile + tile / 2, tile * .34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#95a190';
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('ENTRANCE', tile * 1.2, tile * 1.25);

  const found = state.alphaMazeUpgrades.filter(Boolean).length;
  document.querySelector('#alpha-maze-stats').textContent =
    `${found}/12 found · Sight ${mazeVisibleDistance()} · ${state.alphaMazeUpgrades[1] ? 'Flashlight on' : 'Flashlight off'}`;
}
function darkMatterRate() { return !state.gainZeroActive && state.darkMatter1Bought ? D(0.1).times(D(2).pow(state.darkMatter2Level)).times(state.darkMatter3Bought ? state.darkMatterCoinBoost : 1).times(D(2.5).pow(state.darkMatter5Level)) : D(0); }
function automationCost(index) { return 1e30 * (index + 1); }
function automationPrerequisite(index) {
  return [true, state.printer, state.press, state.press, state.multiplierLevel > 0, state.incomeLevel > 0, state.expansionUnlocked, state.expansionUnlocked, state.expansionUnlocked, state.expansionUnlocked && state.creditExponentLevel > 0, true, state.tokenBoostLevel > 0][index];
}
function setupAutomationCards() {
  const container = document.querySelector('#automation-upgrades');
  container.innerHTML = '<h3 class="automation-heading">Automations</h3>' + Array.from({ length: 12 }, (_, index) => {
    const target = index < 10 ? `upgrade ${index + 1}` : index === 10 ? '1T' : '4T';
    const number = index + 1;
    return `<article class="upgrade token-upgrade automation-upgrade" id="upgrade-automation-${number}" hidden><div><h3>${number}AU. Automate ${target}</h3><p>Permanent. Automatically buys ${target} when available.</p><div class="effect">${state.automationBought[index] ? 'Automation active' : 'One time'}</div></div><button id="buy-automation-${number}" type="button">${fmt(automationCost(index))} tokens</button></article>`;
  }).join('');
}
const NUMBER_SUFFIXES = ['K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'De'];

function fmt(value) {
  const number = D(value);
  if (number.isNan()) return '0';
  if (!number.isFinite()) return number.sign < 0 ? '-∞' : '∞';
  const magnitude = number.abs();
  if (magnitude.lt(1000)) {
    const small = number.toNumber();
    return Number.isInteger(small) ? String(small) : small.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  }
  if (magnitude.lt('1e36')) {
    const group = Math.floor(magnitude.e / 3);
    const scaled = Number(number.div(D(10).pow(group * 3)).toNumber().toPrecision(3));
    if (Math.abs(scaled) < 1000) return `${scaled}${NUMBER_SUFFIXES[group - 1]}`;
    if (group < NUMBER_SUFFIXES.length) return `${number.sign}${NUMBER_SUFFIXES[group]}`;
  }
  return number.toExponential(2).replace(/e\+/g, 'e');
}
function toast(message) {
  const el = document.querySelector('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}
function purchase(cost, action, message, spend = true) {
  if (lt(state.balance, cost)) return;
  if (spend) state.balance = minus(state.balance, cost);
  action();
  toast(message);
  render();
}
const levelUpgrades = {
  run: {
    multiplier: { key: 'multiplierLevel', max: upgradeLevelMax, cost: multiplierCost, ready: () => state.press, kept: true, message: 'Compounding level added' },
    income: { key: 'incomeLevel', max: upgradeLevelMax, cost: incomeCost, ready: () => state.press, kept: true, message: 'Output level added' },
    cap: { key: 'capLevel', max: upgradeLevelMax, cost: capCost, ready: () => state.expansionUnlocked, kept: true, message: 'Upgrade 5 capacity increased' },
    'exponent-cap': { key: 'exponentCapLevel', max: () => 5, cost: exponentCapCost, ready: () => state.expansionUnlocked && state.creditExponentLevel >= 1, message: 'Upgrade 8 max level increased' },
    power: { key: 'powerLevel', max: powerMax, cost: powerCost, ready: () => state.multiplierLevel > 0, message: 'Compounding II level added' },
    click: { key: 'clickLevel', max: upgradeLevelMax, cost: clickCost, ready: () => state.incomeLevel > 0, message: 'Click power increased' },
    log: { key: 'logLevel', max: () => 3, cost: logCost, ready: () => state.expansionUnlocked, message: 'Logarithmic output increased' },
    exponent: { key: 'exponentLevel', max: exponentMax, cost: exponentCost, ready: () => state.expansionUnlocked, message: 'Gain exponent increased' },
    'point-discount': { key: 'ascPointDiscountLevel', max: () => 20, cost: ascPointDiscountCost, ready: () => state.ascCreditExponent, message: 'All P$ costs halved' }
  },
  token: {
    'token-multiplier': { key: 'tokenMultiplierLevel', max: () => 10, cost: tokenAmplifierCost, message: 'Token amplifier level added' },
    discount: { key: 'discountLevel', max: upgradeLevelMax, cost: discountTokenCost, ready: () => state.tokenMultiplierLevel > 0, message: 'Bulk pricing level added' },
    'token-boost': { key: 'tokenBoostLevel', max: () => 10, cost: tokenBoostCost, ready: () => state.tokenMultiplierLevel > 0, message: 'Token foundry level added' },
    'credit-power': { key: 'tokenCreditLevel', max: () => 50, cost: creditPowerCost, ready: () => state.expansionUnlocked, message: 'Factorial Power increased' },
    'token-discount': { key: 'tokenDiscountLevel', max: () => 25, cost: tokenDiscountCost, ready: () => state.tokenCreditLevel > 0, message: 'Factorial cost reduced' },
    'token-royalty': { key: 'tokenRoyaltyLevel', max: () => 5, cost: tokenRoyaltyCost, ready: () => state.tokenDiscountLevel >= 25, message: 'Token royalty increased' },
    'token-singularity': { key: 'tokenSingularityLevel', max: () => 5, cost: tokenSingularityCost, ready: () => state.tokenRoyaltyLevel >= 5, message: 'Token singularity intensified' }
  },
  credit: {
    'credit-exponent': { key: 'creditExponentLevel', max: () => 3, cost: creditExponentCost, ready: () => state.creditEngine, message: 'Token exponent increased' },
    'credit-vault': { key: 'creditVaultLevel', max: () => 10, cost: creditVaultCost, ready: () => state.icosahedronUnlocked, message: 'Vault interest increased' },
    'credit-core': { key: 'creditCoreLevel', max: () => 5, cost: creditCoreCost, ready: () => state.creditVaultLevel >= 10, message: 'Credit core power increased' }
  },
  spark: Object.fromEntries([1000, 100, 50].map((max, index) => {
    const number = index + 1;
    return [`spark-${number}`, {
      key: `sparkUpgrade${number}Level`,
      max: () => max,
      cost: level => sparkUpgradeCost(number, level),
      message: `Spark upgrade ${number} accelerated P$ production`
    }];
  })),
  alpha: {
    'fish-1': { key: 'fishGainLevel', max: () => 2, cost: level => D(5 * (level + 1)), ready: () => state.fishingUnlocked, message: 'Fish Point gain increased' },
    'fish-2': { key: 'redFishLevel', max: () => 1, cost: () => D(10), ready: () => state.fishingUnlocked, message: 'Red Fish added to the pond' },
    'fish-3': { key: 'fishAlphaLevel', max: () => 1, cost: () => D(25), ready: () => state.fishingUnlocked, message: 'Fish Points now boost Alpha gain' },
    'fish-4': { key: 'fishTimingLevel', max: () => 5, cost: level => D(50 * 1.5 ** level), ready: () => state.fishingUnlocked, message: 'The fishing reel window was extended' },
    'fish-5': { key: 'fishGoldenLevel', max: () => 5, cost: level => D(75 * 1.6 ** level), ready: () => state.redFishLevel > 0, message: 'Golden Fish added to the pond' },
    'fish-6': { key: 'fishSchoolLevel', max: () => 10, cost: level => D(40 * 1.35 ** level), ready: () => state.fishGainLevel >= 2, message: 'School bonus increased' }
  },
  ascendance: {
    'asc-3': { key: 'ascCubePowerLevel', max: () => 5, cost: () => D(10), ready: () => state.ascCurrencyBoost && state.cubeUnlocked, message: 'Cube click power doubled' },
    'asc-8': { key: 'ascAllCurrencyLevel', max: () => 50, cost: ascAllCurrencyCost, message: 'All previous currency gains doubled' },
    'asc-9': { key: 'ascMainlinePowerLevel', max: () => 10, cost: ascMainlinePowerCost, message: 'Mainline currency gains raised to a higher power' },
    'asc-10': { key: 'scaryModeLevel', max: () => 1, cost: () => D('1e666'), message: 'SCARY' },
    'asc-11': { key: 'ascendantForgeLevel', max: () => 10, cost: ascendantForgeCost, ready: () => state.scaryModeLevel > 0 && state.ascMainlinePowerLevel >= 10, message: 'Ascendant forge strengthened' },
    'asc-12': { key: 'ascendanceCoreLevel', max: () => 5, cost: ascendanceCoreCost, ready: () => state.ascendantForgeLevel >= 10, message: 'Ascendance core empowered' }
  }
};
const upgradeCurrencies = { run: 'balance', token: 'tokens', credit: 'credits', spark: 'spark', ascendance: 'ascendance', alpha: 'fishPoints' };

function refundUpgradeRows() {
  const rows = [];
  for (const [tab, upgrades] of Object.entries(levelUpgrades)) {
    for (const [id, upgrade] of Object.entries(upgrades)) {
      const level = state[upgrade.key];
      if (!level) continue;
      const card = document.querySelector(`#upgrade-${id}`);
      const name = card?.querySelector('h3')?.textContent || id;
      const cost = upgrade.cost(level - 1);
      const currency = upgradeCurrencies[tab];
      rows.push({ id, name, currency, cost, kept: Boolean(upgrade.kept && state.freeRunUpgrades) });
    }
  }

  const fixed = [
    ['printer', '1P. Printer', 'balance', () => D(0), () => state.printer],
    ['press', '2P. Press', 'balance', () => pointCost(10), () => state.press],
    ['unlock', '4T. Expansion plans', 'tokens', () => D(10), () => state.expansionUnlocked],
    ['max-buy', '7T. Max Buy', 'tokens', () => D(25), () => state.maxBuyUnlocked],
    ['garbage', '8T. Garbage', 'tokens', () => D('1e900'), () => state.garbageUnlocked],
    ['credit-multiplier', '1C. Credit engine', 'credits', () => D(1), () => state.creditEngine],
    ['credit-cost', '3C. Heavy mint', 'credits', () => D(5), () => state.heavyMint],
    ['cube-unlock', '4C. The Cube', 'credits', () => D(10), () => state.cubeUnlocked],
    ['free-run', '5C. Costless craft', 'credits', () => D(100), () => state.freeRunUpgrades],
    ['passive-tokens', '6C. Token trickle', 'credits', () => D(10000), () => state.passiveTokens],
    ['pyramid-unlock', '7C. The Pyramid', 'credits', () => D(1000000), () => state.pyramidUnlocked],
    ['credit-challenge-boost', '8C. Pyramid mastery', 'credits', () => D(10000000), () => state.creditChallengeBoost],
    ['gain-zero', 'Zero gain', 'data', () => D(1), () => state.gainZeroBought],
    ['asc-1', '1A. Hundredfold', 'ascendance', () => D(5), () => state.ascCurrencyBoost],
    ['asc-2', '2A. Credit calculus', 'ascendance', () => D(0), () => state.ascCreditExponent],
    ['asc-4', '4A. Cube autoclicker', 'ascendance', () => D(0), () => state.ascCubeAutoclicker],
    ['asc-5', '5A. Ascendant cube', 'ascendance', () => D(0), () => state.ascCubeAscendance],
    ['asc-6', '6A. Alpha cube', 'ascendance', () => D(0), () => state.ascCubeAlpha],
    ['asc-7', '7A. Total mastery', 'ascendance', () => D('1e10'), () => state.ascTotalLevelBoost],
  ];
  for (const [id, name, currency, cost, owned] of fixed) {
    if (owned()) rows.push({ id, name, currency, cost: cost(), kept: false });
  }
  return rows;
}

function unbuyUpgrade(id) {
  for (const [tab, upgrades] of Object.entries(levelUpgrades)) {
    if (!upgrades[id]) continue;
    const upgrade = upgrades[id];
    if (!state[upgrade.key]) return false;
    const level = state[upgrade.key];
    const cost = upgrade.cost(level - 1);
    if (!(upgrade.kept && state.freeRunUpgrades)) {
      state[upgradeCurrencies[tab]] = plus(state[upgradeCurrencies[tab]], cost);
    }
    state[upgrade.key] -= 1;
    if (id === 'exponent-cap') clampUpgradeLevels();
    if (id === 'fish-1' || id === 'fish-2') clampUpgradeLevels();
    toast(`${document.querySelector(`#upgrade-${id}`)?.querySelector('h3')?.textContent || 'Upgrade'} unbought`);
    return true;
  }

  const fixed = {
    printer: ['printer', 'balance', 0],
    press: ['press', 'balance', () => pointCost(10)],
    unlock: ['expansionUnlocked', 'tokens', 10],
    'max-buy': ['maxBuyUnlocked', 'tokens', 25],
    garbage: ['garbageUnlocked', 'tokens', '1e900'],
    'credit-multiplier': ['creditEngine', 'credits', 1],
    'credit-cost': ['heavyMint', 'credits', 5],
    'cube-unlock': ['cubeUnlocked', 'credits', 10],
    'free-run': ['freeRunUpgrades', 'credits', 100],
    'passive-tokens': ['passiveTokens', 'credits', 10000],
    'pyramid-unlock': ['pyramidUnlocked', 'credits', 1000000],
    'credit-challenge-boost': ['creditChallengeBoost', 'credits', 10000000],
    'gain-zero': ['gainZeroBought', 'data', 1],
    'asc-1': ['ascCurrencyBoost', 'ascendance', 5],
    'asc-2': ['ascCreditExponent', 'ascendance', 0],
    'asc-4': ['ascCubeAutoclicker', 'ascendance', 0],
    'asc-5': ['ascCubeAscendance', 'ascendance', 0],
    'asc-6': ['ascCubeAlpha', 'ascendance', 0],
    'asc-7': ['ascTotalLevelBoost', 'ascendance', '1e10'],
  };
  const entry = fixed[id];
  if (!entry || !state[entry[0]]) return false;
  const [key, currency, refund] = entry;
  state[key] = false;
  if (typeof refund === 'function') state[currency] = plus(state[currency], refund());
  else if (refund !== 0) state[currency] = plus(state[currency], D(refund));
  if (id === 'unlock') { state.maxBuyUnlocked = false; state.maxBuyActive = false; }
  if (id === 'gain-zero') state.gainZeroActive = false;
  toast(`${document.querySelector(`#upgrade-${id}`)?.querySelector('h3')?.textContent || 'Upgrade'} unbought`);
  return true;
}

function clampUpgradeLevels() {
  // Cap-granting upgrades in the run table come before the levels they affect.
  for (const upgrades of Object.values(levelUpgrades)) {
    for (const { key, max } of Object.values(upgrades)) {
      const limit = max();
      if (state[key] <= limit) continue;
      state[key] = limit;
      if (state.priceOrigins[key] > limit) state.priceOrigins[key] = limit;
    }
  }
  if (!state.redFishLevel) state.fishGoldenLevel = 0;
  if (state.fishGainLevel < 2) state.fishSchoolLevel = 0;
  state.darkMatter2Level = Math.min(state.darkMatter2Level, DARK_MATTER_2_MAX);
  const excessTrialLevels = state.cyan14Level - 2;
  if (excessTrialLevels > 0) {
    state.cyan14Level = 2;
    if (state.activeChallenge !== 'time4' && challengeDuration(state.activeChallenge)) {
      state.challengeEndsAt -= excessTrialLevels * 60000;
    }
  }
}

function levelPurchase(upgrade, balance, maxBuy) {
  const start = state[upgrade.key];
  const max = Math.min(upgrade.max(), maxBuy ? Infinity : start + 1);
  const spend = !(upgrade.kept && state.freeRunUpgrades);
  let total = D(0);
  let level = start;
  for (; level < max; level += 1) {
    const price = upgrade.cost(level);
    if (lt(balance, price)) break;
    if (spend) {
      balance = minus(balance, price);
      total = plus(total, price);
    }
  }
  return { count: level - start, balance, total };
}

function levelPrice(currency, amount) {
  const unit = { tokens: 'tokens', credits: 'C$', spark: '⊹', ascendance: 'ᛥ', fishPoints: '🐟' };
  return currency === 'balance' ? `P$ ${amount}` : `${amount} ${unit[currency]}`;
}

function renderLevelUpgrades() {
  const currency = upgradeCurrencies[activeTab];
  const maxBuy = state.maxBuyUnlocked && state.maxBuyActive;
  for (const upgrades of Object.values(levelUpgrades)) {
    for (const [id, upgrade] of Object.entries(upgrades)) {
      const ready = upgrade.ready?.() ?? true;
      document.querySelector(`#upgrade-${id}`).hidden = !ready && state[upgrade.key] === 0;
    }
  }
  for (const [id, upgrade] of Object.entries(levelUpgrades[activeTab] ?? {})) {
    const button = document.querySelector(`#buy-${id}`);
    const level = state[upgrade.key];
    const capped = level >= upgrade.max();
    const ready = upgrade.ready?.() ?? true;
    const price = upgrade.cost(level);
    button.disabled = capped || !ready || lt(state[currency], price);
    document.querySelector(`#upgrade-${id}`).classList.toggle('locked', !ready);
    if (maxBuy && !button.disabled) {
      const { count, total } = levelPurchase(upgrade, state[currency], true);
      button.textContent = `${levelPrice(currency, fmt(total))} · ×${count}`;
      button.title = levelPrice(currency, total.toString());
    } else {
      const kept = upgrade.kept && state.freeRunUpgrades ? ' · kept' : '';
      button.textContent = capped ? 'MAX LEVEL' : levelPrice(currency, fmt(price)) + kept;
      button.removeAttribute('title');
    }
  }
}

const THEME_KEY = 'generic-incremental-dark-mode';
const themeToggle = document.querySelector('#theme-toggle');
let themePreference = 'light';
try {
  const savedTheme = localStorage.getItem(THEME_KEY);
  themePreference = savedTheme === 'true' || savedTheme === 'dark' ? 'dark' : savedTheme === 'trian' ? 'trian' : 'light';
} catch {
  // The setting can still work for this page when storage is unavailable.
}
if (themePreference === 'trian' && !state.alphaTrianBought) themePreference = 'light';
themeToggle.value = themePreference;

function matterName() {
  return themePreference === 'dark' ? 'Light Matter' : 'Dark Matter';
}

function applyThemePreference() {
  document.querySelectorAll('[data-matter-name]').forEach(label => {
    label.textContent = matterName();
  });
}

themeToggle.addEventListener('change', () => {
  themePreference = themeToggle.value;
  applyThemePreference();
  renderTheme();
  try {
    localStorage.setItem(THEME_KEY, themePreference);
  } catch {
    // Keep the current theme even if the preference cannot be saved.
  }
});
applyThemePreference();

function renderTheme() {
  const trianOption = themeToggle.querySelector('option[value="trian"]');
  trianOption.hidden = !state.alphaTrianBought;
  if (!state.alphaTrianBought && themePreference === 'trian') themePreference = 'light';
  themeToggle.value = themePreference;
  const matterTab = activeTab === 'darkmatter';
  const epsilonScreen = activeTab === 'epsilon';
  const trianScreen = themePreference === 'trian' && state.alphaTrianBought;
  const darkScreen = epsilonScreen || !trianScreen && ((themePreference === 'dark') !== matterTab);
  document.body.classList.toggle('dark-screen', darkScreen);
  document.body.classList.toggle('light-matter-screen', themePreference === 'dark' && matterTab);
  document.body.classList.toggle('trian-screen', trianScreen);
  document.body.classList.toggle('epsilon-screen', epsilonScreen);
  document.querySelector('meta[name="theme-color"]').content = trianScreen ? '#008000' : darkScreen ? '#000000' : '#ffffff';
}

function fishingPhase(now) {
  if (fishingBiteAt === null) return 'idle';
  if (now < fishingBiteAt) return 'waiting';
  const reelWindow = (fishingGoldFish
    ? GOLD_FISH_REEL_WINDOW
    : fishingRedFish ? RED_FISH_REEL_WINDOW : FISHING_REEL_WINDOW)
    + state.fishTimingLevel * 400;
  if (now < fishingBiteAt + reelWindow) return 'bite';
  return 'escaped';
}

function renderFishing() {
  const unlocked = state.alphaUnlocked && state.fishingUnlocked;
  const unlockCard = document.querySelector('#upgrade-fishing');
  const pond = document.querySelector('#fishing-pond');
  unlockCard.hidden = !state.alphaUnlocked || unlocked;
  document.querySelector('#buy-fishing').disabled = !state.alphaUnlocked || unlocked || lt(state.alpha, FISHING_COST);
  pond.hidden = !unlocked;
  document.querySelector('#fish-upgrades').hidden = !unlocked;
  if (!unlocked) return;

  document.querySelector('#fish-gain-level').textContent = state.fishGainLevel;
  document.querySelector('#fish-alpha-multiplier').textContent = fmt(fishAlphaMultiplier());
  document.querySelector('#fish-timing-level').textContent = state.fishTimingLevel;
  document.querySelector('#fish-golden-level').textContent = state.fishGoldenLevel;
  document.querySelector('#fish-golden-chance').textContent = state.fishGoldenLevel * 10;
  document.querySelector('#fish-school-level').textContent = state.fishSchoolLevel;
  document.querySelector('#fish-school-bonus').textContent = (1 + state.fishSchoolLevel * 0.25).toFixed(2);

  if (state.gainZeroActive) fishingBiteAt = null;
  let phase = fishingPhase(performance.now());
  if (phase === 'escaped') {
    fishingBiteAt = null;
    fishingResult = 'Too late. The fish got away.';
    phase = 'idle';
  }
  const status = document.querySelector('#fishing-status');
  const message = state.gainZeroActive ? 'Fishing is paused during Null gain.'
    : phase === 'waiting' ? 'Waiting for a bite…'
    : phase === 'bite' ? (fishingGoldFish ? 'Golden Fish! Reel in now!'
      : fishingRedFish ? 'Red Fish! Reel in now!' : 'Bite! Reel in now!')
    : fishingResult;
  if (status.textContent !== message) status.textContent = message;
  pond.toggleAttribute('data-bite', phase === 'bite');
  pond.toggleAttribute('data-red-bite', phase === 'bite' && fishingRedFish);
  pond.toggleAttribute('data-gold-bite', phase === 'bite' && fishingGoldFish);
  const action = document.querySelector('#fishing-action');
  action.disabled = state.gainZeroActive;
  const label = phase === 'idle' ? 'Cast line' : 'Reel in';
  if (action.textContent !== label) action.textContent = label;
  document.querySelector('#fish-points').textContent = fmt(state.fishPoints);
}

function ballUpgradeReady(index) {
  if (index === 0) return state.alphaBouncyBallBought;
  if (index === 1) return state.ballPointGainBought;
  if (index === 2) return state.ballPointGainLevel > 0;
  if (index >= 3 && index <= 6) return state.ballCustomizationBought;
  return index === 7 && [3, 4, 5, 6, 7].every(upgrade => BALL_UPGRADE_KEYS[upgrade] && state[BALL_UPGRADE_KEYS[upgrade]]);
}
const BALL_UPGRADE_KEYS = ['', 'ballPointGainBought', 'ballPointGainLevel', 'ballCustomizationBought', 'ballPoisonBought', 'ballHomingBought', 'ballTwinsBought', 'ballSpeedyBought', 'ballDualCustomizationBought'];
function renderBallUpgrades() {
  const upgrades = document.querySelector('#ball-upgrades');
  upgrades.hidden = !state.alphaBouncyBallBought;
  document.querySelector('#ball-point-value').textContent = fmt(state.ballPoints);
  const poisonRate = state.ballPoisonTimers.length * 10 * (ballOptionActive('twins') ? 0.75 : 1);
  document.querySelector('#ball-point-rate').textContent = `+${fmt(poisonRate)} BP/sec`;
  document.querySelector('#ball-point-gain-level').textContent = state.ballPointGainLevel;
  for (let index = 0; index < BALL_UPGRADE_COSTS.length; index += 1) {
    const number = index + 1;
    const card = document.querySelector(`#upgrade-ball-${number}`);
    const button = document.querySelector(`#buy-ball-${number}`);
    const level = index === 1 ? state.ballPointGainLevel : 0;
    const maxed = index === 0 ? state.ballPointGainBought : index === 1 ? level >= 10 : Boolean(state[BALL_UPGRADE_KEYS[number]]);
    const ready = ballUpgradeReady(index);
    const cost = index === 1 ? D(20 * (level + 1)) : D(BALL_UPGRADE_COSTS[index]);
    card.classList.toggle('locked', !ready);
    button.disabled = !ready || maxed || lt(state.ballPoints, cost);
    button.textContent = index === 0 && maxed ? 'MAX LEVEL' : maxed ? 'Bought' : `${fmt(cost)} BP`;
  }
  const customization = document.querySelector('#ball-customization');
  customization.hidden = !state.ballCustomizationBought;
  const slots = state.ballDualCustomizationBought ? 2 : 1;
  const optionKeys = { poison: 'ballPoisonBought', homing: 'ballHomingBought', twins: 'ballTwinsBought', speedy: 'ballSpeedyBought' };
  for (const [option, key] of Object.entries(optionKeys)) {
    const button = document.querySelector(`[data-ball-option="${option}"]`);
    const selected = ballOptionActive(option);
    button.hidden = !state[key];
    button.setAttribute('aria-pressed', String(selected));
    button.classList.toggle('selected', selected);
  }
  document.querySelector('#ball-customization-status').textContent = state.ballCustomization.length
    ? `Active: ${state.ballCustomization.join(' + ')} · ${state.ballCustomization.length}/${slots} option${slots === 1 ? '' : 's'}`
    : `Choose up to ${slots} customization option${slots === 1 ? '' : 's'}.`;
  const chosen = state.ballCustomization;
  const palette = chosen.length > 1
      ? { background: `linear-gradient(110deg, ${BALL_OPTION_COLORS[chosen[0]]}44, ${BALL_OPTION_COLORS[chosen[1]]}44)`, border: BALL_OPTION_COLORS[chosen[0]], text: '#37303b', button: '#fff' }
      : chosen[0] === 'twins'
        ? { background: 'linear-gradient(110deg, #ffe5e7 0 49%, #d9fbff 51% 100%)', border: '#d76b75', text: '#76232a', button: '#fff6f6' }
      : chosen.length
        ? { background: `${BALL_OPTION_COLORS[chosen[0]]}22`, border: BALL_OPTION_COLORS[chosen[0]], text: '#38313b', button: '#fff' }
        : { background: '#ffe5e7', border: '#d76b75', text: '#76232a', button: '#fff6f6' };
  for (const [property, value] of Object.entries({ background: palette.background, border: palette.border, text: palette.text, button: palette.button })) {
    upgrades.style.setProperty(`--ball-upgrade-${property}`, value);
  }
}

const garbageForm = document.querySelector('#garbage-form');
const garbageCurrency = document.querySelector('#garbage-currency');
const garbageAmount = document.querySelector('#garbage-amount');
const garbageAll = document.querySelector('#garbage-all');

function renderGarbage() {
  document.querySelector('#upgrade-garbage').hidden = state.garbageUnlocked;
  document.querySelector('#buy-garbage').disabled = state.garbageUnlocked || lt(state.tokens, GARBAGE_COST);
  garbageForm.hidden = !state.garbageUnlocked;
  if (!state.garbageUnlocked) return;
  const balance = state[garbageCurrency.value];
  document.querySelector('#garbage-balance').textContent = fmt(balance);
  garbageAll.disabled = balance.lte(0);
  document.querySelector('#garbage-delete').disabled = balance.lte(0);
}

function discardCurrency(discardAll) {
  if (!state.garbageUnlocked || saveConflict) return;
  const key = garbageCurrency.value;
  const balance = state[key];
  const input = garbageAmount.value.trim();
  const decimal = /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  const layered = /^(?:e{2,}|\(e\^\d+\))[+-]?\d+(?:\.\d+)?$/i;
  if (!discardAll && !decimal.test(input) && !layered.test(input)) {
    toast('Enter an amount such as 100 or 1e900.');
    return;
  }
  const amount = discardAll ? balance : D(input);
  if (!amount.isFinite() || !amount.gt(0) || amount.gt(balance)) {
    toast('Enter a positive amount up to your balance.');
    return;
  }
  const remaining = balance.minus(amount);
  const label = garbageCurrency.selectedOptions[0].textContent;
  if (!window.confirm(`Permanently delete ${discardAll ? 'all' : amount.toString()} ${label}?`)) return;
  if (key === 'alpha') {
    if (discardAll) { state.alpha = D(0); state.alphaTerms = null; }
    else changeAlpha(amount.neg());
  } else state[key] = remaining;
  garbageAmount.value = '';
  save();
  render();
  toast(`${fmt(amount)} ${label} deleted.`);
}

document.querySelector('#buy-garbage').addEventListener('click', () => {
  if (state.garbageUnlocked || lt(state.tokens, GARBAGE_COST)) return;
  state.tokens = minus(state.tokens, GARBAGE_COST);
  state.garbageUnlocked = true;
  save();
  render();
});
garbageCurrency.addEventListener('change', renderGarbage);
garbageForm.addEventListener('submit', event => {
  event.preventDefault();
  discardCurrency(false);
});
garbageAll.addEventListener('click', () => discardCurrency(true));

// Use the existing goal fraction for every style; no extra animation timers.
function renderPrestigeProgress(fraction) {
  const p = Number.isNaN(fraction) ? 0 : Math.max(0, Math.min(1, fraction));
  const style = PRESTIGE_STYLES.includes(state.prestigeAnimation) ? state.prestigeAnimation : 'bar';
  const visual = document.getElementById('prestige-progress');
  visual.dataset.style = style;
  visual.setAttribute('aria-valuenow', String(p * 100));
  visual.setAttribute('aria-valuetext', `${(p * 100).toFixed(1)}% of prestige goal`);
  visual.style.setProperty('--progress-angle', `${p * 360}deg`);
  visual.style.setProperty('--progress-color', `hsl(${220 - p * 80} 65% 45%)`);
  for (const part of visual.querySelectorAll('[data-visual]')) {
    part.hidden = !(part.dataset.visual === style || style === 'pro' && ['multibar', 'letters', 'color'].includes(part.dataset.visual));
  }
  document.getElementById('progress-fill').style.width = `${p * 100}%`;
  // Three nested base-10 bars: fine progress rolls over into the next row.
  visual.querySelectorAll('.progress-multibar i').forEach((bar, i) => {
    const units = p * 10 ** (3 - i);
    const fill = p === 1 ? 1 : (i === 0 ? units % 10 : Math.floor(units) % 10) / 10;
    bar.style.setProperty('--bar-fill', `${fill * 100}%`);
  });
  let index = Math.floor(p * (26 ** 3 - 1));
  let letters = '';
  for (let i = 0; i < 3; i++) {
    letters = String.fromCharCode(65 + index % 26) + letters;
    index = Math.floor(index / 26);
  }
  visual.querySelector('.progress-letters b').textContent = letters;
  visual.querySelector('.progress-letters span').style.width = `${p === 1 ? 100 : (p * (26 ** 3 - 1) % 1) * 100}%`;
  document.getElementById('prestige-animation').value = style;
}

function render() {
  if (state.epsilonUnlocked && !state.epsilonEscapeUnlocked) activeTab = 'epsilon';
  restoreSillyButtonLabels();
  document.getElementById('scary-overlay').hidden = !state.scaryModeLevel || !state.scaryModeActive;
  document.getElementById('scary-mode-setting').hidden = !state.scaryModeLevel;
  document.getElementById('scary-mode').checked = state.scaryModeActive;
  document.getElementById('hard-mode').checked = state.hardMode;
  document.body.classList.toggle('hard-mode', state.hardMode);
  renderKirby();
  renderExpansion();
  renderTheme();
  renderFishing();
  renderBallUpgrades();
  renderGarbage();
  if (applyCyanAutomation()) save();
  const balance = document.querySelector('#balance');
  const balanceLabel = document.querySelector('#balance-label');
  const rateLine = document.querySelector('#rate-line');
  const counter = activeTab === 'epsilon'
    ? { label: 'AVAILABLE EPSILON · ε', value: state.epsilon, color: 'epsilon', detail: `${fmt(epsilonGainRate())} ε per second` }
    : activeTab === 'skill'
    ? { label: 'AVAILABLE SKILL', value: state.skill, color: 'skill', detail: `${fmt(skillGainRate())} Skill per second · ${fmt(state.challengePower)} DP` }
    : activeTab === 'spark'
    ? { label: 'AVAILABLE SPARK · ⊹', value: state.spark, color: 'spark', detail: `${fmt(rate())} P$ per second` }
    : activeTab === 'darkmatter'
    ? { label: 'AVAILABLE ⊠', value: state.darkMatter, color: 'darkmatter', detail: `${fmt(darkMatterRate())} ⊠ per second` }
    : activeTab === 'alpha'
    ? { label: 'AVAILABLE α', value: state.alpha, color: 'alpha', detail: 'Alpha upgrades' }
    : activeTab === 'ascendance'
    ? { label: 'ASCENDANCE POINTS · ᛥ', value: state.ascendance, color: 'ascendance', detail: 'Ascendance upgrades' }
    : activeTab === 'data'
    ? { label: 'AVAILABLE 𝔻', value: state.data, color: 'data', detail: 'Data archive' }
    : activeTab === 'token'
    ? { label: 'AVAILABLE TOKENS', value: state.tokens, color: 'tokens', detail: `${fmt(tokenIncomeRate())} tokens per second` }
    : activeTab === 'credit'
      ? { label: 'AVAILABLE C$', value: state.credits, color: 'credits', detail: 'Earned on token prestige' }
      : activeTab === 'cube'
        ? { label: 'CUBE CLICKS · CC', value: state.cubeClicks, color: 'cc', detail: `${fmt(cubeClicksToNext())} CC to next cube level` }
        : { label: 'AVAILABLE P$', value: state.balance, color: 'points', detail: `${fmt(rate())} P$ per second` };
  balanceLabel.textContent = counter.label;
  balance.textContent = activeTab === 'alpha' ? alphaDisplay() : fmt(counter.value);
  balance.className = `balance currency-${counter.color}`;
  rateLine.textContent = counter.detail;
  const limit = document.querySelector('#mainline-soft-cap');
  const currency = MAINLINE_CURRENCIES[counter.color];
  const divisor = currency ? mainlineGainDivisor(currency) : D(1);
  limit.hidden = divisor.lte(1);
  if (!limit.hidden) limit.textContent = `Gain divided by ${fmt(divisor)} · ÷2 per power of 10 above 1e1000`;
  document.querySelector('#work-button').textContent = state.gainZeroActive ? 'Restore currency gains ×1' : `Generic Button · +P$${fmt(saleGain())}`;
  document.querySelector('#run-earned').textContent = fmt(state.runEarned);
  document.querySelector('#prestige-tokens').textContent = fmt(state.tokens);
  document.querySelector('#credit-balance').textContent = fmt(state.credits);
  document.querySelector('#ascendance-balance').textContent = fmt(state.ascendance);
  document.querySelector('#run-label').textContent = gt(state.runEarned, 0) ? 'ACTIVE RUN' : 'NEW RUN';
  const goal = nextGoal();
  document.querySelector('#prestige-goal').textContent = `P$ ${fmt(goal)}`;
  renderPrestigeProgress(state.balance.div(goal).toNumber());
  document.querySelector('#mult-level').textContent = state.multiplierLevel;
  document.querySelector('#income-level').textContent = state.incomeLevel;
  document.querySelector('#mult-level-max').textContent = upgradeLevelMax();
  document.querySelector('#income-level-max').textContent = upgradeLevelMax();
  document.querySelector('#cap-level-max').textContent = upgradeLevelMax();
  document.querySelector('#discount-level-max').textContent = upgradeLevelMax();
  document.querySelector('#income-level-effect').textContent = fmt(state.incomeLevel * (state.incomeLevel + 1) / 2);
  document.querySelector('#power-level').textContent = state.powerLevel;
  document.querySelector('#click-level').textContent = state.clickLevel;
  document.querySelector('#click-level-max').textContent = upgradeLevelMax();
  document.querySelector('#click-bonus').textContent = state.clickLevel * 2;
  document.querySelector('#token-mult-level').textContent = state.tokenMultiplierLevel;
  document.querySelector('#discount-level').textContent = state.discountLevel;
  document.querySelector('#token-boost-level').textContent = state.tokenBoostLevel;
  document.querySelector('#token-credit-factor').textContent = state.tokenCreditLevel || 1;
  document.querySelector('#token-credit-level').textContent = state.tokenCreditLevel;
  document.querySelector('#token-discount-level').textContent = state.tokenDiscountLevel;
  document.querySelector('#token-royalty-level').textContent = state.tokenRoyaltyLevel;
  document.querySelector('#token-royalty-multiplier').textContent = fmt(D(10).pow(state.tokenRoyaltyLevel));
  document.querySelector('#token-singularity-level').textContent = state.tokenSingularityLevel;
  document.querySelector('#token-singularity-power').textContent = fmt(D(1.1).pow(state.tokenSingularityLevel));
  document.querySelector('#credit-vault-level').textContent = state.creditVaultLevel;
  document.querySelector('#credit-vault-multiplier').textContent = fmt(D(10).pow(state.creditVaultLevel));
  document.querySelector('#credit-core-level').textContent = state.creditCoreLevel;
  document.querySelector('#credit-core-power').textContent = fmt(D(1.1).pow(state.creditCoreLevel));
  document.querySelector('#challenge-gain-multiplier').textContent = challengeGainMultiplier();
  document.querySelector('#log-level').textContent = state.logLevel;
  document.querySelector('#exponent-level').textContent = state.exponentLevel;
  document.querySelector('#exponent-max').textContent = exponentMax();
  document.querySelector('#exponent-cap-level').textContent = state.exponentCapLevel;
  document.querySelector('#passive-token-rate').textContent = fmt(tokenIncomeRate());
  document.querySelector('#cap-level').textContent = state.capLevel;
  const powerLevelMax = powerMax();
  document.querySelector('#power-level-max').textContent = powerLevelMax;
  document.querySelector('#power-cap').textContent = powerLevelMax;
  document.querySelector('#token-tab').hidden = state.totalPrestiges < 1 && lt(state.tokens, 1) && !state.garbageUnlocked;
  const hasCredits = state.totalCreditPrestiges > 0 || gt(state.credits, 0) || state.creditEngine || state.cubeUnlocked || state.pyramidUnlocked;
  document.querySelector('#credit-tab').hidden = !hasCredits;
  document.querySelector('#skill-tab').hidden = !state.skillUnlocked;
  document.querySelector('#data-tab').hidden = state.totalDataPrestiges < 1 && lt(state.data, 1) && !state.dataLore.some(Boolean);
  document.querySelector('#spark-tab').hidden = state.sparkPrestiges < 1 && lt(state.spark, 1);
  document.querySelector('#cube-tab').hidden = !state.cubeUnlocked;
  document.querySelector('#pyramid-tab').hidden = !state.pyramidUnlocked;
  document.querySelector('#alpha-tab').hidden = !state.alphaUnlocked;
  document.querySelector('#darkmatter-tab').hidden = !state.darkMatterUnlocked;
  document.querySelector('#ascendance-tab').hidden = state.totalAscendances < 1 && lt(state.ascendance, 1);
  const gainZeroCard = document.querySelector('#upgrade-gain-zero');
  const gainZeroButton = document.querySelector('#buy-gain-zero');
  gainZeroCard.hidden = false;
  gainZeroCard.classList.remove('locked');
  document.querySelector('#gain-zero-factor').textContent = currencyGainMultiplier();
  gainZeroButton.disabled = false;
  gainZeroButton.textContent = state.gainZeroBought ? (state.gainZeroActive ? 'Active · toggle off' : 'Inactive · toggle on') : 'Free';
  document.querySelector('#cube-click-button').textContent = `+${fmt(cubeClickGain())} CC`;
  const alphaUnlock = document.querySelector('#buy-alpha-unlock');
  alphaUnlock.disabled = !state.printer || state.alphaUnlocked;
  alphaUnlock.textContent = state.alphaUnlocked ? 'Unlocked' : 'Free';
  document.querySelector('#upgrade-alpha-unlock').classList.toggle('locked', !state.printer && !state.alphaUnlocked);
  const asc1 = document.querySelector('#buy-asc-1');
  asc1.disabled = state.ascCurrencyBoost || lt(state.ascendance, 5);
  asc1.textContent = state.ascCurrencyBoost ? 'Bought' : '5 ᛥ';
  document.querySelector('#upgrade-asc-1').classList.toggle('locked', state.ascCurrencyBoost);
  const asc2Ready = state.ascCurrencyBoost && state.completedChallenges.includes('deduction2');
  const asc2 = document.querySelector('#buy-asc-2');
  asc2.disabled = !asc2Ready || state.ascCreditExponent;
  asc2.textContent = state.ascCreditExponent ? 'Bought' : 'Free';
  document.querySelector('#upgrade-asc-2').hidden = !asc2Ready && !state.ascCreditExponent;
  document.querySelector('#upgrade-asc-2').classList.toggle('locked', !asc2Ready);
  document.querySelector('#asc-cube-power').textContent = cubeClickPower();
  document.querySelector('#asc-cube-power-level').textContent = state.ascCubePowerLevel;
  const asc7 = document.querySelector('#buy-asc-7');
  asc7.disabled = !state.ascCreditExponent || state.ascTotalLevelBoost || lt(state.ascendance, '1e10');
  asc7.textContent = state.ascTotalLevelBoost ? 'Bought' : '1e10 ᛥ';
  document.querySelector('#upgrade-asc-7').hidden = !state.ascCreditExponent && !state.ascTotalLevelBoost;
  document.querySelector('#upgrade-asc-7').classList.toggle('locked', !state.ascCreditExponent);
  document.querySelector('#asc-total-level-multiplier').textContent = fmt(D(totalUpgradeLevels()).max(1));
  document.querySelector('#asc-all-currency-level').textContent = state.ascAllCurrencyLevel;
  document.querySelector('#asc-all-currency-multiplier').textContent = fmt(D(2).pow(state.ascAllCurrencyLevel));
  document.querySelector('#asc-mainline-power-level').textContent = state.ascMainlinePowerLevel;
  document.querySelector('#asc-mainline-power').textContent = fmt(D(1.3).pow(state.ascMainlinePowerLevel));
  document.querySelector('#ascendant-forge-level').textContent = state.ascendantForgeLevel;
  document.querySelector('#ascendant-forge-multiplier').textContent = fmt(D(10).pow(state.ascendantForgeLevel));
  document.querySelector('#ascendance-core-level').textContent = state.ascendanceCoreLevel;
  document.querySelector('#ascendance-core-power').textContent = fmt(D(1.05).pow(state.ascendanceCoreLevel));
  for (const [id, available, bought] of [
    ['4', state.ascCubePowerLevel > 0, state.ascCubeAutoclicker],
    ['5', state.ascCubePowerLevel > 0, state.ascCubeAscendance],
    ['6', state.ascCubePowerLevel > 0 && state.alphaUnlocked, state.ascCubeAlpha]
  ]) {
    const button = document.querySelector(`#buy-asc-${id}`);
    button.disabled = !available || bought;
    button.textContent = bought ? 'Bought' : 'Free';
    const card = document.querySelector(`#upgrade-asc-${id}`);
    card.hidden = !available && !bought;
    card.classList.toggle('locked', !available);
  }
  document.querySelector('#asc-point-discount-level').textContent = state.ascPointDiscountLevel;
  for (let i = 16; i <= 23; i += 1) {
    const level = i === 22 ? state.pointUpgrade22Level : i === 23 ? state.pointUpgrade23Level : Number(state[`pointUpgrade${i}Bought`]);
    const max = i === 22 ? 2 : i === 23 ? 30 : 1;
    const cost = highPointUpgradeCost(i);
    const button = document.querySelector(`#buy-point-${i}`);
    button.disabled = !highPointUpgradeReady(i) || level >= max || i === 23 && !state.sectionOctahedrons.length || lt(state.balance, cost);
    button.textContent = level >= max ? (i === 22 || i === 23 ? 'MAX LEVEL' : 'Bought') : i === 23 && !state.sectionOctahedrons.length ? 'No octahedrons' : `P$ ${fmt(cost)}`;
    const card = document.querySelector(`#upgrade-point-${i}`);
    card.hidden = !highPointUpgradeReady(i) && level === 0;
    card.classList.toggle('locked', !highPointUpgradeReady(i));
  }
  document.querySelector('#point-22-level').textContent = state.pointUpgrade22Level;
  document.querySelector('#point-23-level').textContent = state.pointUpgrade23Level;
  for (let i = 0; i < 3; i += 1) {
    const button = document.querySelector(`#buy-cyan-${13 + i}`);
    const level = i === 1 ? state.cyan14Level : i === 0 ? Number(state.cyan13Bought) : Number(state.cyan15Bought);
    const max = i === 1 ? 2 : 1;
    const cost = cyanUpgradeCost(i);
    button.disabled = !cyanUpgradeReady(i) || level >= max || lt(state.balance, cost);
    button.textContent = level >= max ? 'Bought' : `P$ ${fmt(cost)}`;
    const card = document.querySelector(`#upgrade-cyan-${13 + i}`);
    card.hidden = !cyanUpgradeReady(i) && level === 0;
    card.classList.toggle('locked', !cyanUpgradeReady(i));
  }
  document.querySelector('#cyan-14-level').textContent = state.cyan14Level;
  document.querySelector('#cyan-15-max').textContent = upgradeLevelMax();
  document.querySelector('.cube-target[data-target="ascendance"]').hidden = !state.ascCubeAscendance;
  document.querySelector('.cube-target[data-target="alpha"]').hidden = !state.ascCubeAlpha;
  document.querySelector('.cube-target[data-target="distance"]').hidden = !state.skillUpgradeLevels[37];
  document.querySelector('.cube-target[data-target="skill"]').hidden = !state.skillUpgradeLevels[39];
  document.querySelector('.cube-target[data-target="genTime"]').hidden = !state.skillUpgradeLevels[40];

  const printer = document.querySelector('#buy-printer');
  printer.disabled = state.printer;
  printer.textContent = state.printer ? 'Bought' : 'Free';
  const press = document.querySelector('#buy-press');
  press.disabled = !state.printer || state.press || lt(state.balance, pointCost(10));
  press.textContent = state.press ? 'Bought' : `P$ ${fmt(pointCost(10))}`;
  document.querySelector('#upgrade-press').classList.toggle('locked', !state.printer);

  const unlock = document.querySelector('#buy-unlock');
  unlock.disabled = state.tokenBoostLevel < 1 || lt(state.tokens, expansionCost()) || state.expansionUnlocked;
  unlock.textContent = state.expansionUnlocked ? 'Unlocked' : `${fmt(expansionCost())} tokens`;
  document.querySelector('#upgrade-unlock').classList.toggle('locked', state.tokenBoostLevel < 1 || state.expansionUnlocked);
  const maxBuyUnlock = document.querySelector('#buy-max-buy');
  maxBuyUnlock.disabled = !state.expansionUnlocked || state.maxBuyUnlocked || lt(state.tokens, maxBuyCost());
  maxBuyUnlock.textContent = state.maxBuyUnlocked ? 'Unlocked' : `${fmt(maxBuyCost())} tokens`;
  const maxBuyToggle = document.querySelector('#max-buy-toggle');
  maxBuyToggle.hidden = !state.maxBuyUnlocked || !['run', 'token', 'credit', 'spark', 'ascendance', 'alpha'].includes(activeTab);
  maxBuyToggle.setAttribute('aria-pressed', String(state.maxBuyActive));
  const challengeBoost = document.querySelector('#buy-credit-challenge-boost');
  challengeBoost.disabled = !state.pyramidUnlocked || state.creditChallengeBoost || lt(state.credits, 1e7);
  challengeBoost.textContent = state.creditChallengeBoost ? 'Bought' : '10M C$';
  document.querySelector('#upgrade-credit-challenge-boost').classList.toggle('locked', !state.pyramidUnlocked);
  const automationUnlock = document.querySelector('#buy-automation-unlock');
  automationUnlock.disabled = !state.creditChallengeBoost || state.automationsUnlocked || lt(state.credits, 1e8);
  automationUnlock.textContent = state.automationsUnlocked ? 'Unlocked' : '100M C$';
  document.querySelector('#upgrade-automation-unlock').classList.toggle('locked', !state.creditChallengeBoost);
  document.querySelector('#automation-upgrades').hidden = !state.automationsUnlocked;
  for (let i = 0; i < 12; i += 1) {
    const number = i + 1;
    const card = document.querySelector(`#upgrade-automation-${number}`);
    const button = document.querySelector(`#buy-automation-${number}`);
    const available = state.automationsUnlocked && automationPrerequisite(i);
    card.hidden = !available && !state.automationBought[i];
    card.classList.toggle('locked', !available && !state.automationBought[i]);
    button.disabled = state.automationBought[i] ? false : (!available || lt(state.tokens, automationCost(i)));
    button.textContent = state.automationBought[i] ? (state.automationActive[i] ? 'Active · pause' : 'Paused · resume') : `${fmt(automationCost(i))} tokens`;
    card.querySelector('.effect').textContent = state.automationBought[i] ? (state.automationActive[i] ? 'Permanent · active' : 'Permanent · paused') : 'One time';
  }
  document.querySelector('#run-upgrades').hidden = activeTab !== 'run';
  document.querySelector('#token-upgrades').hidden = activeTab !== 'token';
  document.querySelector('#credit-upgrades').hidden = activeTab !== 'credit';
  document.querySelector('#data-upgrades').hidden = activeTab !== 'data';
  document.querySelector('#spark-upgrades').hidden = activeTab !== 'spark';
  document.querySelector('#cube-panel').hidden = activeTab !== 'cube';
  document.querySelector('#pyramid-panel').hidden = activeTab !== 'pyramid';
  document.querySelector('#epsilon-upgrades').hidden = activeTab !== 'epsilon';
  document.querySelector('#skill-upgrades').hidden = activeTab !== 'skill';
  document.querySelector('#skill-balance').textContent = fmt(state.skill);
  document.querySelector('#skill-cp').textContent = fmt(state.challengePower);
  document.querySelector('#gen-time-panel').hidden = state.skillUpgradeLevels[7] === 0;
  document.querySelector('#gen-time').textContent = formatGenTime(state.genTime);
  document.querySelector('#gen-time-rate').hidden = state.skillUpgradeLevels[7] === 0;
  const fuelActive = state.skillFuelRemaining > 0;
  document.querySelector('#gen-time-rate').textContent = `GenTime gain: +${fmt(genTimeGainRate(fuelActive))} seconds per second`;
  document.querySelector('#fuel-meter-panel').hidden = state.skillUpgradeLevels[12] === 0;
  const fuelMeter = document.querySelector('#fuel-meter');
  fuelMeter.max = skillFuelDuration();
  fuelMeter.value = state.skillFuelRemaining;
  document.querySelector('#fuel-status').textContent = fuelActive
    ? `Fuel active · ${state.skillFuelRemaining.toFixed(1)}s`
    : state.skillFuelCooldown > 0 ? `Cooldown · ${formatGenTime(state.skillFuelCooldown)}` : 'Fuel ready';
  document.querySelector('#fuel-button').disabled = !state.skillUpgradeLevels[12] || fuelActive || state.skillFuelCooldown > 0;
  document.querySelector('#fuel-button').textContent = fuelActive ? 'Fuel active' : state.skillFuelCooldown > 0 ? 'Fuel cooling down' : 'Activate Fuel';
  document.querySelector('#distance-minigame').hidden = state.skillUpgradeLevels[28] === 0;
  document.querySelector('#distance-balance').textContent = formatDistance();
  const distanceStatus = distanceMilestoneStatus();
  document.querySelector('#distance-current-scale').textContent = `Current scale: ${distanceStatus.current}`;
  document.querySelector('#distance-next-scale').textContent = `Next milestone: ${distanceStatus.next}`;
  document.querySelector('#distance-travel').textContent = `Travel ×${formatDistanceMultiplier()}`;
  document.querySelector('#distance-travel').disabled = !state.skillUnlocked || !state.skillUpgradeLevels[28];
  const distanceUpgradeLevel = state.skillUpgradeLevels[29];
  const distanceUpgradeMax = skillUpgradeMax(30);
  const distanceUpgradeCostValue = distanceUpgradeCost();
  const distanceUpgradeReady = skillUpgradeReady(30);
  const distanceUpgradeMaxed = distanceUpgradeLevel >= distanceUpgradeMax;
  document.querySelector('#buy-skill-30').disabled = !state.skillUnlocked || !distanceUpgradeReady || distanceUpgradeMaxed || lt(state.distance, distanceUpgradeCostValue);
  document.querySelector('#buy-skill-30').textContent = distanceUpgradeMaxed ? 'MAX LEVEL' : formatDistanceAmount(distanceUpgradeCostValue);
  document.querySelector('#upgrade-skill-30').classList.toggle('locked', !distanceUpgradeReady);
  document.querySelector('#skill-level-30').textContent = distanceUpgradeLevel;
  document.querySelector('#skill-level-max-30').textContent = distanceUpgradeMax;
  document.querySelector('#skill-effect-30').textContent = skillUpgradeEffect(30);
  const distanceDoublingLevel = state.skillUpgradeLevels[30];
  const distanceDoublingMax = skillUpgradeMax(31);
  const distanceDoublingCost = distanceMultiplierUpgradeCost();
  const distanceDoublingReady = skillUpgradeReady(31);
  const distanceDoublingMaxed = distanceDoublingLevel >= distanceDoublingMax;
  document.querySelector('#buy-skill-31').disabled = !state.skillUnlocked || !distanceDoublingReady || distanceDoublingMaxed || lt(state.distance, distanceDoublingCost);
  document.querySelector('#buy-skill-31').textContent = distanceDoublingMaxed ? 'MAX LEVEL' : `${formatDistanceAmount(distanceDoublingCost)} · Reset Distance`;
  document.querySelector('#upgrade-skill-31').classList.toggle('locked', !distanceDoublingReady);
  document.querySelector('#skill-level-31').textContent = distanceDoublingLevel;
  document.querySelector('#skill-level-max-31').textContent = distanceDoublingMax;
  document.querySelector('#skill-effect-31').textContent = skillUpgradeEffect(31);
  for (const index of [32, 33, 34, 35, 36, 37, 38, 39, 40, 41]) {
    const level = state.skillUpgradeLevels[index - 1];
    const skillCost = distanceSkillUpgradeCost(index);
    const distanceCost = distanceSkillUpgradeDistanceCost(index);
    const genTimeCost = distanceSkillUpgradeGenTimeCost(index);
    const ready = skillUpgradeReady(index);
    const maxed = level >= skillUpgradeMax(index);
    const button = document.querySelector(`#buy-skill-${index}`);
    button.disabled = !state.skillUnlocked || !ready || maxed || lt(state.skill, skillCost) || lt(state.distance, distanceCost) || lt(state.genTime, genTimeCost);
    button.textContent = maxed ? 'MAX LEVEL' : [
      skillCost.gt(0) ? `${fmt(skillCost)} Skill` : '',
      distanceCost.gt(0) ? index === 36 ? '1e1000 Hexaverses' : index === 37 ? '1e10000 m' : index === 38 ? '1e12500 m' : index === 39 ? '1e20000 m' : formatDistanceAmount(distanceCost) : '',
      genTimeCost.gt(0) ? `${genTimeCost.div(86400)}d GenTime` : ''
    ].filter(Boolean).join(' · ');
    document.querySelector(`#upgrade-skill-${index}`).classList.toggle('locked', !ready);
    document.querySelector(`#skill-level-${index}`).textContent = level;
    document.querySelector(`#skill-level-max-${index}`).textContent = skillUpgradeMax(index);
    document.querySelector(`#skill-effect-${index}`).textContent = skillUpgradeEffect(index);
  }
  document.querySelector('#upgrade-skill-40').hidden = state.skillUpgradeLevels[38] === 0;
  document.querySelector('#upgrade-skill-41').hidden = state.skillUpgradeLevels[39] === 0;
  const dodecahedron = document.querySelector('#small-dodecahedron');
  dodecahedron.hidden = state.skillUpgradeLevels[5] === 0;
  dodecahedron.classList.toggle('hovered', smallDodecahedronHovered);
  for (let index = 1; index <= 29; index += 1) {
    const level = state.skillUpgradeLevels[index - 1];
    const max = skillUpgradeMax(index);
    const isCyan = index >= 26 && index <= 28;
    const cyanCost = isCyan ? skillCyanUpgradeCost(index) : D(0);
    const cost = isCyan ? cyanCost : skillUpgradeCost(index);
    const timeCost = index === 26 ? cyanCost : isCyan ? D(0) : skillGenTimeCost(index);
    const ready = skillUpgradeReady(index);
    const maxed = level >= max;
    const button = document.querySelector(`#buy-skill-${index}`);
    const cannotAfford = index === 26 ? lt(state.genTime, timeCost) : lt(state.skill, cost);
    button.disabled = !state.skillUnlocked || !ready || maxed || cannotAfford || !isCyan && lt(state.genTime, timeCost);
    button.textContent = maxed ? 'MAX LEVEL' : isCyan
      ? index === 26 ? `${formatGenTime(cyanCost.toNumber())} GenTime` : `${fmt(cyanCost)} Skill`
      : [cost.gt(0) ? `${fmt(cost)} Skill` : '', timeCost.gt(0) ? `${formatGenTime(timeCost.toNumber())} GenTime` : ''].filter(Boolean).join(' · ') || 'Free';
    const card = document.querySelector(`#upgrade-skill-${index}`);
    card.hidden = !state.skillUnlocked || !ready && level === 0;
    card.classList.toggle('cyan-upgrade', isCyan);
    card.classList.toggle('locked', !ready);
    document.querySelector(`#skill-level-${index}`).textContent = level;
    document.querySelector(`#skill-level-max-${index}`).textContent = Number.isFinite(max) ? max : '∞';
    document.querySelector(`#skill-effect-${index}`).textContent = skillUpgradeEffect(index);
  }
  document.querySelector('#epsilon-tab').hidden = !state.epsilonUnlocked;
  document.querySelector('#epsilon-tab').classList.toggle('active', activeTab === 'epsilon');
  document.querySelector('#skill-tab').classList.toggle('active', activeTab === 'skill');
  document.querySelector('#alpha-upgrades').hidden = activeTab !== 'alpha';
  document.querySelector('#darkmatter-upgrades').hidden = activeTab !== 'darkmatter';
  document.querySelector('#darkmatter-tab').classList.toggle('active', activeTab === 'darkmatter');
  document.querySelector('#ascendance-upgrades').hidden = activeTab !== 'ascendance';
  document.querySelector('#run-tab').classList.toggle('active', activeTab === 'run');
  document.querySelector('#token-tab').classList.toggle('active', activeTab === 'token');
  document.querySelector('#credit-tab').classList.toggle('active', activeTab === 'credit');
  document.querySelector('#cube-tab').classList.toggle('active', activeTab === 'cube');
  document.querySelector('#pyramid-tab').classList.toggle('active', activeTab === 'pyramid');
  document.querySelector('#alpha-tab').classList.toggle('active', activeTab === 'alpha');
  document.querySelector('#ascendance-tab').classList.toggle('active', activeTab === 'ascendance');
  document.querySelector('#data-tab').classList.toggle('active', activeTab === 'data');
  document.querySelector('#spark-tab').classList.toggle('active', activeTab === 'spark');
  const epsilonTrapped = state.epsilonUnlocked && !state.epsilonEscapeUnlocked;
  document.querySelector('#sections-toggle').hidden = epsilonTrapped;
  if (epsilonTrapped) document.querySelector('#upgrade-tabs').hidden = true;
  renderNPCs();
  renderCasino();
  document.querySelectorAll('#upgrade-tabs .tab').forEach(tab => {
    if (tab.classList.contains('active')) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  });
  renderSectionMenu();
  document.querySelector('#alpha-gain-amount').textContent = fmt(applyAlphaGain(1 + state.alphaBoostLevel).times(cubeMultiplier('alpha')));
  document.querySelector('#alpha-boost-level').textContent = state.alphaBoostLevel;
  const alphaBoostMax = 50 + state.alphaCapLevel * 2;
  document.querySelector('#alpha-boost-max').textContent = alphaBoostMax;
  const alphaBoost = document.querySelector('#buy-alpha-boost');
  const alphaBoostCost = alphaBoostPrice();
  alphaBoost.disabled = !state.alphaUnlocked || state.alphaBoostLevel >= alphaBoostMax || lt(state.alpha, alphaBoostCost);
  alphaBoost.textContent = state.alphaBoostLevel >= alphaBoostMax ? 'MAX LEVEL' : `${fmt(alphaBoostCost)} α`;
  document.querySelector('#upgrade-alpha-boost').classList.toggle('locked', !state.alphaUnlocked);
  document.querySelector('#upgrade-alpha-boost').hidden = state.alphaGainPurchases < 1;
  const alphaNeutral = document.querySelector('#buy-alpha-neutral');
  alphaNeutral.disabled = !state.alphaUnlocked || state.alphaBoostLevel < 1 || state.alphaNeutralBought;
  alphaNeutral.textContent = state.alphaNeutralBought ? 'Bought' : '−5 α';
  document.querySelector('#upgrade-alpha-neutral').classList.toggle('locked', !state.alphaUnlocked || state.alphaBoostLevel < 1);
  document.querySelector('#upgrade-alpha-neutral').hidden = state.alphaBoostLevel < 1 || state.alphaNeutralBought;
  const alphaCap = document.querySelector('#buy-alpha-cap');
  const alphaCapCost = alphaCapPrice();
  alphaCap.disabled = !state.alphaUnlocked || state.alphaBoostLevel < 1 || lt(state.alpha, alphaCapCost);
  alphaCap.textContent = `${fmt(alphaCapCost)} α`;
  document.querySelector('#upgrade-alpha-cap').classList.toggle('locked', !state.alphaUnlocked || state.alphaBoostLevel < 1);
  document.querySelector('#upgrade-alpha-cap').hidden = state.alphaBoostLevel < 1;
  for (const upgrade of ALPHA_SILLY_UPGRADES) {
    const bought = state[upgrade.key];
    const card = document.querySelector(`#upgrade-alpha-${upgrade.id}`);
    const button = document.querySelector(`#buy-alpha-${upgrade.id}`);
    const available = state.alphaBoostLevel > 0;
    card.hidden = !available && !bought;
    card.classList.toggle('locked', !available);
    button.disabled = !available || bought || lt(state.alpha, upgrade.cost);
    button.textContent = bought ? 'Bought' : `${fmt(upgrade.cost)} α`;
  }
  const mazeCard = document.querySelector('#upgrade-alpha-maze');
  const mazeButton = document.querySelector('#buy-alpha-maze');
  const mazeAvailable = state.alphaBouncyBallBought;
  mazeCard.hidden = !mazeAvailable && !state.alphaMazeUnlocked;
  mazeCard.classList.toggle('locked', !mazeAvailable);
  mazeButton.disabled = !mazeAvailable || state.alphaMazeUnlocked || lt(state.alpha, 1000);
  mazeButton.textContent = state.alphaMazeUnlocked ? 'Entered' : '1000 α';
  const alphaTrianButton = document.querySelector('#buy-alpha-trian');
  alphaTrianButton.disabled = !state.alphaUnlocked || state.alphaTrianBought || lt(state.alpha, '33.3e6');
  alphaTrianButton.textContent = state.alphaTrianBought ? 'Bought' : '33.3M α';
  document.querySelector('#upgrade-alpha-trian').classList.toggle('locked', !state.alphaUnlocked);
  renderAlphaMazeUpgradeList();
  document.querySelector('#alpha-maze').hidden = activeTab !== 'alpha' || !state.alphaMazeUnlocked;
  if (state.alphaMazeUnlocked && activeTab === 'alpha') renderMaze();
  const alphaButtonNamesToggle = document.querySelector('#toggle-alpha-button-names');
  alphaButtonNamesToggle.hidden = !state.alphaButtonNamesBought;
  alphaButtonNamesToggle.textContent = state.alphaButtonNamesActive ? 'Disable renaming' : 'Enable renaming';
  const alphaWobbleToggle = document.querySelector('#toggle-alpha-wobble');
  alphaWobbleToggle.hidden = !state.alphaWobbleBought;
  alphaWobbleToggle.textContent = state.alphaWobbleActive ? 'Disable wobble' : 'Enable wobble';
  const alphaHatsToggle = document.querySelector('#toggle-alpha-hats');
  alphaHatsToggle.hidden = !state.alphaHatsBought;
  alphaHatsToggle.textContent = state.alphaHatsActive ? 'Disable hats' : 'Enable hats';
  const alphaRoundedButtonsToggle = document.querySelector('#toggle-alpha-rounded-buttons');
  alphaRoundedButtonsToggle.hidden = !state.alphaRoundedButtonsBought;
  alphaRoundedButtonsToggle.textContent = state.alphaRoundedButtonsActive ? 'Disable rounded buttons' : 'Enable rounded buttons';
  updateAlphaBouncyBall(0);
  document.querySelector('#buy-alpha-joke').textContent = `${fmt(state.alpha.times(1.5).ceil().max(1))} α`;
  const alphaGenerator = document.querySelector('#buy-alpha-generator');
  alphaGenerator.disabled = !state.alphaUnlocked || state.alphaGeneratorBought || lt(state.alpha, 10);
  alphaGenerator.textContent = state.alphaGeneratorBought ? 'Bought' : '10 α';
  document.querySelector('#upgrade-alpha-generator').classList.toggle('locked', !state.alphaUnlocked || !state.alphaGeneratorBought);
  const darkMatterUnlock = document.querySelector('#buy-darkmatter-unlock');
  darkMatterUnlock.disabled = !state.alphaUnlocked || state.darkMatterUnlocked || lt(state.alpha, 1000);
  darkMatterUnlock.textContent = state.darkMatterUnlocked ? 'Unlocked' : '1000 α';
  document.querySelector('#upgrade-darkmatter-unlock').classList.toggle('locked', !state.alphaUnlocked);
  const dm1 = document.querySelector('#buy-darkmatter-1');
  dm1.disabled = !state.darkMatterUnlocked || state.darkMatter1Bought;
  dm1.textContent = state.darkMatter1Bought ? 'Bought' : 'Free';
  document.querySelector('#upgrade-darkmatter-1').classList.toggle('locked', !state.darkMatter1Bought);
  const dm2 = document.querySelector('#buy-darkmatter-2');
  dm2.disabled = !state.darkMatter1Bought || state.darkMatter2Level >= DARK_MATTER_2_MAX || lt(state.darkMatter, 2);
  dm2.textContent = state.darkMatter2Level >= DARK_MATTER_2_MAX ? 'MAX LEVEL' : '2 ⊠';
  document.querySelector('#darkmatter-2-level').textContent = state.darkMatter2Level;
  document.querySelector('#darkmatter-2-multiplier').textContent = fmt(D(2).pow(state.darkMatter2Level));
  document.querySelector('#upgrade-darkmatter-2').hidden = !state.darkMatter1Bought && state.darkMatter2Level === 0;
  document.querySelector('#upgrade-darkmatter-2').classList.toggle('locked', !state.darkMatter1Bought);
  const dm5 = document.querySelector('#buy-darkmatter-5');
  dm5.disabled = state.darkMatter2Level === 0 || lt(state.darkMatter, 100000000);
  dm5.textContent = '100M ⊠';
  document.querySelector('#darkmatter-5-level').textContent = state.darkMatter5Level;
  document.querySelector('#darkmatter-5-multiplier').textContent = fmt(D(2.5).pow(state.darkMatter5Level));
  document.querySelector('#upgrade-darkmatter-5').hidden = state.darkMatter2Level === 0 && !state.darkMatter5Level;
  document.querySelector('#upgrade-darkmatter-5').classList.toggle('locked', state.darkMatter2Level === 0);
  const dm3 = document.querySelector('#buy-darkmatter-3');
  dm3.disabled = !state.darkMatter1Bought || state.darkMatter3Bought;
  dm3.textContent = state.darkMatter3Bought ? 'Active' : 'Free';
  document.querySelector('#upgrade-darkmatter-3').hidden = !state.darkMatter1Bought && !state.darkMatter3Bought;
  document.querySelector('#upgrade-darkmatter-3').classList.toggle('locked', !state.darkMatter1Bought);
  const dm4 = document.querySelector('#buy-darkmatter-4');
  dm4.disabled = !state.darkMatter3Bought || state.darkMatter4Bought;
  dm4.textContent = state.darkMatter4Bought ? 'Bought' : 'Free';
  document.querySelector('#upgrade-darkmatter-4').hidden = !state.darkMatter3Bought && !state.darkMatter4Bought;
  document.querySelector('#upgrade-darkmatter-4').classList.toggle('locked', !state.darkMatter3Bought);
  document.querySelector('#darkmatter-coin-boost').textContent = fmt(state.darkMatterCoinBoost);
  document.querySelector('#darkmatter-flip-duration').textContent = state.darkMatterFlipDuration;
  document.querySelectorAll('[data-epsilon-threats]').forEach(marker => {
    const upgrade = Number(marker.dataset.epsilonThreats);
    const threats = state.epsilonOctahedrons.map((position, index) => ({ position, index })).filter(octahedron => octahedron.position === upgrade);
    marker.innerHTML = threats.map(({ index }) => `<span class="epsilon-octahedron${index === 1 ? ' dim' : ''}" aria-hidden="true"></span>`).join('');
    marker.setAttribute('aria-label', threats.length ? `${threats.length} octahedron${threats.length === 1 ? '' : 's'} targeting upgrade ${upgrade}ε` : '');
  });
  syncSectionOctahedrons();
  renderSectionOctahedrons();
  for (let index = 1; index <= 9; index += 1) {
    const level = epsilonUpgradeLevel(index);
    const cost = epsilonUpgradeCost(index);
    const maxed = level >= EPSILON_UPGRADE_MAX[index];
    const ready = epsilonUpgradeReady(index);
    const button = document.querySelector(`#buy-epsilon-${index}`);
    button.disabled = !state.epsilonUnlocked || !ready || maxed || lt(state.epsilon, cost);
    button.textContent = maxed ? (index === 1 || index === 9 ? 'Bought' : 'MAX LEVEL') : cost.eq(0) ? 'Free' : `${fmt(cost)} ε`;
    const card = document.querySelector(`#upgrade-epsilon-${index}`);
    card.hidden = !ready && level === 0;
    card.classList.toggle('locked', !ready);
    if (index >= 2 && index <= 4 || index === 7 || index === 8) document.querySelector(`#epsilon-level-${index}`).textContent = level;
  }
  const showUpgrade = (id, available) => { document.querySelector(`#upgrade-${id}`).hidden = !available; };
  showUpgrade('press', state.printer || state.press);
  showUpgrade('multiplier', state.press || state.multiplierLevel > 0);
  showUpgrade('income', state.press || state.incomeLevel > 0);
  showUpgrade('power', state.multiplierLevel > 0 || state.powerLevel > 0);
  showUpgrade('click', state.incomeLevel > 0 || state.clickLevel > 0);
  showUpgrade('log', state.expansionUnlocked || state.logLevel > 0);
  showUpgrade('exponent', state.expansionUnlocked || state.exponentLevel > 0);
  showUpgrade('cap', state.expansionUnlocked || state.capLevel > 0);
  showUpgrade('exponent-cap', levelUpgrades.run['exponent-cap'].ready() || state.exponentCapLevel > 0);
  showUpgrade('alpha-unlock', state.printer || state.alphaUnlocked);
  showUpgrade('alpha-gain', state.alphaUnlocked);
  showUpgrade('alpha-boost', state.alphaUnlocked && state.alphaGainPurchases > 0);
  showUpgrade('alpha-neutral', state.alphaUnlocked && state.alphaBoostLevel > 0);
  showUpgrade('alpha-cap', state.alphaUnlocked && state.alphaBoostLevel > 0);
  showUpgrade('alpha-joke', state.alphaUnlocked);
  showUpgrade('point-discount', state.ascCreditExponent || state.ascPointDiscountLevel > 0);
  showUpgrade('cyan-13', state.automationsUnlocked || state.cyan13Bought);
  showUpgrade('cyan-14', state.pyramidUnlocked || state.cyan14Level > 0);
  showUpgrade('cyan-15', true);
  showUpgrade('alpha-generator', state.alphaUnlocked);
  showUpgrade('darkmatter-unlock', state.alphaUnlocked && !state.darkMatterUnlocked);
  showUpgrade('discount', state.tokenMultiplierLevel > 0 || state.discountLevel > 0);
  showUpgrade('token-boost', state.tokenMultiplierLevel > 0 || state.tokenBoostLevel > 0);
  showUpgrade('unlock', state.tokenBoostLevel > 0 || state.expansionUnlocked);
  showUpgrade('max-buy', state.expansionUnlocked);
  showUpgrade('credit-power', state.expansionUnlocked || state.tokenCreditLevel > 0);
  showUpgrade('token-discount', state.tokenCreditLevel > 0 || state.tokenDiscountLevel > 0);
  showUpgrade('credit-exponent', state.creditEngine || state.creditExponentLevel > 0);
  showUpgrade('credit-cost', state.creditEngine || state.heavyMint);
  showUpgrade('passive-tokens', state.creditExponentLevel > 0 || state.passiveTokens);
  showUpgrade('credit-challenge-boost', state.pyramidUnlocked || state.creditChallengeBoost);
  showUpgrade('automation-unlock', state.creditChallengeBoost || state.automationsUnlocked);
  document.querySelector('#pyramid-status').textContent = state.activeChallenge ? `${challengeNames[state.activeChallenge]} active` : 'Choose a challenge';
  const pyramidTimer = document.querySelector('#pyramid-timer');
  pyramidTimer.hidden = !state.activeChallenge || !challengeDuration(state.activeChallenge);
  pyramidTimer.textContent = pyramidTimer.hidden ? '' : `${Math.max(0, Math.ceil((state.challengeEndsAt - Date.now()) / 1000))}s`;
  document.querySelectorAll('.challenge button').forEach(button => { const done = state.completedChallenges.includes(button.dataset.challenge); button.disabled = !state.pyramidUnlocked || !!state.activeChallenge || done; button.textContent = done ? 'Complete' : state.activeChallenge === button.dataset.challenge ? 'Active' : 'Start'; });

  const creditMultiplierButton = document.querySelector('#buy-credit-multiplier');
  creditMultiplierButton.disabled = lt(state.credits, 1) || state.creditEngine;
  creditMultiplierButton.textContent = state.creditEngine ? 'Bought' : '1 C$';
  document.querySelector('#credit-exponent-level').textContent = state.creditExponentLevel;
  const heavyMint = document.querySelector('#buy-credit-cost');
  heavyMint.disabled = !state.creditEngine || state.heavyMint || lt(state.credits, 5);
  heavyMint.textContent = state.heavyMint ? 'Bought' : '5 C$';
  document.querySelector('#upgrade-credit-cost').classList.toggle('locked', !state.creditEngine);
  const cubeUnlock = document.querySelector('#buy-cube-unlock');
  cubeUnlock.disabled = state.cubeUnlocked || lt(state.credits, 10);
  cubeUnlock.textContent = state.cubeUnlocked ? 'Unlocked' : '10 C$';
  const freeRun = document.querySelector('#buy-free-run');
  freeRun.disabled = state.freeRunUpgrades || lt(state.credits, 100);
  freeRun.textContent = state.freeRunUpgrades ? 'Bought' : '100 C$';
  const passiveTokens = document.querySelector('#buy-passive-tokens');
  passiveTokens.disabled = !state.creditExponentLevel || state.passiveTokens || lt(state.credits, 10000);
  passiveTokens.textContent = state.passiveTokens ? 'Bought' : '10K C$';
  document.querySelector('#upgrade-passive-tokens').classList.toggle('locked', !state.creditExponentLevel);
  const pyramidUnlock = document.querySelector('#buy-pyramid-unlock');
  pyramidUnlock.disabled = state.pyramidUnlocked || lt(state.credits, 1e6);
  pyramidUnlock.textContent = state.pyramidUnlocked ? 'Unlocked' : '1M C$';
  for (let i = 0; i < dataUpgradeInfo.length; i += 1) {
    const info = dataUpgradeInfo[i];
    const bought = state.dataLore[i];
    const currencyValue = info.currency === 'points' ? state.balance : state[info.currency];
    const costAmount = info.currency === 'points' ? pointCost(info.amount) : info.amount;
    const extraCost = info.currency === 'points' ? `P$ ${fmt(costAmount)}` : info.currency === 'tokens' ? `${fmt(info.amount)} tokens` : info.currency === 'credits' ? `${fmt(info.amount)} C$` : '';
    const button = document.querySelector(`#buy-data-${i + 1}`);
    button.disabled = bought || lt(state.data, info.cost) || (info.amount && lt(currencyValue, costAmount));
    button.textContent = bought ? 'Archived' : `${info.cost} 𝔻${extraCost ? ` · ${extraCost}` : ''}`;
    document.querySelector(`#data-lore-${i + 1}`).textContent = info.lore;
    document.querySelector(`#data-lore-${i + 1}`).hidden = !bought;
    document.querySelector(`#upgrade-data-${i + 1}`).querySelector('p').hidden = bought;
  }

  document.querySelector('#cube-level').textContent = fmt(state.cubeLevel);
  document.querySelector('#cube-face-level').textContent = fmt(state.cubeLevel);
  document.querySelector('#cube-clicks').textContent = fmt(state.cubeClicks);
  document.querySelector('#cube-next').textContent = `${fmt(cubeClicksToNext())} CC to next level`;
  const cubeTargetName = state.cubeTarget[0].toUpperCase() + state.cubeTarget.slice(1);
  document.querySelector('#cube-target-name').textContent = cubeTargetName;
  document.querySelector('#cube-multiplier').textContent = fmt(cubeMultiplier(state.cubeTarget));
  document.querySelectorAll('.cube-target').forEach(button => button.classList.toggle('active', button.dataset.target === state.cubeTarget));

  const prestige = document.querySelector('#prestige-button');
  prestige.disabled = lt(state.balance, goal);
  document.querySelector('#prestige-button-label').textContent = gte(state.balance, goal) ? `Prestige · +${fmt(tokenReward())} tokens` : `P$ ${fmt(goal)} to prestige`;
  const creditPrestige = document.querySelector('#credit-prestige-button');
  const creditsEarned = state.activeChallenge ? D(0) : creditPrestigeReward();
  creditPrestige.disabled = lt(state.tokens, '1e33');
  document.querySelector('#credit-prestige-label').textContent = gte(state.tokens, '1e33') ? (state.activeChallenge ? 'Finish challenge · No credits' : `Credit prestige · +${fmt(creditsEarned)} C$`) : '1De tokens for 1 C$';
  const skillPrestige = document.querySelector('#skill-prestige-button');
  const skillPrestigeReady = !state.activeChallenge && gte(state.credits, SKILL_PRESTIGE_COST);
  skillPrestige.disabled = !skillPrestigeReady;
  document.querySelector('#skill-prestige-label').textContent = skillPrestigeReady
    ? 'Unlock Skill · +0.01 Skill · resets Credits and lower layers'
    : state.activeChallenge ? 'Finish challenge before Skill reset' : '1e1000 C$ to unlock Skill · +0.01 Skill · resets Credits';
  const dataPrestige = document.querySelector('#data-prestige-button');
  const dataCost = pointCost(DATA_PRESTIGE_COST);
  dataPrestige.disabled = lt(state.balance, dataCost);
  document.querySelector('#data-prestige-label').textContent = gte(state.balance, dataCost) ? `Data reset · +${fmt(dataReward(dataCost))} 𝔻 · resets P$ only` : `P$ ${fmt(dataCost)} for 1 𝔻 · resets P$ only`;
  for (let i = 1; i <= 3; i += 1) {
    document.querySelector(`#spark-${i}-level`).textContent = state[`sparkUpgrade${i}Level`];
  }
  renderLevelUpgrades();
  const sparkCost = sparkPrestigeCost();
  const sparkEarned = sparkReward(state.balance);
  const sparkPrestige = document.querySelector('#spark-prestige-button');
  sparkPrestige.disabled = lt(state.balance, sparkCost);
  document.querySelector('#spark-prestige-label').textContent = gte(state.balance, sparkCost) ? `Spark reset · +${fmt(sparkEarned)} ⊹ · resets P$ only` : `P$ ${fmt(sparkCost)} for Spark ⊹ · resets P$ only`;
  const tokenAscendanceEarned = tokenAscendanceReward();
  document.querySelector('#token-ascendance-button').disabled = lt(tokenAscendanceEarned, 1);
  document.querySelector('#token-ascendance-label').textContent = gte(tokenAscendanceEarned, 1)
    ? `Tokens → Ascendance · +${fmt(tokenAscendanceEarned)} ᛥ`
    : 'Tokens → Ascendance · need enough for 1 ᛥ';
  const ascendanceCost = D('1e250');
  const ascendanceEarned = state.credits.div(ascendanceCost).floor();
  const ascendancePrestige = document.querySelector('#ascendance-prestige-button');
  ascendancePrestige.disabled = lt(state.credits, ascendanceCost);
  if (state.expedition) {
    for (const id of ['data-prestige-button', 'spark-prestige-button', 'ascendance-prestige-button', 'token-ascendance-button']) document.getElementById(id).disabled = true;
    creditPrestige.disabled = !state.expedition.room || lt(state.tokens, expeditionGoal());
    document.getElementById('credit-prestige-label').textContent = state.expedition.room ? `Clear room · ${fmt(expeditionGoal())} tokens · No credits` : 'Choose the next route or bank treasure';
  }
  document.querySelector('#ascendance-prestige-label').textContent = gte(state.credits, ascendanceCost) ? `Ascend · +${fmt(ascendanceGain(ascendanceEarned))} ᛥ` : 'C$ 1e250 for 1 ᛥ';
  applyAlphaButtonNames();
}

for (const [tab, upgrades] of Object.entries(levelUpgrades)) {
  const currency = upgradeCurrencies[tab];
  for (const [id, upgrade] of Object.entries(upgrades)) {
    document.querySelector(`#buy-${id}`).addEventListener('click', () => {
      if (upgrade.ready && !upgrade.ready()) return;
      const { count, balance } = levelPurchase(upgrade, state[currency], state.maxBuyUnlocked && state.maxBuyActive);
      if (!count) return;
      state[upgrade.key] += count;
      state[currency] = balance;
      toast(count === 1 ? upgrade.message : `Bought ${count} levels`);
      render(); save();
    });
  }
}

document.addEventListener('click', event => {
  const button = event.target?.closest?.('button[id^="buy-"], button[data-die-upgrade]');
  const card = button?.closest('[id^="upgrade-"]');
  const currency = card && state.sectionOctahedrons.includes(card.id) ? sectionUpgradeCurrency(card) : null;
  if (currency) sectionOctahedronHits.set(event, currency);
}, true);
document.addEventListener('click', event => {
  const currency = sectionOctahedronHits.get(event);
  if (!currency) return;
  state[currency] = CURRENCY_KEYS.includes(currency) ? D(0) : 0;
  const names = { balance: 'P$', tokens: 'tokens', credits: 'C$', data: '𝔻', spark: '⊹', cubeClicks: 'CC', alpha: 'α', darkMatter: '⊠', ascendance: 'ᛥ', epsilon: 'ε', skill: 'Skill', fishPoints: '🐟', dieShards: 'shards' };
  toast(`Octahedron hit · ${names[currency] || currency} reset to 0`);
  render(); save();
});
setupAutomationCards();
for (let i = 0; i < 12; i += 1) {
  const index = i;
  document.querySelector(`#buy-automation-${index + 1}`).addEventListener('click', () => {
    const cost = automationCost(index);
    if (state.automationBought[index]) {
      state.automationActive[index] = !state.automationActive[index];
      toast(`Automation ${index + 1} ${state.automationActive[index] ? 'resumed' : 'paused'}`);
      render(); save();
      return;
    }
    if (!state.automationsUnlocked || !automationPrerequisite(index) || lt(state.tokens, cost)) return;
    state.tokens = minus(state.tokens, cost);
    state.automationBought[index] = true;
    state.automationActive[index] = true;
    toast(`Automation ${index + 1} bought`);
    render(); save();
  });
}
document.querySelector('#buy-credit-challenge-boost').addEventListener('click', () => {
  if (!state.pyramidUnlocked || state.creditChallengeBoost || lt(state.credits, 1e7)) return;
  state.credits = minus(state.credits, 1e7); state.creditChallengeBoost = true;
  toast('Pyramid mastery bought'); render(); save();
});
document.querySelector('#buy-asc-1').addEventListener('click', () => {
  if (state.ascCurrencyBoost || lt(state.ascendance, 5)) return;
  state.ascendance = minus(state.ascendance, 5);
  state.ascCurrencyBoost = true;
  toast('All lower currency gains ×100');
  render(); save();
});
document.querySelector('#buy-asc-2').addEventListener('click', () => {
  if (!state.ascCurrencyBoost || !state.completedChallenges.includes('deduction2') || state.ascCreditExponent) return;
  state.ascCreditExponent = true;
  toast('Credit gains raised to 1.5');
  render(); save();
});
document.querySelector('#buy-asc-4').addEventListener('click', () => {
  if (!state.ascCubePowerLevel || state.ascCubeAutoclicker) return;
  state.ascCubeAutoclicker = true;
  toast('Cube autoclicker unlocked');
  render(); save();
});
document.querySelector('#buy-asc-5').addEventListener('click', () => {
  if (!state.ascCubePowerLevel || state.ascCubeAscendance) return;
  state.ascCubeAscendance = true;
  toast('Cube can now affect ᛥ');
  render(); save();
});
document.querySelector('#buy-asc-6').addEventListener('click', () => {
  if (!state.ascCubePowerLevel || !state.alphaUnlocked || state.ascCubeAlpha) return;
  state.ascCubeAlpha = true;
  toast('Cube can now affect α');
  render(); save();
});
document.querySelector('#buy-asc-7').addEventListener('click', () => {
  if (!state.ascCreditExponent || state.ascTotalLevelBoost || lt(state.ascendance, '1e10')) return;
  state.ascendance = minus(state.ascendance, '1e10'); state.ascTotalLevelBoost = true;
  toast('P$ gain linked to upgrade levels'); render(); save();
});
document.querySelector('#buy-automation-unlock').addEventListener('click', () => {
  if (!state.creditChallengeBoost || state.automationsUnlocked) return;
  if (!state.cyan13Bought) { if (lt(state.credits, 1e8)) return; state.credits = minus(state.credits, 1e8); }
  state.automationsUnlocked = true;
  toast(state.cyan13Bought ? 'Automations unlocked for free' : 'Automations unlocked'); render(); save();
});
for (let upgradeNumber = 16; upgradeNumber <= 23; upgradeNumber += 1) {
  document.querySelector(`#buy-point-${upgradeNumber}`).addEventListener('click', () => {
    const cost = highPointUpgradeCost(upgradeNumber);
    const level = upgradeNumber === 22 ? state.pointUpgrade22Level : upgradeNumber === 23 ? state.pointUpgrade23Level : Number(state[`pointUpgrade${upgradeNumber}Bought`]);
    const max = upgradeNumber === 22 ? 2 : upgradeNumber === 23 ? 30 : 1;
    if (!highPointUpgradeReady(upgradeNumber) || level >= max || upgradeNumber === 23 && !state.sectionOctahedrons.length || lt(state.balance, cost)) return;
    purchase(cost, () => {
      if (upgradeNumber === 22) {
        state.pointUpgrade22Level += 1;
        syncSectionOctahedrons();
      } else if (upgradeNumber === 23) {
        state.pointUpgrade23Level += 1;
        syncSectionOctahedrons();
      } else state[`pointUpgrade${upgradeNumber}Bought`] = true;
    }, upgradeNumber === 22 ? `Upgrade 22 level ${state.pointUpgrade22Level + 1} bought · 15 octahedrons released`
      : upgradeNumber === 23 ? `Upgrade 23 level ${state.pointUpgrade23Level + 1} bought · one octahedron removed`
        : `Upgrade ${upgradeNumber} bought`);
    save();
  });
}
for (let i = 0; i < 3; i += 1) document.querySelector(`#buy-cyan-${13 + i}`).addEventListener('click', () => buyCyanUpgrade(i));
for (let i = 0; i < dataUpgradeInfo.length; i += 1) {
  const index = i;
  document.querySelector(`#buy-data-${index + 1}`).addEventListener('click', () => {
    const info = dataUpgradeInfo[index];
    const currencyValue = info.currency === 'points' ? state.balance : state[info.currency];
    const amount = info.currency === 'points' ? pointCost(info.amount) : info.amount;
    if (state.dataLore[index] || lt(state.data, info.cost) || (info.amount && lt(currencyValue, amount))) return;
    state.data = minus(state.data, info.cost);
    if (info.amount) {
      if (info.currency === 'points') state.balance = minus(state.balance, amount);
      else if (info.currency === 'alpha') changeAlpha(D(amount).neg());
      else state[info.currency] = minus(state[info.currency], amount);
    }
    state.dataLore[index] = true;
    toast(`Data archive ${index + 1} uncovered`);
    render(); save();
  });
}
document.querySelector('#buy-casino').addEventListener('click', () => {
  if (!state.alphaUnlocked || state.casinoUnlocked || lt(state.alpha, CASINO_UNLOCK_COST)) return;
  changeAlpha(CASINO_UNLOCK_COST.neg());
  state.casinoUnlocked = true;
  toast('Alpha Casino unlocked');
  render(); save();
});
document.querySelector('#casino-stake').addEventListener('input', renderCasino);
document.querySelector('#roulette-spin').addEventListener('click', spinRoulette);
document.querySelector('#blackjack-deal').addEventListener('click', dealBlackjack);
for (const action of ['hit','stand']) document.querySelector(`#blackjack-${action}`).addEventListener('click', () => playBlackjack(action));
document.querySelector('#american-roulette').addEventListener('change', event => { state.americanRoulette = event.target.checked; render(); save(); });
document.querySelector('#buy-alpha-unlock').addEventListener('click', () => { if (!state.printer || state.alphaUnlocked) return; state.alphaUnlocked = true; toast('Alpha upgrades unlocked'); render(); save(); });
document.querySelector('#buy-alpha-gain').addEventListener('click', () => { if (!state.alphaUnlocked) return; const gain = applyAlphaGain(1 + state.alphaBoostLevel).times(cubeMultiplier('alpha')); state.alphaGainPurchases += 1; changeAlpha(gain); toast(`+${fmt(gain)} α`); render(); save(); });
document.querySelector('#buy-alpha-generator').addEventListener('click', () => { if (!state.alphaUnlocked || state.alphaGeneratorBought || lt(state.alpha, 10)) return; changeAlpha(-10); state.alphaGeneratorBought = true; toast('Alpha generator started'); render(); save(); });
document.querySelector('#buy-alpha-boost').addEventListener('click', () => { const cost = alphaBoostPrice(); if (!state.alphaUnlocked || state.alphaBoostLevel >= 50 || lt(state.alpha, cost)) return; changeAlpha(cost.neg()); state.alphaBoostLevel += 1; toast('Alpha gain increased'); render(); save(); });
document.querySelector('#buy-alpha-neutral').addEventListener('click', () => { if (!state.alphaUnlocked || state.alphaBoostLevel < 1 || state.alphaNeutralBought) return; const gain = applyAlphaGain(5).times(cubeMultiplier('alpha')); changeAlpha(gain); state.alphaNeutralBought = true; toast(`+${fmt(gain)} α · Neutral multiplier bought`); render(); save(); });
document.querySelector('#buy-alpha-cap').addEventListener('click', () => { const cost = alphaCapPrice(); if (!state.alphaUnlocked || state.alphaBoostLevel < 1 || lt(state.alpha, cost)) return; changeAlpha(cost.neg()); state.alphaCapLevel += 1; toast('2α max level increased by 2'); render(); save(); });
document.querySelector('#buy-alpha-trian').addEventListener('click', () => { if (!state.alphaUnlocked || state.alphaTrianBought || lt(state.alpha, '33.3e6')) return; changeAlpha(D('33.3e6').neg()); state.alphaTrianBought = true; toast('Trian mode unlocked'); render(); save(); });
document.querySelector('#buy-alpha-maze').addEventListener('click', () => {
  if (!state.alphaUnlocked || !state.alphaBouncyBallBought || state.alphaMazeUnlocked || lt(state.alpha, 1000)) return;
  changeAlpha(D(-1000));
  state.alphaMazeUnlocked = true;
  state.alphaMazeX = 1;
  state.alphaMazeY = 1;
  state.alphaMazeSeen = [32];
  toast('The hallway is behind you');
  render(); save();
});
document.querySelector('#alpha-maze-reset').addEventListener('click', () => {
  state.alphaMazeX = 1;
  state.alphaMazeY = 1;
  renderMaze();
  save();
});
document.querySelectorAll('[data-maze-direction]').forEach(button => button.addEventListener('click', () => {
  const direction = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[button.dataset.mazeDirection];
  moveAlphaMaze(...direction);
}));
document.addEventListener('keydown', event => {
  if (!state.alphaMazeUnlocked || activeTab !== 'alpha') return;
  const directions = { w: [0, -1], ArrowUp: [0, -1], s: [0, 1], ArrowDown: [0, 1], a: [-1, 0], ArrowLeft: [-1, 0], d: [1, 0], ArrowRight: [1, 0] };
  if (!directions[event.key]) return;
  event.preventDefault();
  moveAlphaMaze(...directions[event.key]);
});
for (const upgrade of ALPHA_SILLY_UPGRADES) {
  document.querySelector(`#buy-alpha-${upgrade.id}`).addEventListener('click', () => {
    if (!state.alphaUnlocked || !state.alphaBoostLevel || state[upgrade.key] || lt(state.alpha, upgrade.cost)) return;
    changeAlpha(D(upgrade.cost).neg());
    state[upgrade.key] = true;
    if (upgrade.key === 'alphaButtonNamesBought') state.alphaButtonNamesActive = true;
    if (upgrade.key === 'alphaWobbleBought') state.alphaWobbleActive = true;
    if (upgrade.key === 'alphaHatsBought') state.alphaHatsActive = true;
    if (upgrade.key === 'alphaRoundedButtonsBought') state.alphaRoundedButtonsActive = true;
    if (upgrade.key === 'alphaBouncyBallBought') alphaBall.initialized = false;
    toast(`Alpha upgrade bought · ${upgrade.id}`);
    render(); save();
  });
}
for (let index = 0; index < BALL_UPGRADE_COSTS.length; index += 1) {
  const number = index + 1;
  document.querySelector(`#buy-ball-${number}`).addEventListener('click', () => {
    const level = index === 1 ? state.ballPointGainLevel : 0;
    const maxed = index === 0 ? state.ballPointGainBought : index === 1 ? level >= 10 : Boolean(state[BALL_UPGRADE_KEYS[number]]);
    const ready = ballUpgradeReady(index);
    const cost = index === 1 ? D(20 * (level + 1)) : D(BALL_UPGRADE_COSTS[index]);
    if (!state.alphaBouncyBallBought || !ready || maxed || lt(state.ballPoints, cost)) return;
    state.ballPoints = minus(state.ballPoints, cost);
    if (index === 0) state.ballPointGainBought = true;
    else if (index === 1) state.ballPointGainLevel += 1;
    else state[BALL_UPGRADE_KEYS[number]] = true;
    toast(`Ball upgrade ${number}αb bought`);
    render(); save();
  });
}
document.querySelector('#ball-customization-options').addEventListener('click', event => {
  const button = event.target.closest('[data-ball-option]');
  if (!button || !state.ballCustomizationBought) return;
  const option = button.dataset.ballOption;
  const optionKeys = { poison: 'ballPoisonBought', homing: 'ballHomingBought', twins: 'ballTwinsBought', speedy: 'ballSpeedyBought' };
  if (!state[optionKeys[option]]) return;
  if (ballOptionActive(option)) state.ballCustomization = state.ballCustomization.filter(selected => selected !== option);
  else {
    const slots = state.ballDualCustomizationBought ? 2 : 1;
    if (state.ballCustomization.length >= slots) {
      toast(`Only ${slots} customization option${slots === 1 ? '' : 's'} allowed`);
      return;
    }
    state.ballCustomization = [...state.ballCustomization, option];
  }
  render(); save();
});
document.querySelector('#toggle-alpha-button-names').addEventListener('click', () => {
  if (!state.alphaButtonNamesBought) return;
  state.alphaButtonNamesActive = !state.alphaButtonNamesActive;
  toast(state.alphaButtonNamesActive ? 'Button renaming enabled' : 'Button renaming disabled');
  render(); save();
});
document.querySelector('#toggle-alpha-wobble').addEventListener('click', () => {
  if (!state.alphaWobbleBought) return;
  state.alphaWobbleActive = !state.alphaWobbleActive;
  toast(state.alphaWobbleActive ? 'Upgrade wobble enabled' : 'Upgrade wobble disabled');
  render(); save();
});
document.querySelector('#toggle-alpha-hats').addEventListener('click', () => {
  if (!state.alphaHatsBought) return;
  state.alphaHatsActive = !state.alphaHatsActive;
  toast(state.alphaHatsActive ? 'Hats enabled' : 'Hats disabled');
  render(); save();
});
document.querySelector('#toggle-alpha-rounded-buttons').addEventListener('click', () => {
  if (!state.alphaRoundedButtonsBought) return;
  state.alphaRoundedButtonsActive = !state.alphaRoundedButtonsActive;
  toast(state.alphaRoundedButtonsActive ? 'Rounded buttons enabled' : 'Rounded buttons disabled');
  render(); save();
});
document.querySelector('#buy-fishing').addEventListener('click', () => {
  if (!state.alphaUnlocked || state.fishingUnlocked || lt(state.alpha, FISHING_COST)) return;
  changeAlpha(D(FISHING_COST).neg());
  state.fishingUnlocked = true;
  render();
  save();
});
document.querySelector('#fishing-action').addEventListener('click', () => {
  if (!state.alphaUnlocked || !state.fishingUnlocked || state.gainZeroActive) return;
  const now = performance.now();
  const phase = fishingPhase(now);
  if (phase === 'idle') {
    fishingBiteAt = now + 1500 + Math.random() * 2000;
    fishingRedFish = Boolean(state.redFishLevel) && Math.random() < 0.2;
    const goldChance = state.redFishLevel ? state.fishGoldenLevel * 0.1 : 0;
    fishingGoldFish = goldChance > 0 && Math.random() < goldChance;
    if (fishingGoldFish) fishingRedFish = false;
  } else {
    fishingBiteAt = null;
    if (phase === 'bite') {
      let extra = 0;
      if (kirbyAvailable() && state.kirbyAbility === 'fisher' && (Date.now() >= state.kirbyNapUntil || Date.now() < state.kirbyBurstUntil)) {
        state.kirbyCatches += 1;
        if (state.kirbyCatches >= (Date.now() < state.kirbyBurstUntil ? 3 : 5)) { extra = 1; state.kirbyCatches = 0; }
      }
      const reward = (1 + extra)
        * (1 + state.fishGainLevel)
        * (1 + state.fishSchoolLevel * 0.25)
        * (fishingGoldFish ? 5 : fishingRedFish ? 1.5 : 1);
      state.fishPoints = plus(state.fishPoints, reward);
      fishingResult = `${fishingGoldFish ? 'Golden Fish' : fishingRedFish ? 'Red Fish' : 'Fish'} caught! +${fmt(reward)} 🐟`;
      save();
    } else {
      fishingResult = phase === 'waiting' ? 'Too early. The fish got away.' : 'Too late. The fish got away.';
    }
  }
  renderFishing();
});
document.querySelector('#buy-gain-zero').addEventListener('click', () => {
  if (!state.gainZeroActive) clampUpgradeLevels();
  if (!state.gainZeroBought) {
    state.gainZeroBought = true;
    state.gainZeroActive = true;
    state.balance = D(1);
    resetUpgradePrices();
    toast('All currency gain set to ×0');
  } else {
    if (state.gainZeroActive) {
      restoreCurrencyGain();
      return;
    }
    state.gainZeroActive = true;
    toast('All currency gain set to ×0');
  }
  render(); save();
});
document.querySelector('#buy-printer').addEventListener('click', () => {
  if (state.printer) return;
  state.printer = true;
  toast('Upgrade 1 bought');
  render();
});
document.querySelector('#buy-press').addEventListener('click', () => {
  if (state.press || !state.printer) return;
  purchase(pointCost(10), () => { state.press = true; }, 'Upgrade 2 bought');
});
document.querySelector('#buy-unlock').addEventListener('click', () => {
  const cost = expansionCost();
  if (state.tokenBoostLevel < 1 || lt(state.tokens, cost) || state.expansionUnlocked) return;
  state.tokens = minus(state.tokens, cost);
  state.expansionUnlocked = true;
  toast('New P$ upgrades unlocked');
  render();
});
document.querySelector('#buy-max-buy').addEventListener('click', () => {
  const cost = maxBuyCost();
  if (!state.expansionUnlocked || state.maxBuyUnlocked || lt(state.tokens, cost)) return;
  state.tokens = minus(state.tokens, cost);
  state.maxBuyUnlocked = true;
  toast('Max Buy unlocked'); render(); save();
});
document.querySelector('#max-buy-toggle').addEventListener('click', () => {
  if (!state.maxBuyUnlocked) return;
  state.maxBuyActive = !state.maxBuyActive;
  toast(state.maxBuyActive ? 'Max Buy on' : 'Max Buy off'); render(); save();
});
document.querySelector('#sections-toggle').addEventListener('click', () => {
  if (state.epsilonUnlocked && !state.epsilonEscapeUnlocked) return;
  const tabs = document.querySelector('#upgrade-tabs');
  activeSectionCategory = '';
  tabs.hidden = !tabs.hidden;
  renderSectionMenu();
  document.querySelector('#sections-toggle').setAttribute('aria-expanded', String(!tabs.hidden));
});
function renderNPCs() {
  const panel = document.getElementById('npc-panel');
  panel.hidden = activeTab !== 'npc';
  document.getElementById('npc-tab').classList.toggle('active', activeTab === 'npc');
  document.getElementById('traveler-card').hidden = panel.hidden || !travelerAppears;
  if (panel.hidden) return;
  const bonds = ['New acquaintance', 'Familiar face', 'Trusted friend', 'Close friend'];
  const markup = NPCS.map((npc, i) => {
    const progress = state.npcProgress[i];
    if (!npc.unlocked() && progress === 0) return `<article class="upgrade"><div><h3>${npc.name} · ${npc.role}</h3><p>${npc.arrival}</p></div></article>`;
    const quest = npc.quests[progress];
    const talks = state.npcTalks[i];
    const dialogue = talks ? npc.lines[(talks - 1) % npc.lines.length] : 'Someone new to talk to. Say hello.';
    return `<article class="upgrade npc-card"><div><h3>${npc.name} · ${npc.role}</h3><p class="effect">${bonds[progress]} · ${progress}/3 requests completed</p><blockquote>${dialogue}</blockquote>${progress ? `<p>${npc.quests[progress - 1][2]}</p>` : ''}<p>${quest ? `Request: ${quest[0]}. Reward: ${bonds[progress + 1]}.` : 'All requests complete. You are always welcome to stop by for a conversation.'}</p><button type="button" data-npc-talk="${i}">Talk to ${npc.name}</button> ${quest ? `<button type="button" data-npc-quest="${i}" ${quest[1]() ? '' : 'disabled'}>Complete request</button>` : ''}</div></article>`;
  }).join('');
  // Keep NPC buttons attached while the game ticks so clicks and focus survive.
  if (markup !== npcListMarkup) {
    document.getElementById('npc-list').innerHTML = markup;
    npcListMarkup = markup;
  }
}
document.getElementById('npc-list').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const talking = button.hasAttribute('data-npc-talk');
  const i = Number(talking ? button.dataset.npcTalk : button.dataset.npcQuest);
  const npc = NPCS[i];
  if (!npc || (!npc.unlocked() && state.npcProgress[i] === 0)) return;
  if (talking) state.npcTalks[i] = state.npcTalks[i] % 999999 + 1;
  else {
    const quest = npc.quests[state.npcProgress[i]];
    if (!quest || !quest[1]()) return;
    state.npcProgress[i]++;
    toast(`${npc.name}: ${quest[2]}`);
  }
  render(); save();
});

function installSkillInterface() {
  const skillTab = document.createElement('button');
  skillTab.type = 'button'; skillTab.className = 'tab'; skillTab.id = 'skill-tab'; skillTab.textContent = 'Skill';
  document.querySelector('#b-sides-section-tabs').append(skillTab);
  const upgrades = [
    ['Skill engine', 'Start generating 1 Skill per second before the Skill debuff.', '1'],
    ['Practice', 'Add 0.5 Skill per second before the Skill debuff per level.', '20'],
    ['Difficulty study', 'Add your current DP as Skill per second before the Skill debuff.', '50'],
    ['Debuff tuning', 'Increase the Skill debuff by 0.01 per level, up to 1.00×.', '99'],
    ['Practice capacity', 'Increase the maximum level of 2S by 2 per level.', '20'],
    ['Are you sure that isn`t a heptagon?', 'Unlock a Small Dodecahedron. Hover over it to double Skill gain.', '1'],
    ['Focused practice', 'Add 5 Skill per second before the Skill debuff per level.', '30'],
    ['Generic Stopwatch', 'Unlock the stopwatch. GenTime increases by one second per second.', '1'],
    ['Skill multiplier', 'Multiply Skill gain by 1.2 per level.', '3'],
    ['Stopwatch speed', 'Multiply GenTime gain by 1.05 per level.', '8'],
    ['Dodecahedron timing', 'The Small Dodecahedron also doubles GenTime gain while hovered.', '1'],
    ['Expanded practice', 'Increase the maximum level of 5S by 3 per level.', '30'],
    ['Fuel system', 'Unlock a Fuel Meter. Activate 10 seconds of 5× Skill and GenTime gain, with a 3-minute cooldown.', '1'],
    ['Advanced practice', 'Add 25 Skill per second before the Skill debuff.', '1'],
    ['Difficulty resonance', 'Multiply GenTime gain by 1 + (0.25 × DP).', '1'],
    ['Focused output', 'Add 25 Skill per second before the Skill debuff.', '1'],
    ['Stopwatch overdrive', 'Double GenTime gain.', '1'],
    ['Extended fuel tank', 'Increase Fuel duration to 15 seconds.', '1'],
    ['Skill harmonics', 'Double Skill gain.', '1'],
    ['Premium fuel', 'Increase Fuel to 10× Skill and GenTime gain.', '1'],
    ['Fuel capacity', 'Increase Fuel duration by 1 second per level. Requires 18S.', '20'],
    ['Skill harmonics II', 'Double Skill gain per level. Requires 19S.', '5'],
    ['Fuel efficiency', 'Reduce Fuel cooldown by 1 second per level, up to 60 seconds. Requires 21S.', '60'],
    ['Difficulty output', 'Add 1.5× DP Skill per second. Requires 22S.', '1'],
    ['Fuel overdrive', 'Increase Fuel gain multiplier by 1× per level, up to 10 levels. Requires 24S.', '10'],
    ['GenTime exponent', 'Requires 25S. Raise GenTime gain to the power of 1.1. CYAN: buying this squares the costs of 27S and 28S.', '1'],
    ['Skill exponent', 'Requires 25S. Raise Skill gain to the power of 1.05 per level, up to 3 levels. CYAN: buying this squares the costs of 26S and 28S.', '3'],
    ['Unified exponent', 'Requires 25S. Raise both Skill and GenTime gain to the power of 1.025. CYAN: buying this squares the costs of 26S and 27S.', '1'],
    ['Distance', 'Requires 25S. Unlocks a minigame where you start at 1 Planck length and travel to ever greater distances. Distance is tracked as a currency.', '1']
  ];
  const skillPanel = document.createElement('section');
  skillPanel.id = 'skill-upgrades'; skillPanel.hidden = true;
  skillPanel.innerHTML = `<div class="skill-summary"><strong>Difficulty Power <span id="skill-cp" class="challenge-power">0</span> DP</strong><span>Skill <span id="skill-balance">0</span></span></div>
    <div id="gen-time-panel" class="gen-time-panel" hidden><strong>Generic Stopwatch</strong><span id="gen-time">0d 0h 0m 0s</span></div>
    <p id="gen-time-rate" class="gen-time-rate">+0 GenTime/sec</p>
    <div id="fuel-meter-panel" class="fuel-meter-panel" hidden><strong>Fuel Meter</strong><progress id="fuel-meter" max="10" value="0" aria-label="Fuel time remaining"></progress><span id="fuel-status" role="status">Fuel ready</span><button id="fuel-button" type="button" disabled>Activate Fuel</button></div>
    <div id="small-dodecahedron" class="small-dodecahedron" role="img" tabindex="0" aria-label="Small Dodecahedron. Hover or focus to double Skill gain." hidden><span>Small Dodecahedron</span></div>
    ${upgrades.map(([name, description, max], offset) => {
    const index = offset + 1;
    return `<article class="upgrade skill-upgrade locked" id="upgrade-skill-${index}"><div><h3>${index}S. ${name}</h3><p>${description}</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-${index}">${skillUpgradeEffect(index)}</span> · Level <span id="skill-level-${index}">0</span> / <span id="skill-level-max-${index}">${max}</span></div></div><button id="buy-skill-${index}" type="button" disabled></button></article>`;
  }).join('')}
    <section id="distance-minigame" class="distance-minigame" hidden aria-labelledby="distance-minigame-title">
      <h3 id="distance-minigame-title">Distance minigame</h3>
      <p>When Distance is zero, travel starts from 1 Planck Length. Each trip then multiplies it by the current travel multiplier. Upgrade 30S to increase the multiplier by ×0.2 per level.</p>
      <div class="distance-summary" aria-live="polite">
        <strong>Distance <span id="distance-balance">1 Planck Length</span></strong>
        <span id="distance-current-scale">Current scale: Planck-length scale</span>
        <span id="distance-next-scale">Next milestone: Proton scale at 1e20 Planck lengths</span>
      </div>
      <button id="distance-travel" type="button">Travel ×1</button>
      <article id="upgrade-skill-30" class="upgrade distance-upgrade locked">
        <div><h4>30S. Distance travel</h4><p>Requires 29S. Increase the travel multiplier by ×0.2 per level. Each level costs 10× the previous level, up to 50 levels.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-30">Distance travel multiplier: ×1</span> · Level <span id="skill-level-30">0</span> / <span id="skill-level-max-30">50</span></div></div>
        <button id="buy-skill-30" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-31" class="upgrade distance-upgrade locked">
        <div><h4>31S. Distance doubling</h4><p>Requires 30S. Doubles Distance gained per trip and resets Distance to 1 Planck Length. Starts at 1 Multiverse and costs 10× more per purchase, up to 50 levels.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-31">Distance gain: ×1</span> · Level <span id="skill-level-31">0</span> / <span id="skill-level-max-31">50</span></div></div>
        <button id="buy-skill-31" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-32" class="upgrade distance-upgrade locked">
        <div><h4>32S. Distance harmonics</h4><p>Requires 31S. Multiply Skill gain by log<sub>100</sub>(meters in Distance). Starts at 1B Skill.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-32">Skill gain: ×1</span> · Level <span id="skill-level-32">0</span> / <span id="skill-level-max-32">1</span></div></div>
        <button id="buy-skill-32" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-33" class="upgrade distance-upgrade locked">
        <div><h4>33S. Distance harmonics protection</h4><p>Requires 32S. 32S does not apply when Distance is under 1 meter. Starts at 750M Skill and 100 Multiverses of Distance.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-33">32S has no effect below 1 meter</span> · Level <span id="skill-level-33">0</span> / <span id="skill-level-max-33">1</span></div></div>
        <button id="buy-skill-33" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-34" class="upgrade distance-upgrade locked">
        <div><h4>34S. Fueled travel</h4><p>Requires 32S. Makes active Fuel multiply Distance gain. Costs 1e20 Multiverses.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-34">Active Fuel: Distance gain ×5</span> · Level <span id="skill-level-34">0</span> / <span id="skill-level-max-34">1</span></div></div>
        <button id="buy-skill-34" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-35" class="upgrade distance-upgrade locked">
        <div><h4>35S. Lower harmonic base</h4><p>Requires 34S. Decreases the logarithm base used by 32S by 1 per level, up to 25 levels. Costs 20B Skill and 1e400 Multiverses, increasing by ×20 per level.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-35">32S logarithm base: 100</span> · Level <span id="skill-level-35">0</span> / <span id="skill-level-max-35">25</span></div></div>
        <button id="buy-skill-35" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-36" class="upgrade distance-upgrade locked">
        <div><h4>36S. Distance potential</h4><p>Requires 35S. Multiplies Distance gained by DP. Costs 1e1000 Hexaverses.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-36">Distance gain: ×1 DP</span> · Level <span id="skill-level-36">0</span> / <span id="skill-level-max-36">1</span></div></div>
        <button id="buy-skill-36" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-37" class="upgrade distance-upgrade locked">
        <div><h4>37S. Difficulty travel</h4><p>Requires 36S. Multiplies Distance gained from the Travel button by DP. Costs 250T Skill and 1e10000 meters.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-37">Travel button Distance gain: ×1 DP</span> · Level <span id="skill-level-37">0</span> / <span id="skill-level-max-37">1</span></div></div>
        <button id="buy-skill-37" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-38" class="upgrade distance-upgrade locked">
        <div><h4>38S. Cubic travel</h4><p>Requires 36S and 4C. Lets The Cube multiply Distance gained from the Travel button. Costs 1e12500 meters.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-38">Cube multiplier: ×1 Travel button Distance gain</span> · Level <span id="skill-level-38">0</span> / <span id="skill-level-max-38">1</span></div></div>
        <button id="buy-skill-38" type="button" disabled></button>
      </article>
      <article id="upgrade-skill-39" class="upgrade distance-upgrade boss-upgrade locked">
        <div><h4>39S. Moving On <span class="boss-upgrade-label">Boss Upgrade</span></h4><p>Requires 38S. Doubles Skill and GenTime gain and awards +5 DP. Costs 600T Skill, 1e20000 meters, and 200d GenTime.</p><div class="effect">First level: <span class="challenge-power">+5 DP</span> · <span id="skill-effect-39">Skill and GenTime gain: ×2</span> · Level <span id="skill-level-39">0</span> / <span id="skill-level-max-39">1</span></div></div>
        <button id="buy-skill-39" type="button" disabled></button>
      </article>
    </section>
    <article id="upgrade-skill-40" class="upgrade skill-upgrade locked" hidden>
      <div><h3>40S. Cube practice</h3><p>Requires 39S and 4C. Allows The Cube to multiply Skill gain and adds 10 Skill/sec before the debuff. Costs 750T Skill.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-40">Skill gain: +10/sec before debuff</span> · Level <span id="skill-level-40">0</span> / <span id="skill-level-max-40">1</span></div></div>
      <button id="buy-skill-40" type="button" disabled></button>
    </article>
    <article id="upgrade-skill-41" class="upgrade skill-upgrade locked" hidden>
      <div><h3>41S. Time cube</h3><p>Requires 40S and 4C. Lets The Cube multiply GenTime gain. Costs 40 days of GenTime.</p><div class="effect">First level: <span class="challenge-power">+1 DP</span> · <span id="skill-effect-41">GenTime gain: ×1 with the Cube</span> · Level <span id="skill-level-41">0</span> / <span id="skill-level-max-41">1</span></div></div>
      <button id="buy-skill-41" type="button" disabled></button>
    </article>`;
  document.querySelector('#data-upgrades').before(skillPanel);
  const dodecahedron = document.querySelector('#small-dodecahedron');
  const setDodecahedronHovered = hovered => { smallDodecahedronHovered = hovered; };
  dodecahedron.addEventListener('pointerenter', () => setDodecahedronHovered(true));
  dodecahedron.addEventListener('pointerleave', () => setDodecahedronHovered(false));
  dodecahedron.addEventListener('focus', () => setDodecahedronHovered(true));
  dodecahedron.addEventListener('blur', () => setDodecahedronHovered(false));
  skillPanel.querySelector('#fuel-button').addEventListener('click', startSkillFuel);
  skillPanel.querySelector('#distance-travel').addEventListener('click', advanceDistance);
  const prestigeButton = document.createElement('button');
  prestigeButton.type = 'button'; prestigeButton.id = 'skill-prestige-button'; prestigeButton.disabled = true;
  prestigeButton.innerHTML = '<span id="skill-prestige-label">1e1000 C$ for 0.01 Skill · resets Credits</span>';
  document.querySelector('.prestige-actions').append(prestigeButton);
}
installSkillInterface();

function chooseTab(tab) {
  if (state.epsilonUnlocked && !state.epsilonEscapeUnlocked && tab !== 'epsilon') return;
  activeTab = tab;
  activeSectionCategory = '';
  document.querySelector('#upgrade-tabs').hidden = true;
  document.querySelector('#sections-toggle').setAttribute('aria-expanded', 'false');
  render();
}
function renderSectionMenu() {
  const categories = Array.from(document.querySelectorAll('[data-section-category]'));
  categories.forEach(button => {
    const category = button.dataset.sectionCategory;
    const tabs = Array.from(document.querySelectorAll(`[data-category-sections="${category}"] .tab`));
    const count = tabs.filter(tab => !tab.hidden).length;
    button.hidden = count === 0;
    button.querySelector('[data-category-count]').textContent = `${count} section${count === 1 ? '' : 's'}`;
    button.setAttribute('aria-expanded', String(activeSectionCategory === category));
  });
  const directory = document.getElementById('section-directory');
  const submenu = document.getElementById('section-submenu');
  directory.hidden = Boolean(activeSectionCategory);
  submenu.hidden = !activeSectionCategory;
  document.getElementById('section-submenu-title').textContent = {
    mainline: 'MAINLINE',
    bonus: 'BONUS',
    'b-sides': 'B-SIDES',
    shapes: 'SHAPES'
  }[activeSectionCategory] || '';
  document.querySelectorAll('[data-category-sections]').forEach(sections => {
    sections.hidden = sections.dataset.categorySections !== activeSectionCategory;
  });
  if (activeSectionCategory && document.querySelector(`[data-category-sections="${activeSectionCategory}"]`).querySelectorAll('.tab:not([hidden])').length === 0) {
    activeSectionCategory = '';
    renderSectionMenu();
  }
}
document.querySelectorAll('[data-section-category]').forEach(button => button.addEventListener('click', () => {
  activeSectionCategory = button.dataset.sectionCategory;
  renderSectionMenu();
  document.getElementById('sections-back').focus();
}));
document.getElementById('sections-back').addEventListener('click', () => {
  const previousCategory = activeSectionCategory;
  activeSectionCategory = '';
  renderSectionMenu();
  document.querySelector(`[data-section-category="${previousCategory}"]`)?.focus();
});
document.querySelector('#npc-tab').addEventListener('click', () => {
  if (state.epsilonUnlocked && !state.epsilonEscapeUnlocked) return;
  travelerAppears = Math.random() < 0.4;
  chooseTab('npc');
});
document.querySelector('#traveler-no').addEventListener('click', () => {
  if (!travelerAppears || activeTab !== 'npc') return;
  travelerAppears = false;
  render();
});
document.querySelector('#traveler-yes').addEventListener('click', () => {
  if (!travelerAppears || activeTab !== 'npc') return;
  travelerAppears = false;
  state.epsilonUnlocked = true;
  syncEpsilonOctahedrons();
  activeTab = 'epsilon';
  document.querySelector('#upgrade-tabs').hidden = true;
  render(); save();
});
document.querySelector('#run-tab').addEventListener('click', () => chooseTab('run'));
document.querySelector('#token-tab').addEventListener('click', () => { if (state.totalPrestiges || gt(state.tokens, 0) || state.garbageUnlocked) chooseTab('token'); });
document.querySelector('#credit-tab').addEventListener('click', () => { if (state.totalCreditPrestiges || gt(state.credits, 0)) chooseTab('credit'); });
document.querySelector('#skill-tab').addEventListener('click', () => { if (state.skillUnlocked) chooseTab('skill'); });
document.querySelector('#data-tab').addEventListener('click', () => { if (state.totalDataPrestiges || gt(state.data, 0) || state.dataLore.some(Boolean)) chooseTab('data'); });
document.querySelector('#spark-tab').addEventListener('click', () => { if (state.sparkPrestiges || gt(state.spark, 0)) chooseTab('spark'); });
document.querySelector('#cube-tab').addEventListener('click', () => { if (state.cubeUnlocked) chooseTab('cube'); });
document.querySelector('#icosahedron-tab').addEventListener('click', () => { if (state.icosahedronUnlocked) chooseTab('icosahedron'); });
document.querySelector('#pyramid-tab').addEventListener('click', () => { if (state.pyramidUnlocked) chooseTab('pyramid'); });
document.querySelector('#alpha-tab').addEventListener('click', () => { if (state.alphaUnlocked) chooseTab('alpha'); });
document.querySelector('#darkmatter-tab').addEventListener('click', () => { if (state.darkMatterUnlocked) chooseTab('darkmatter'); });
document.querySelector('#epsilon-tab').addEventListener('click', () => { if (state.epsilonUnlocked) chooseTab('epsilon'); });
document.querySelectorAll('[id^="buy-epsilon-"]').forEach(button => button.addEventListener('click', () => buyEpsilonUpgrade(Number(button.id.at(-1)))));
document.querySelectorAll('[id^="buy-skill-"]').forEach(button => button.addEventListener('click', () => buySkillUpgrade(Number(button.id.slice('buy-skill-'.length)))));
document.querySelector('#buy-darkmatter-unlock').addEventListener('click', () => { if (!state.alphaUnlocked || state.darkMatterUnlocked || lt(state.alpha, 1000)) return; changeAlpha(-1000); state.darkMatterUnlocked = true; activeTab = 'darkmatter'; toast(`${matterName()} unlocked`); render(); save(); });
document.querySelector('#buy-darkmatter-1').addEventListener('click', () => { if (!state.darkMatterUnlocked || state.darkMatter1Bought) return; state.darkMatter1Bought = true; toast(`${matterName()} generation started`); render(); save(); });
document.querySelector('#buy-darkmatter-2').addEventListener('click', () => { if (!state.darkMatter1Bought || state.darkMatter2Level >= DARK_MATTER_2_MAX || lt(state.darkMatter, 2)) return; state.darkMatter = D(0); state.darkMatter2Level += 1; toast(`${matterName()} gain doubled`); render(); save(); });
document.querySelector('#buy-darkmatter-5').addEventListener('click', () => {
  if (!state.darkMatter2Level || lt(state.darkMatter, 100000000)) return;
  state.darkMatter = D(0);
  state.darkMatter2Level = 0;
  state.darkMatter5Level += 1;
  state.darkMatter5Bought = true;
  toast(`${matterName()} gain multiplied by ×2.5`);
  render(); save();
});
document.querySelector('#buy-darkmatter-3').addEventListener('click', () => { if (!state.darkMatter1Bought || state.darkMatter3Bought) return; state.darkMatter3Bought = true; state.darkMatterCoinBoost = D(1); state.darkMatterFlipTimer = 0; state.darkMatterFlipDuration = 1; toast('Coin flip activated'); render(); save(); });
document.querySelector('#buy-darkmatter-4').addEventListener('click', () => { if (!state.darkMatter3Bought || state.darkMatter4Bought) return; state.darkMatter4Bought = true; toast('Heads now last longer'); render(); save(); });
document.querySelector('#ascendance-tab').addEventListener('click', () => { if (state.totalAscendances || gt(state.ascendance, 0)) chooseTab('ascendance'); });
document.querySelectorAll('.challenge button').forEach(button => button.addEventListener('click', () => {
  if (!state.pyramidUnlocked || state.activeChallenge || state.completedChallenges.includes(button.dataset.challenge)) return;
  const id = button.dataset.challenge; state.credits = D(0); resetCreditRun(); state.activeChallenge = id;
  const duration = challengeDuration(id); state.challengeEndsAt = duration ? Date.now() + duration * 60000 : 0; activeTab = 'pyramid';
  toast(`${challengeNames[id]} started · Credits reset`); save(); render();
}));
document.querySelectorAll('.cube-target').forEach(button => button.addEventListener('click', () => {
  state.cubeTarget = button.dataset.target;
  render();
  save();
}));
document.querySelector('#cube-click-button').addEventListener('click', () => {
  if (!state.cubeUnlocked) return;
  addCubeClicks(cubeClickGain());
  render();
  save();
});
document.querySelector('#work-button').addEventListener('click', () => {
  if (state.gainZeroActive) {
    restoreCurrencyGain();
    return;
  }
  const amount = saleGain();
  state.balance = plus(state.balance, amount);
  state.runEarned = plus(state.runEarned, amount);
  state.lifetime = plus(state.lifetime, amount);
  render();
});
document.querySelector('#prestige-button').addEventListener('click', performTokenPrestige);
function performTokenPrestige() {
  if (lt(state.balance, nextGoal())) return;
  recordFortuneRitual('token');
  clearFortuneChain(true);
  const reward = tokenReward();
  state.automationLastReset[0] = Date.now();
  state.tokens = plus(state.tokens, reward);
  state.totalPrestiges += 1;
  state.tokenResetCount += 1;
  state.balance = D(0);
  state.runEarned = D(0);
  state.printer = false;
  state.press = false;
  state.multiplierLevel = 0;
  state.incomeLevel = 0;
  state.powerLevel = 0;
  state.clickLevel = 0;
  state.logLevel = 0;
  state.exponentLevel = 0;
  state.exponentCapLevel = 0;
  state.capLevel = 0;
  state.pointUpgrade16Bought = false; state.pointUpgrade17Bought = false; state.pointUpgrade18Bought = false; state.pointUpgrade19Bought = false; state.pointUpgrade20Bought = false; state.pointUpgrade21Bought = false;
  state.pointUpgrade22Level = 0; state.pointUpgrade23Level = 0; state.sectionOctahedrons = []; state.sectionOctahedronTimer = 0;
  resetPriceOrigins(['multiplierLevel', 'incomeLevel', 'powerLevel', 'clickLevel', 'logLevel', 'exponentLevel', 'exponentCapLevel', 'capLevel']);
  applyAscendanceMilestones();
  toast(`Fresh start. +${fmt(reward)} tokens earned!`);
  save();
  render();
}
document.querySelector('#credit-prestige-button').addEventListener('click', performCreditPrestige);
document.querySelector('#skill-prestige-button').addEventListener('click', performSkillPrestige);
function performSkillPrestige() {
  if (state.expedition || state.activeChallenge || lt(state.credits, SKILL_PRESTIGE_COST)) return;
  state.credits = D(0);
  state.skill = plus(state.skill, .01);
  state.skillUnlocked = true;
  state.totalSkillPrestiges += 1;
  resetCreditRun();
  activeTab = 'skill';
  toast('Skill reset · +0.01 Skill');
  save(); render();
}
function performCreditPrestige() {
  if (state.expedition) { finishExpeditionRoom(); return; }
  if (lt(state.tokens, '1e33')) return;
  state.automationLastReset[1] = Date.now();
  const completing = state.activeChallenge;
  const reward = completing ? D(0) : creditPrestigeReward();
  state.credits = plus(state.credits, reward);
  state.totalCreditPrestiges += 1;
  recordFortuneRitual('credit');
  updateFortuneProgress();
  if (state.fortuneUnlocked) state.fortuneCharges = Math.min(100, state.fortuneCharges + 1);
  resetCreditRun();
  if (completing) {
    if (!state.challengeEndsAt || Date.now() <= state.challengeEndsAt) {
      if (completing.includes('+')) { if (!state.completedCombos.includes(completing)) state.completedCombos.push(completing); }
      else if (!state.completedChallenges.includes(completing)) state.completedChallenges.push(completing);
      toast(`${challengeNames[completing]} complete · No credits earned`);
    } else toast(`${challengeNames[completing]} failed · Time expired`);
    state.activeChallenge = ''; state.challengeEndsAt = 0; activeTab = 'pyramid';
  } else {
    activeTab = 'credit';
    toast(`Credit prestige. +${fmt(reward)} C$ earned!`);
  }
  save(); render();
}
document.querySelector('#spark-prestige-button').addEventListener('click', () => {
  const cost = sparkPrestigeCost();
  if (lt(state.balance, cost)) return;
  const reward = sparkReward(state.balance);
  updateFortuneProgress(); clearFortuneChain(true);
  state.spark = plus(state.spark, reward);
  state.sparkPrestiges += 1;
  state.balance = D(0); state.runEarned = D(0);
  activeTab = 'spark';
  toast(`P$ reset · +${fmt(reward)} ⊹`);
  save(); render();
});
document.querySelector('#data-prestige-button').addEventListener('click', () => {
  const cost = pointCost(DATA_PRESTIGE_COST);
  if (lt(state.balance, cost)) return;
  const reward = dataReward(cost);
  updateFortuneProgress(); clearFortuneChain(true);
  state.data = plus(state.data, reward);
  state.totalDataPrestiges += 1;
  state.balance = D(0);
  state.runEarned = D(0);
  activeTab = 'data';
  toast(`Data reset · +${fmt(reward)} 𝔻`);
  save(); render();
});
document.querySelector('#token-ascendance-button').addEventListener('click', () => {
  const reward = tokenAscendanceReward();
  if (lt(reward, 1)) return;
  state.ascendance = plus(state.ascendance, reward);
  state.totalAscendances += 1;
  resetAscendanceRun();
  activeTab = 'ascendance';
  toast(`Tokens → Ascendance · +${fmt(reward)} ᛥ`);
  save(); render();
});
document.querySelector('#ascendance-prestige-button').addEventListener('click', () => {
  const cost = D('1e250');
  if (lt(state.credits, cost)) return;
  const reward = ascendanceGain(state.credits.div(cost).floor());
  state.ascendance = plus(state.ascendance, reward);
  state.totalAscendances += 1;
  resetAscendanceRun();
  activeTab = 'ascendance';
  toast(`Ascendance · +${fmt(reward)} ᛥ`);
  save(); render();
});
document.querySelector('#buy-credit-multiplier').addEventListener('click', () => {
  if (lt(state.credits, 1) || state.creditEngine) return;
  state.credits = minus(state.credits, 1);
  state.creditEngine = true;
  toast('Credit engine bought');
  render();
  save();
});
document.querySelector('#buy-credit-cost').addEventListener('click', () => {
  if (!state.creditEngine || state.heavyMint || lt(state.credits, 5)) return;
  state.credits = minus(state.credits, 5);
  state.heavyMint = true;
  toast('Heavy mint bought');
  render();
  save();
});
document.querySelector('#buy-cube-unlock').addEventListener('click', () => {
  if (state.cubeUnlocked || lt(state.credits, 10)) return;
  state.credits = minus(state.credits, 10);
  state.cubeUnlocked = true;
  toast('The Cube unlocked');
  render();
  save();
});
const ICOSAHEDRON_COST = D('1e1000');
const ICOSAHEDRON_FACES = [
  ...[30, 120, 300].map(seconds => ({kind: 'points', seconds, label: `Gain ${seconds} seconds of current point production`})),
  ...['tokens', 'credits'].flatMap(kind => [10, 25, 50].map(percent => ({kind, percent, label: `Gain ${percent}% of held ${kind} (minimum 1)`}))),
  ...[25, 50, 100].map(percent => ({kind: 'cube', percent, label: `Gain ${percent}% of the Cube clicks needed for the next level`})),
  ...['points', 'tokens'].flatMap(kind => [10, 25, 40].map(percent => ({kind, percent, loss: true, label: `Lose ${percent}% of held ${kind}`}))),
  ...[10, 40].map(percent => ({kind: 'credits', percent, loss: true, label: `Lose ${percent}% of held credits`}))
];
function icosahedronAllowed() { return state.icosahedronUnlocked && !state.activeChallenge && !state.gainZeroActive; }
function rollIcosahedron() {
  const now = Date.now();
  if (!icosahedronAllowed() || now < state.icosahedronReadyAt) return;
  const faceIndex = Math.floor(Math.random() * 20), face = ICOSAHEDRON_FACES[faceIndex];
  const stance = state.dieStance;
  const reward = (stance === 'guarded' ? .6 : stance === 'daring' ? 1.5 : 1) * (1 + state.dieUpgrades[1] * .2) * (1 + Math.floor(state.dieFaces.length / 5) * .1);
  const loss = (stance === 'guarded' ? .5 : stance === 'daring' ? 1.5 : 1) * (1 - state.dieUpgrades[2] * .15);
  state.icosahedronReadyAt = now + (300 - state.dieUpgrades[0] * 30) * 1000;
  let amount;
  if (face.kind === 'cube') {
    amount = cubeClicksToNext().times(face.percent / 100).times(reward);
    addCubeClicks(amount);
  } else {
    const key = face.kind === 'points' ? 'balance' : face.kind;
    amount = face.seconds ? rate().times(face.seconds) : D(state[key]).times(face.percent / 100);
    if (!face.loss && !face.seconds) amount = amount.max(1);
    amount = amount.times(face.loss ? loss : reward);
    state[key] = face.loss ? minus(state[key], amount) : plus(state[key], amount);
    if (face.kind === 'points' && !face.loss) {
      state.runEarned = plus(state.runEarned, amount); state.lifetime = plus(state.lifetime, amount);
    }
  }
  state.icosahedronResult = `Face ${faceIndex + 1}: ${face.label}. ${face.loss ? 'Lost' : 'Gained'} ${fmt(amount)} ${face.kind === 'cube' ? 'Cube clicks' : face.kind}.`;
  let shards = stance === 'daring' ? 2 : 1;
  if (!state.dieFaces.includes(faceIndex + 1)) {
    state.dieFaces.push(faceIndex + 1);
    shards += 2;
    if (state.dieFaces.length % 5 === 0) shards += 5;
  }
  state.dieShards += shards; state.dieRolls += 1;
  if (!face.loss) state.dieWins += 1;
  state.dieHistory.unshift(`${state.icosahedronResult} +${shards} shards (${stance}).`);
  state.dieHistory = state.dieHistory.slice(0, 8);
  render(); save();
}
function renderIcosahedron() {
  const ready = state.cubeUnlocked && state.pyramidUnlocked;
  document.getElementById('upgrade-icosahedron-unlock').hidden = !ready && !state.icosahedronUnlocked;
  document.getElementById('upgrade-icosahedron-unlock').classList.toggle('locked', !ready && !state.icosahedronUnlocked);
  const buy = document.getElementById('buy-icosahedron-unlock');
  buy.disabled = !ready || state.icosahedronUnlocked || lt(state.credits, ICOSAHEDRON_COST);
  buy.textContent = state.icosahedronUnlocked ? 'Unlocked' : '1e1000 C$';
  document.getElementById('icosahedron-panel').hidden = !state.icosahedronUnlocked || activeTab !== 'icosahedron';
  document.getElementById('icosahedron-tab').hidden = !state.icosahedronUnlocked;
  document.getElementById('icosahedron-tab').classList.toggle('active', activeTab === 'icosahedron');
  document.getElementById('icosahedron-stats').textContent = `${state.dieShards} shards · ${state.dieRolls} rolls · ${state.dieWins} positive rolls · ${state.dieFaces.length}/20 faces · Collection bonus +${Math.floor(state.dieFaces.length / 5) * 10}%`;
  document.getElementById('icosahedron-stance').value = state.dieStance;
  document.querySelector('#icosahedron-stance option[value="daring"]').disabled = state.dieFaces.length < 5;
  document.querySelectorAll('[data-die-upgrade]').forEach(button => {
    const i = Number(button.dataset.dieUpgrade), level = state.dieUpgrades[i];
    button.textContent = `Level ${level}/5 · ${level === 5 ? 'Maxed' : `${5 * 2 ** level} shards`}`;
    button.disabled = !icosahedronAllowed() || level >= 5 || state.dieShards < 5 * 2 ** level;
  });
  const collection = document.getElementById('icosahedron-collection');
  collection.replaceChildren(...ICOSAHEDRON_FACES.map((face, i) => {
    const cell = document.createElement('span'), found = state.dieFaces.includes(i + 1);
    cell.textContent = `${i + 1}${found ? ' ✓' : ' ·'}`; cell.className = found ? 'collected' : '';
    cell.title = `Face ${i + 1}: ${face.label}${found ? ' (collected)' : ' (undiscovered)'}`;
    return cell;
  }));
  document.getElementById('icosahedron-history').replaceChildren(...(state.dieHistory.length ? state.dieHistory : ['No rolls yet.']).map(text => {
    const row = document.createElement('li'); row.textContent = text; return row;
  }));
  const remaining = Math.max(0, Math.ceil((state.icosahedronReadyAt - Date.now()) / 1000));
  const roll = document.getElementById('roll-icosahedron');
  roll.disabled = !icosahedronAllowed() || remaining > 0;
  roll.textContent = remaining ? `Ready in ${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}` : !icosahedronAllowed() ? 'Unavailable during trials or Null gain' : 'Roll';
  document.getElementById('icosahedron-result').textContent = state.icosahedronResult;
}
document.getElementById('icosahedron-effects').innerHTML = ICOSAHEDRON_FACES.map(face => `<li>${face.label}</li>`).join('');
document.getElementById('buy-icosahedron-unlock').addEventListener('click', () => {
  if (!state.cubeUnlocked || !state.pyramidUnlocked || state.icosahedronUnlocked || lt(state.credits, ICOSAHEDRON_COST)) return;
  state.credits = minus(state.credits, ICOSAHEDRON_COST); state.icosahedronUnlocked = true; activeTab = 'icosahedron';
  render(); save();
});
document.getElementById('roll-icosahedron').addEventListener('click', rollIcosahedron);
document.getElementById('icosahedron-stance').addEventListener('change', event => {
  const stance = event.target.value;
  if (!icosahedronAllowed() || !['balanced', 'guarded', 'daring'].includes(stance) || stance === 'daring' && state.dieFaces.length < 5) { render(); return; }
  state.dieStance = stance; render(); save();
});
document.querySelectorAll('[data-die-upgrade]').forEach(button => button.addEventListener('click', () => {
  const i = Number(button.dataset.dieUpgrade), level = state.dieUpgrades[i], cost = 5 * 2 ** level;
  if (!icosahedronAllowed() || level >= 5 || state.dieShards < cost) return;
  state.dieShards -= cost; state.dieUpgrades[i] += 1; render(); save();
}));

document.querySelector('#buy-free-run').addEventListener('click', () => {
  if (state.freeRunUpgrades || lt(state.credits, 100)) return;
  state.credits = minus(state.credits, 100);
  state.freeRunUpgrades = true;
  toast('Upgrades 3, 4, and 9 no longer spend P$');
  render();
  save();
});
document.querySelector('#buy-pyramid-unlock').addEventListener('click', () => {
  if (state.pyramidUnlocked || lt(state.credits, 1e6)) return;
  state.credits = minus(state.credits, 1e6); state.pyramidUnlocked = true;
  toast('The Pyramid unlocked'); render(); save();
});
document.querySelector('#buy-passive-tokens').addEventListener('click', () => {
  if (!state.creditExponentLevel || state.passiveTokens || lt(state.credits, 10000)) return;
  state.credits = minus(state.credits, 10000);
  state.passiveTokens = true;
  toast('Passive token income unlocked');
  render();
  save();
});

// The inscription describes a repeatable route, never a missable milestone.
const FORTUNE_WEDGES = {
  points: { name: 'Output', space: 2, color: '#4097bf', detail: '15 seconds of production' },
  cache: { name: 'Cache', space: 3, color: '#5972ce', detail: '35 seconds of production' },
  tokens: { name: 'Cogs', space: 2, color: '#c39a36', detail: '4 workshop cogs' },
  multiplier: { name: 'Prime', space: 1, color: '#a779cf', detail: 'Double next payout, up to ×8' },
  refund: { name: 'Return', space: 1, color: '#479f81', detail: 'Refund a charge, twice per chain' },
  boost: { name: 'Overdrive', space: 2, color: '#c4794a', detail: 'Bank for ×2 production for 30 seconds' }
};
function recordFortuneRitual(layer) {
  if (!state.cubeUnlocked || state.fortuneUnlocked || state.activeChallenge) return;
  const route = ['token:points', 'token:tokens', 'credit:credits', 'token:points'];
  const step = `${layer}:${state.cubeTarget}`;
  state.fortuneClue = step === route[state.fortuneClue] ? state.fortuneClue + 1 : step === route[0] ? 1 : 0;
  if (state.fortuneClue === 4) {
    state.fortuneUnlocked = true;
    state.fortuneCharges = 6;
    // Existing scale is the baseline, not a pile of retroactive charges.
    state.fortuneMilestone = fortuneMilestone();
    toast('The Cube unfolds. Fortune Engine discovered.');
  }
}
function fortuneMilestone() { return Math.max(0, Math.min(10000, Math.floor(state.balance.max(1).log10().toNumber() / 10 + 1e-9))); }
function updateFortuneProgress() {
  if (!state.fortuneUnlocked) return;
  const milestone = fortuneMilestone();
  if (milestone > state.fortuneMilestone) {
    state.fortuneCharges = Math.min(100, state.fortuneCharges + milestone - state.fortuneMilestone);
    state.fortuneMilestone = milestone;
  }
}
function clearFortuneChain(forfeit = false) {
  state.fortunePending = 0; state.fortuneSeconds = 0; state.fortuneMultiplier = 1;
  state.fortuneLast = ''; state.fortuneStreak = 0; state.fortuneRefunds = 0;
  state.fortuneRerolled = false; state.fortuneBoost = false; state.fortuneBase = D(0);
  if (forfeit) state.fortuneBoostUntil = 0;
}
function fortuneCapacity() { return 10 + state.fortuneFrame * 2; }
function fortuneSlots() { return 4 + Math.floor(state.fortuneFrame / 2); }
function fortuneUsed(wedges = state.fortuneWedges) { return wedges.reduce((sum, id) => sum + FORTUNE_WEDGES[id].space, 0); }
function fortuneAllowed() { return state.fortuneUnlocked && !state.activeChallenge && !state.gainZeroActive; }
function fortuneSegments() {
  const segments = state.fortuneWedges.map((id, index) => ({ id, index, weight: FORTUNE_WEDGES[id].space, ...FORTUNE_WEDGES[id] }));
  const blank = fortuneCapacity() - fortuneUsed();
  if (blank) segments.push({ id: 'blank', name: 'Idle', weight: blank, color: '#888' });
  segments.push({ id: 'bust', name: 'Bust', weight: 4, color: '#b44f61' });
  return segments;
}
let fortuneSpinning = false;
let fortuneRotation = 0;
function animateFortuneSpin(segment) {
  const parts = fortuneSegments(), total = fortuneCapacity() + 4;
  const index = parts.findIndex(part => part === segment || (part.id === segment.id && part.index === segment.index));
  const before = parts.slice(0, index).reduce((sum, part) => sum + part.weight, 0);
  const target = 360 - (before + segment.weight / 2) / total * 360;
  // The fixed pointer sits at twelve o'clock; land the selected wedge beneath it.
  fortuneRotation += 360 * 5 + ((target - fortuneRotation % 360 + 360) % 360);
  const wheel = document.getElementById('fortune-wheel');
  fortuneSpinning = true;
  wheel.style.transform = `rotate(${fortuneRotation}deg)`;
  wheel.setAttribute('aria-busy', 'true');
  setTimeout(() => {
    fortuneSpinning = false;
    wheel.setAttribute('aria-busy', 'false');
    renderFortune();
  }, 2600);
}
function spinFortune(reroll = false, animate = false) {
  if (fortuneSpinning || !fortuneAllowed() || state.fortuneCharges < 1) return;
  if (reroll && (state.fortuneFrame < 2 || state.fortuneRerolled || !state.fortunePending)) return;
  if (!state.fortunePending) state.fortuneBase = rate();
  if (reroll) state.fortuneRerolled = true;
  state.fortuneCharges--;
  let roll = Math.random() * (fortuneCapacity() + 4);
  const segment = fortuneSegments().find(part => (roll -= part.weight) < 0);
  if (animate) animateFortuneSpin(segment);
  const id = segment.id;
  // A reroll protects the existing pot, but still spends a charge and cannot be repeated.
  if (id === 'bust') {
    if (!reroll) clearFortuneChain();
    state.fortuneResult = reroll ? 'Reroll: bust deflected. Your pot survives.' : 'Bust. Unbanked winnings lost; banked progress is safe.';
    return;
  }
  state.fortunePending++;
  state.fortuneStreak = id === state.fortuneLast ? Math.min(3, state.fortuneStreak + 1) : 1;
  state.fortuneLast = id;
  const factor = state.fortuneMultiplier * state.fortuneStreak;
  if (id === 'points' || id === 'cache') {
    state.fortuneSeconds = Math.min(120, state.fortuneSeconds + (id === 'cache' ? 35 : 15) * (1 + state.fortuneQuality) * factor);
    state.fortuneMultiplier = 1;
  }
  if (id === 'tokens') { state.fortunePending += (4 + state.fortuneQuality * 2) * factor; state.fortuneMultiplier = 1; }
  if (id === 'multiplier') state.fortuneMultiplier = Math.min(8, state.fortuneMultiplier * 2);
  if (id === 'refund' && state.fortuneRefunds < 2) { state.fortuneCharges++; state.fortuneRefunds++; }
  if (id === 'boost') state.fortuneBoost = true;
  state.fortuneResult = `${segment.name}${state.fortuneStreak > 1 ? ` · ×${state.fortuneStreak} streak` : ''}. Bank or risk another spin.`;
}
function bankFortune() {
  if (!fortuneAllowed() || !state.fortunePending) return;
  // Snapshot at chain start and current production both bound the prize.
  const payout = state.fortuneBase.min(rate()).times(state.fortuneSeconds);
  state.balance = plus(state.balance, payout); state.runEarned = plus(state.runEarned, payout); state.lifetime = plus(state.lifetime, payout);
  state.fortuneTokens += state.fortunePending;
  const boosted = state.fortuneBoost;
  clearFortuneChain();
  if (boosted) state.fortuneBoostUntil = Date.now() + 30000;
  state.fortuneResult = `Banked P$ ${fmt(payout)} and workshop cogs.${boosted ? ' Overdrive: ×2 for 30s.' : ''}`;
}
const fortunePanel = document.createElement('section');
fortunePanel.id = 'fortune-panel'; fortunePanel.className = 'expansion-panel'; fortunePanel.hidden = true;
document.querySelector('.prestige').before(fortunePanel);
fortunePanel.innerHTML = `<details open><summary>Fortune Engine</summary>
<p>Bank winnings or risk another charge. Bust loses the current pot. Every safe spin adds one cog; repeat wedges build a ×2/×3 streak. Prime affects the next Output, Cache, or Cogs payout. Idle only adds its one cog.</p>
<div class="fortune-layout"><div class="fortune-wheel-frame"><div id="fortune-wheel" role="img" aria-label="Wheel probabilities"></div><span class="fortune-wheel-label" aria-hidden="true">FORTUNE</span></div><div><p id="fortune-wallet"></p><p id="fortune-pot"></p><p id="fortune-result" role="status" aria-live="polite"></p>
<button id="fortune-spin">Spin · 1 charge</button><button id="fortune-reroll">Protected reroll · 1 charge</button><button id="fortune-bank">Bank winnings</button></div></div>
<p>Charges: +1 per Credit prestige and per new ten-decade P$ high-water mark (100 stored max). Refunds: twice per chain. Production payouts: at most 120 seconds at the lower of starting and current production. All prestiges forfeit the pot and end Overdrive. Trials and Null gain pause the engine.</p>
<h3>Wheel workshop</h3><p>Each wedge occupies its stated space and has that many chances to land. Unused space becomes Idle. Four spaces always belong to Bust. Editing and upgrades require an empty pot.</p>
<p id="fortune-odds"></p><p id="fortune-frame"></p><div id="fortune-wedges"></div>
<button id="fortune-add">Add Output wedge</button><button id="fortune-upgrade-frame"></button><button id="fortune-upgrade-quality"></button>
<p>Frame levels add 2 spaces each; levels 2 and 4 also add a slot. Level 2 unlocks one protected reroll per chain. Quality increases Output/Cache duration and Cogs payouts. Workshop upgrades and discoveries survive every prestige.</p></details>`;
const fortuneHint = document.createElement('p'); fortuneHint.id = 'fortune-hint';
fortuneHint.textContent = 'An inscription on the Cube: “Let raw work turn a cycle; let cycles turn another. Let credit turn the deeper cycle. Return raw work to a cycle, and the square will remember how to turn.” Four faint notches border the inscription.';
document.querySelector('.cube-effect').after(fortuneHint);
// Optional translations: buying information never advances the inscription itself.
const FORTUNE_HINTS = [
  { currency: 'balance', cost: '1e100', label: 'P$', text: 'The inscription describes four prestiges. Before each, choose what the Cube multiplies. Its notches record the correct order; a mistake can always be retried.' },
  { currency: 'tokens', cost: '1e50', label: 'Tokens', text: '“Raw work”, “cycles”, and “credit” mean the Cube targets Points, Tokens, and Credits. Read them in the inscription’s order, including the return.' },
  { currency: 'credits', cost: '1e25', label: 'C$', text: '“A cycle” means a token prestige; “the deeper cycle” means a credit prestige. Only the third step uses the deeper reset. Pyramid trials do not count.' },
  { currency: 'data', cost: '1000', label: 'Data', text: 'Full translation: Points target → token prestige; Tokens target → token prestige; Credits target → credit prestige; Points target → token prestige. The Fortune Engine then unfolds. Change the Cube target before each reset.' }
];
const fortuneHintShop = document.createElement('div');
fortuneHintShop.id = 'fortune-hint-shop';
fortuneHintShop.innerHTML = '<details><summary>Commission a translation</summary><p>The translator charges outrageous fees. These optional hints only explain the inscription; solving it yourself is free. Purchases survive all prestiges.</p><ol id="fortune-bought-hints"></ol><button id="buy-fortune-hint" type="button"></button></details>';
fortuneHint.after(fortuneHintShop);
function renderFortuneHints() {
  fortuneHintShop.hidden = !state.cubeUnlocked || state.fortuneUnlocked;
  if (fortuneHintShop.hidden) return;
  const list = document.getElementById('fortune-bought-hints');
  // Build only purchased text, so unopened hints are not present in the page DOM.
  list.replaceChildren(...FORTUNE_HINTS.slice(0, state.fortuneHints).map(hint => {
    const item = document.createElement('li'); item.textContent = hint.text; return item;
  }));
  const hint = FORTUNE_HINTS[state.fortuneHints], button = document.getElementById('buy-fortune-hint');
  button.textContent = hint ? `Buy hint ${state.fortuneHints + 1} · ${fmt(D(hint.cost))} ${hint.label}` : 'All translations purchased';
  button.disabled = !hint || lt(state[hint.currency], hint.cost);
}
document.getElementById('buy-fortune-hint').addEventListener('click', () => {
  const hint = FORTUNE_HINTS[state.fortuneHints];
  if (!state.cubeUnlocked || state.fortuneUnlocked || !hint || lt(state[hint.currency], hint.cost)) return;
  state[hint.currency] = minus(state[hint.currency], hint.cost);
  state.fortuneHints++;
  save(); render();
});
let fortuneEditorKey = '';
function renderFortune() {
  renderFortuneHints();
  updateFortuneProgress();
  fortuneHint.hidden = !state.cubeUnlocked || state.fortuneUnlocked;
  fortuneHint.dataset.notches = state.fortuneClue;
  fortuneHint.title = `${state.fortuneClue} of four notches are lit. The inscription can always be retried.`;
  fortunePanel.hidden = !state.fortuneUnlocked;
  if (!state.fortuneUnlocked) return;
  const locked = !fortuneAllowed() || fortuneSpinning, editing = !!state.fortunePending || fortuneSpinning;
  document.getElementById('fortune-wallet').textContent = `${state.fortuneCharges} charges · ${state.fortuneTokens} banked cogs`;
  document.getElementById('fortune-pot').textContent = `Pot: ${state.fortunePending} cogs + ${state.fortuneSeconds}s output · Next payout ×${state.fortuneMultiplier}${state.fortuneBoost ? ' + Overdrive' : ''}`;
  document.getElementById('fortune-result').textContent = fortuneSpinning ? 'Spinning…' : locked ? 'Engine paused during trials or Null gain.' : state.fortuneResult;
  document.getElementById('fortune-spin').disabled = locked || !state.fortuneCharges;
  document.getElementById('fortune-reroll').disabled = locked || !state.fortuneCharges || !editing || state.fortuneFrame < 2 || state.fortuneRerolled;
  document.getElementById('fortune-bank').disabled = locked || !editing;
  document.getElementById('fortune-frame').textContent = `Frame ${state.fortuneFrame}/4 · Quality ${state.fortuneQuality}/4 · ${fortuneUsed()}/${fortuneCapacity()} space · ${state.fortuneWedges.length}/${fortuneSlots()} slots`;
  for (const [kind, level] of [['frame', state.fortuneFrame], ['quality', state.fortuneQuality]]) {
    const button = document.getElementById(`fortune-upgrade-${kind}`);
    button.textContent = level >= 4 ? `${kind} complete` : `Upgrade ${kind} · ${10 * 2 ** level} cogs`;
    button.disabled = editing || level >= 4 || state.fortuneTokens < 10 * 2 ** level;
  }
  document.getElementById('fortune-add').disabled = editing || state.fortuneWedges.length >= fortuneSlots() || fortuneUsed() + 2 > fortuneCapacity();
  const editorKey = JSON.stringify([state.fortuneWedges, state.fortuneFrame, editing]);
  if (editorKey !== fortuneEditorKey) {
    fortuneEditorKey = editorKey;
    document.getElementById('fortune-wedges').innerHTML = state.fortuneWedges.map((id, i) => `<fieldset><legend>Wedge ${i + 1}</legend><label>Type <select data-fortune-wedge="${i}" ${editing ? 'disabled' : ''}>${Object.entries(FORTUNE_WEDGES).map(([key, w]) => `<option value="${key}" ${key === id ? 'selected' : ''} ${fortuneUsed() - FORTUNE_WEDGES[id].space + w.space > fortuneCapacity() ? 'disabled' : ''}>${w.name} · ${w.space} space — ${w.detail}</option>`).join('')}</select></label>${i >= 4 ? `<button data-fortune-remove="${i}" ${editing ? 'disabled' : ''}>Remove</button>` : ''}</fieldset>`).join('');
    let angle = 0;
    const parts = fortuneSegments().map(part => { const start = angle; angle += part.weight / (fortuneCapacity() + 4) * 360; return `${part.color} ${start}deg ${angle}deg`; });
    const wheel = document.getElementById('fortune-wheel'); wheel.style.background = `conic-gradient(${parts.join(',')})`;
    document.getElementById('fortune-odds').textContent = fortuneSegments().map(part => `${part.name}: ${(100 * part.weight / (fortuneCapacity() + 4)).toFixed(1)}%`).join(' · ');
    wheel.setAttribute('aria-label', fortuneSegments().map(part => `${part.name}: ${(100 * part.weight / (fortuneCapacity() + 4)).toFixed(1)}%`).join(', '));
    if (!wheel.style.transform) { wheel.style.transition = 'none'; wheel.style.transform = 'rotate(0deg)'; void wheel.offsetWidth; wheel.style.transition = ''; }
  }
}
fortunePanel.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button || button.disabled || !state.fortuneUnlocked || fortuneSpinning) return;
  if (button.id === 'fortune-spin') spinFortune(false, true);
  if (button.id === 'fortune-reroll') spinFortune(true, true);
  if (button.id === 'fortune-bank') bankFortune();
  if (!state.fortunePending) {
    if (button.id === 'fortune-add' && state.fortuneWedges.length < fortuneSlots() && fortuneUsed() + 2 <= fortuneCapacity()) state.fortuneWedges.push('points');
    if (button.dataset.fortuneRemove !== undefined && Number(button.dataset.fortuneRemove) >= 4) state.fortuneWedges.splice(Number(button.dataset.fortuneRemove), 1);
    for (const kind of ['frame', 'quality']) if (button.id === `fortune-upgrade-${kind}`) {
      const key = kind === 'frame' ? 'fortuneFrame' : 'fortuneQuality', cost = 10 * 2 ** state[key];
      if (state[key] < 4 && state.fortuneTokens >= cost) { state.fortuneTokens -= cost; state[key]++; }
    }
  }
  save(); render();
});
fortunePanel.addEventListener('change', event => {
  const index = Number(event.target.dataset.fortuneWedge), id = event.target.value;
  if (fortuneSpinning || !state.fortuneUnlocked || state.fortunePending || !Number.isInteger(index) || index < 0 || index >= state.fortuneWedges.length || !Object.hasOwn(FORTUNE_WEDGES, id)) return;
  const next = [...state.fortuneWedges]; next[index] = id;
  if (fortuneUsed(next) <= fortuneCapacity()) state.fortuneWedges = next;
  save(); render();
});

// Expeditions share the trial lock, but have their own completion and treasure ledger.
const EXPEDITION_ROOMS = {
  gallery: { name: 'Weighted Gallery', exponent: .82, seconds: 420, treasure: 1, relic: 0, detail: 'Gentler timer; earn a Prism (+0.03 to room exponents).' },
  vault: { name: 'Sealed Vault', exponent: .70, seconds: 360, treasure: 3, relic: 1, detail: 'Severe deduction; earn a Scarab (×2 token rewards in this expedition).' },
  stairs: { name: 'Collapsing Stairs', exponent: .95, seconds: 180, treasure: 2, relic: 2, detail: 'Short timer; earn an Hourglass (+30 seconds to future rooms).' }
};
function validExpedition(e) {
  return e === null || isSaveObject(e) && Object.keys(e).sort().join(',') === 'floor,relics,room,treasure'
    && Number.isInteger(e.floor) && e.floor >= 0 && e.floor < 8
    && Number.isSafeInteger(e.treasure) && e.treasure >= 0 && e.treasure <= 108
    && ['', 'gallery', 'vault', 'stairs'].includes(e.room)
    && Array.isArray(e.relics) && e.relics.length === 3 && e.relics.every(n => Number.isInteger(n) && n >= 0 && n <= 8)
    && e.relics.reduce((a, b) => a + b, 0) === e.floor;
}
function expeditionRoom() { return EXPEDITION_ROOMS[state.expedition.room]; }
function expeditionGoal() { return D(10).pow(33 + state.expedition.floor * 3); }
function expeditionMultiplier(kind) {
  return D(1.1).pow(state.expeditionUpgrades[kind]).times(kind === 1 && state.expedition ? D(2).pow(state.expedition.relics[1]) : 1);
}
function startExpedition() {
  if (!state.pyramidUnlocked || state.activeChallenge || state.gainZeroActive) return;
  resetCreditRun();
  state.expedition = { floor: 0, room: '', treasure: 0, relics: [0, 0, 0] };
  state.activeChallenge = 'expedition'; state.challengeEndsAt = 0;
  activeTab = 'pyramid';
}
function enterExpeditionRoom(id) {
  const e = state.expedition, room = EXPEDITION_ROOMS[id];
  if (!e || e.room || !room || state.gainZeroActive) return;
  resetCreditRun(); e.room = id;
  state.challengeEndsAt = Date.now() + Math.max(60, room.seconds - e.floor * 20 + e.relics[2] * 30 + state.expeditionUpgrades[2] * 10) * 1000;
}
function endExpedition(bank) {
  const e = state.expedition;
  if (!e || bank && (e.room || !e.floor)) return;
  if (bank) state.expeditionSeals += e.treasure;
  state.expedition = null; state.activeChallenge = ''; state.challengeEndsAt = 0;
  toast(bank ? `Expedition banked · +${e.treasure} seals` : 'Expedition lost · Unbanked treasure and relics lost');
}
function finishExpeditionRoom() {
  const e = state.expedition;
  if (!e?.room) return;
  if (Date.now() >= state.challengeEndsAt) { endExpedition(false); save(); render(); return; }
  if (state.gainZeroActive || lt(state.tokens, expeditionGoal())) return;
  const room = expeditionRoom();
  e.floor++; e.treasure += room.treasure * e.floor; e.relics[room.relic]++;
  state.expeditionBest = Math.max(state.expeditionBest, e.floor);
  resetCreditRun(); e.room = ''; state.challengeEndsAt = 0;
  if (e.floor === 8) endExpedition(true);
  else toast(`Floor ${e.floor} cleared · Bank ${e.treasure} seals or risk another floor`);
  save(); render();
}
function renderExpedition() {
  const panel = document.getElementById('expedition-panel'), e = state.expedition;
  panel.hidden = !state.pyramidUnlocked;
  document.getElementById('expedition-status').textContent = e
    ? `Floor ${e.floor + 1}/8 · ${e.room ? expeditionRoom().name + ' · ' + Math.max(0, Math.ceil((state.challengeEndsAt - Date.now()) / 1000)) + 's remaining' : 'Choose a route'} · ${e.treasure} unbanked seals · Relics: ${e.relics[0]} Prisms, ${e.relics[1]} Scarabs, ${e.relics[2]} Hourglasses`
    : `Best: ${state.expeditionBest}/8 floors · ${state.expeditionSeals} banked seals`;
  document.getElementById('expedition-start').disabled = !!state.activeChallenge || state.gainZeroActive;
  document.getElementById('expedition-bank').disabled = !e || !!e.room || !e.floor;
  document.getElementById('expedition-abandon').disabled = !e;
  document.getElementById('expedition-routes').hidden = !e || !!e.room;
  for (const [id, room] of Object.entries(EXPEDITION_ROOMS)) {
    const button = document.querySelector(`[data-expedition-room="${id}"]`);
    button.disabled = !e || !!e.room || state.gainZeroActive;
    if (e) button.textContent = `${room.name} · P$ gain ^${Math.min(1, room.exponent + e.relics[0] * .03).toFixed(2)} · ${Math.max(60, room.seconds - e.floor * 20 + e.relics[2] * 30 + state.expeditionUpgrades[2] * 10)}s · +${room.treasure * (e.floor + 1)} seals · Goal ${fmt(expeditionGoal())} tokens`;
  }
  for (let i = 0; i < 3; i++) {
    const level = state.expeditionUpgrades[i], b = document.querySelector(`[data-expedition-upgrade="${i}"]`);
    b.textContent = `${['Production ×1.1 per level', 'Token & credit rewards ×1.1 per level', 'Supplies +10s per room per level'][i]} · ${level}/20 · ${level === 20 ? 'Complete' : (5 * (level + 1)) + ' seals'}`;
    b.disabled = !!e || level >= 20 || state.expeditionSeals < 5 * (level + 1);
  }
}
document.getElementById('expedition-panel').addEventListener('click', event => {
  const b = event.target.closest('button'); if (!b || b.disabled) return;
  if (b.id === 'expedition-start') startExpedition();
  if (b.id === 'expedition-bank') endExpedition(true);
  if (b.id === 'expedition-abandon') endExpedition(false);
  if (b.dataset.expeditionRoom) enterExpeditionRoom(b.dataset.expeditionRoom);
  if (b.dataset.expeditionUpgrade !== undefined && !state.expedition) {
    const i = Number(b.dataset.expeditionUpgrade), cost = 5 * (state.expeditionUpgrades[i] + 1);
    if (state.expeditionUpgrades[i] < 20 && state.expeditionSeals >= cost) { state.expeditionSeals -= cost; state.expeditionUpgrades[i]++; }
  }
  save(); render();
});
// Only token resets and room completion are available until the expedition ends.
for (const id of ['data-prestige-button', 'spark-prestige-button', 'ascendance-prestige-button', 'token-ascendance-button']) {
  document.getElementById(id).addEventListener('click', event => {
    if (state.expedition) event.stopImmediatePropagation();
  }, true);
}

// Expansion progress uses additive save fields so older saves retain their progress.
const ACHIEVEMENTS = {
  over9000: ['its over 9000', 'Hold more than 1e9000 of any currency.', () => ['balance', 'tokens', 'credits', 'data', 'alpha', 'ascendance', 'darkMatter', 'epsilon', 'spark', 'fishPoints', 'ballPoints', 'fortuneTokens', 'fortuneCharges'].some(key => gt(state[key], '1e9000'))],
  neutral: ['A resounding ×1', 'Buy Neutral multiplier.', () => state.alphaNeutralBought],
  cube: ['Thinking inside the box', 'Reach Cube level 10.', () => state.cubeLevel >= 10],
  combo: ['Two problems at once', 'Complete a combined Pyramid trial.', () => state.completedCombos.length > 0],
  reset: ['Have we met before?', 'Ascend once.', () => state.totalAscendances > 0],
  burst: ['Acceptable workplace temperature', 'Activate a full-charge Spark burst.', () => false],
  research: ['Peer reviewed by nobody', 'Reach research level 5.', () => state.researchLevel === 5]
};
function awardAchievement(id) {
  if (!state.achievements.includes(id)) { state.achievements.push(id); toast(`Achievement: ${ACHIEVEMENTS[id][0]}`); }
}
function checkAchievements() { for (const [id, info] of Object.entries(ACHIEVEMENTS)) if (info[2]()) awardAchievement(id); }
function applyAscendanceMilestones() {
  if (state.totalAscendances >= 1) { state.printer = true; state.press = true; }
  if (state.totalAscendances >= 3) { state.expansionUnlocked = true; state.maxBuyUnlocked = true; }
  if (state.totalAscendances >= 5) { state.creditEngine = true; state.cubeUnlocked = true; state.pyramidUnlocked = true; }
  if (state.totalAscendances >= 10) { state.automationsUnlocked = true; state.automationBought.fill(true); state.automationActive.fill(true); }
}
function presetUnlocked(mode) {
  return mode === 'off' || state.automationsUnlocked && (mode === 'fast' || mode === 'save' && state.completedChallenges.length >= 3 || mode === 'push' && state.totalAscendances >= 1);
}
function presetAllowsPurchase(layer, cost, balance) {
  return state.automationPresets[layer] !== 'save' || D(cost).lte(D(balance).times(1 - state.automationReserve[layer] / 100));
}
function runPresetResets(now) {
  // No automatic trial completion or destructive resets during challenges.
  if (!state.automationsUnlocked || state.activeChallenge) return;
  ['prestige-button', 'credit-prestige-button'].forEach((id, layer) => {
    const mode = state.automationPresets[layer];
    if (!presetUnlocked(mode) || !['fast', 'push'].includes(mode)) return;
    const interval = state.automationSeconds[layer] * (mode === 'push' ? 5 : 1) * 1000;
    const ready = layer ? gte(state.tokens, '1e33') : gte(state.balance, nextGoal());
    if (ready && now - state.automationLastReset[layer] >= interval) (layer ? performCreditPrestige : performTokenPrestige)();
  });
}
function cubeTargetAvailable(target) { return state.cubeUnlocked && (target === 'distance' ? state.skillUpgradeLevels[37] > 0 : target === 'skill' ? state.skillUpgradeLevels[39] > 0 : target === 'genTime' ? state.skillUpgradeLevels[40] > 0 : target === 'ascendance' ? state.ascCubeAscendance : target === 'alpha' ? state.ascCubeAlpha : ['points', 'tokens', 'credits'].includes(target)); }
function loadoutSlots() { return state.totalAscendances >= 3 ? 3 : state.totalAscendances >= 1 ? 2 : 1; }
const expansionPanel = document.createElement('section');
expansionPanel.id = 'expansion-panel';
expansionPanel.className = 'expansion-panel';
document.querySelector('.prestige').before(expansionPanel);
expansionPanel.innerHTML = `
<details open><summary>Discoveries &amp; mastery</summary>
<div id="upgrade-refund-feature"><h3>Upgrade refunds</h3><p>Unbuy purchased upgrades one level at a time. The currency spent on the removed level is returned, unless it was bought with a free run or Ascendance milestone.</p><div id="upgrade-refund-list"></div></div>
<div id="loadout-feature"><h3>Cube loadouts</h3><p>Save a target, then restore it in one click. Slots unlock with the Cube, 1 Ascendance, and 3 Ascendances. Cube levels and clicks are shared.</p><div id="loadout-slots"></div></div>
<div id="combo-feature"><h3>Combined Pyramid trials</h3><p>Pair completed trials. Reach 1e33 tokens under both restrictions, then credit prestige. Each unique pair adds +10% to token and credit rewards. Starting clears credits and the credit run.</p><label>Deduction <select id="combo-deduction">${[1,2,3].map(i => `<option value="deduction${i}">Deduction ${i}</option>`).join('')}</select></label>
<label>Time limit <select id="combo-time">${[1,2,3].map(i => `<option value="time${i}">Time Limit ${i}</option>`).join('')}</select></label><button id="start-combo">Start combined trial</button><p id="combo-progress"></p></div>
<div id="research-feature"><h3>Data research</h3><p>Requires all five lore records. Choose one branch: Production doubles P$/sec per level; Resets doubles token and credit reset rewards per level; Automation adds one autobuyer pass per tick per level. Levels cost 10, 20, 40, 80, 160 Data. Switch branches freely; Ascendance clears research and refunds nothing.</p><select id="research-branch"><option value="none">Choose research</option><option value="production">Production</option><option value="resets">Resets</option><option value="automation">Automation</option></select><button id="buy-research">Research</button><p id="research-progress"></p></div>
<div id="preset-feature"><h3>Automation presets</h3><p>Uses purchased, active autobuyers. Fast resets unlocks with Automations; Save for next upgrade after 3 trials; Long push after 1 Ascendance. Off keeps ordinary autobuyers running. Fast resets uses your interval; Long push waits 5× longer. Save mode keeps a reserve and never resets. Trials always disable automatic resets.</p>${['P$ → tokens','Tokens → credits'].map((name, i) => `<fieldset><legend>${name}</legend><select id="preset-${i}"><option value="off">Off</option><option value="fast">Fast resets</option><option value="save">Save for next upgrade</option><option value="push">Long push</option></select><label>Reset interval (seconds) <input id="preset-seconds-${i}" type="number" min="5" max="3600"></label><label>Reserve % <input id="preset-reserve-${i}" type="number" min="0" max="90"></label></fieldset>`).join('')}</div>
<div id="burst-feature"><h3>Spark charge &amp; burst</h3><p>Production charges 1% every 3 seconds after your first Spark reset. Spend 25%, 50%, or all stored charge for 30 seconds of ×(1 + charge/25) P$/sec, up to ×5. Charging pauses during bursts.</p><p id="burst-progress"></p>${[25,50,100].map(n => `<button data-burst="${n}">${n === 100 ? 'Spend all charge' : `Spend ${n}%`}</button>`).join('')}</div>
<h3>Ascendance milestones</h3><p id="asc-milestones"></p>
<h3>Questionable achievements</h3><p>Three achievements unlock Gold; six unlock Violet. Rewards are cosmetic.</p><ul id="achievement-list"></ul><label>Theme <select id="achievement-theme"><option value="default">Default</option><option value="gold">Gold</option><option value="violet">Violet</option></select></label>
</details>`;
function renderExpansion() {
  renderExpedition();
  renderFortune();
  renderIcosahedron();
  const refundNames = { balance: 'P$', tokens: 'tokens', credits: 'C$', data: '𝔻', spark: '⊹', fishPoints: '🐟', ascendance: 'ᛥ' };
  document.getElementById('upgrade-refund-list').innerHTML = refundUpgradeRows().map(row =>
    `<p><span>${row.name}${row.kept ? ' · no currency refund' : ` · refund ${fmt(row.cost)} ${refundNames[row.currency] || row.currency}`}</span> <button type="button" data-unbuy="${row.id}">Unbuy</button></p>`
  ).join('') || '<p>No purchased upgrades to refund.</p>';
  for (const [id, visible] of [['loadout',state.cubeUnlocked],['combo',state.pyramidUnlocked],['research',state.dataLore.every(Boolean)],['preset',state.automationsUnlocked],['burst',state.sparkPrestiges > 0]]) document.getElementById(`${id}-feature`).hidden = !visible;
  document.getElementById('loadout-slots').innerHTML = Array.from({length:3}, (_,i) => `<p>Slot ${i+1}: ${state.cubeLoadouts[i] || 'Empty'} <button data-save-loadout="${i}" ${i >= loadoutSlots() ? 'disabled' : ''}>Save current target</button> <button data-load-loadout="${i}" ${i >= loadoutSlots() || !cubeTargetAvailable(state.cubeLoadouts[i]) ? 'disabled' : ''}>Load</button></p>`).join('');
  document.getElementById('combo-progress').textContent = `${state.completedCombos.length}/9 pairs complete: ${state.completedCombos.map(id => challengeNames[id]).join(', ') || 'none'}`;
  const combo = `${document.getElementById('combo-deduction').value}+${document.getElementById('combo-time').value}`;
  document.getElementById('start-combo').disabled = !!state.activeChallenge || state.completedCombos.includes(combo) || !combo.split('+').every(id => state.completedChallenges.includes(id));
  document.getElementById('research-branch').value = state.researchBranch;
  document.getElementById('research-progress').textContent = `Level ${state.researchLevel}/5 · ${state.researchBranch}`;
  document.getElementById('buy-research').textContent = state.researchLevel >= 5 ? 'Research complete' : `${10 * 2 ** state.researchLevel} Data`;
  document.getElementById('buy-research').disabled = state.researchLevel >= 5 || state.researchBranch === 'none' || lt(state.data, 10 * 2 ** state.researchLevel);
  for (let i = 0; i < 2; i++) {
    const select = document.getElementById(`preset-${i}`); select.value = state.automationPresets[i];
    for (const option of select.options) option.disabled = !presetUnlocked(option.value);
    for (const [suffix, values] of [['seconds',state.automationSeconds],['reserve',state.automationReserve]]) { const input = document.getElementById(`preset-${suffix}-${i}`); if (document.activeElement !== input) input.value = values[i]; }
  }
  const bursting = Date.now() < state.sparkBurstUntil;
  document.getElementById('burst-progress').textContent = `${state.sparkCharge.toFixed(1)}% charged${bursting ? ` · ×${state.sparkBurstPower} burst: ${Math.ceil((state.sparkBurstUntil-Date.now())/1000)}s` : ''}`;
  expansionPanel.querySelectorAll('[data-burst]').forEach(b => { b.disabled = bursting || state.sparkCharge < (Number(b.dataset.burst) === 100 ? 1 : Number(b.dataset.burst)); });
  document.getElementById('asc-milestones').textContent = [[1,'Start resets with both printers'],[3,'Keep Expansion and Max Buy'],[5,'Start with Credit engine, Cube, and Pyramid'],[10,'Start with all automations']].map(([n,label]) => `${state.totalAscendances >= n ? '✓' : '○'} ${n}: ${label}`).join(' · ');
  document.getElementById('achievement-list').innerHTML = Object.entries(ACHIEVEMENTS).map(([id, info]) => `<li>${state.achievements.includes(id) ? '✓' : '○'} ${info[0]} — ${info[1]}</li>`).join('');
  const theme = document.getElementById('achievement-theme'); theme.value = state.achievementTheme;
  theme.options[1].disabled = state.achievements.length < 3; theme.options[2].disabled = state.achievements.length < 6;
  document.body.dataset.achievementTheme = state.achievementTheme;
}
expansionPanel.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button || button.disabled) return;
  if (button.dataset.unbuy !== undefined) {
    if (unbuyUpgrade(button.dataset.unbuy)) { render(); save(); }
    return;
  }
  if (button.dataset.saveLoadout !== undefined && state.cubeUnlocked) state.cubeLoadouts[Number(button.dataset.saveLoadout)] = state.cubeTarget;
  if (button.dataset.loadLoadout !== undefined) { const target = state.cubeLoadouts[Number(button.dataset.loadLoadout)]; if (cubeTargetAvailable(target)) state.cubeTarget = target; }
  if (button.id === 'start-combo' && state.pyramidUnlocked && !state.activeChallenge) {
    const id = `${document.getElementById('combo-deduction').value}+${document.getElementById('combo-time').value}`;
    if (state.completedCombos.includes(id) || !id.split('+').every(v => state.completedChallenges.includes(v))) return;
    state.credits = D(0); resetCreditRun(); state.activeChallenge = id; state.challengeEndsAt = Date.now() + challengeDuration(id) * 60000; activeTab = 'pyramid';
  }
  if (button.id === 'buy-research' && state.dataLore.every(Boolean) && state.researchBranch !== 'none' && state.researchLevel < 5) {
    const cost = 10 * 2 ** state.researchLevel; if (gte(state.data, cost)) { state.data = minus(state.data, cost); state.researchLevel++; }
  }
  if (button.dataset.burst && state.sparkPrestiges > 0 && Date.now() >= state.sparkBurstUntil) {
    const amount = Number(button.dataset.burst) === 100 ? state.sparkCharge : Number(button.dataset.burst);
    if (amount < 1 || amount > state.sparkCharge) return;
    if (amount === 100) awardAchievement('burst');
    state.sparkCharge -= amount; state.sparkBurstPower = 1 + amount / 25; state.sparkBurstUntil = Date.now() + 30000;
  }
  checkAchievements(); save(); render();
});
expansionPanel.addEventListener('change', event => {
  const el = event.target;
  if (el.id === 'research-branch' && state.dataLore.every(Boolean)) state.researchBranch = el.value;
  for (let i=0;i<2;i++) {
    if (el.id === `preset-${i}` && presetUnlocked(el.value)) { state.automationPresets[i] = el.value; state.automationLastReset[i] = Date.now(); }
    if (el.id === `preset-seconds-${i}`) state.automationSeconds[i] = Math.max(5, Math.min(3600, Number(el.value) || 30));
    if (el.id === `preset-reserve-${i}`) state.automationReserve[i] = Math.max(0, Math.min(90, Number(el.value) || 0));
  }
  if (el.id === 'achievement-theme' && (el.value === 'default' || el.value === 'gold' && state.achievements.length >= 3 || el.value === 'violet' && state.achievements.length >= 6)) state.achievementTheme = el.value;
  save(); render();
});
applyAscendanceMilestones();

let lastTick = Date.now();
function runAutomations() {
  const buyPointsUpgrade = (index, unlocked, alreadyBought, cost, action, free = false) => {
    if (!presetAllowsPurchase(0, cost, state.balance) || !state.automationActive[index] || !unlocked || alreadyBought || lt(state.balance, cost)) return;
    if (!free) state.balance = minus(state.balance, cost);
    action();
  };
  buyPointsUpgrade(0, true, state.printer, 0, () => { state.printer = true; });
  buyPointsUpgrade(1, state.printer, state.press, pointCost(10), () => { state.press = true; });
  buyPointsUpgrade(2, state.press, state.multiplierLevel >= upgradeLevelMax(), multiplierCost(), () => { state.multiplierLevel += 1; }, state.freeRunUpgrades);
  buyPointsUpgrade(3, state.press, state.incomeLevel >= upgradeLevelMax(), incomeCost(), () => { state.incomeLevel += 1; }, state.freeRunUpgrades);
  buyPointsUpgrade(4, state.multiplierLevel > 0, state.powerLevel >= powerMax(), powerCost(), () => { state.powerLevel += 1; });
  buyPointsUpgrade(5, state.incomeLevel > 0, state.clickLevel >= upgradeLevelMax(), clickCost(), () => { state.clickLevel += 1; });
  buyPointsUpgrade(6, state.expansionUnlocked, state.logLevel >= 3, logCost(), () => { state.logLevel += 1; });
  buyPointsUpgrade(7, state.expansionUnlocked, state.exponentLevel >= exponentMax(), exponentCost(), () => { state.exponentLevel += 1; });
  buyPointsUpgrade(8, state.expansionUnlocked, state.capLevel >= upgradeLevelMax(), capCost(), () => { state.capLevel += 1; }, state.freeRunUpgrades);
  buyPointsUpgrade(9, state.expansionUnlocked && state.creditExponentLevel > 0, state.exponentCapLevel >= 5, exponentCapCost(), () => { state.exponentCapLevel += 1; });
  if (presetAllowsPurchase(1, tokenAmplifierCost(), state.tokens) && state.automationActive[10] && gte(state.tokens, tokenAmplifierCost()) && state.tokenMultiplierLevel < 10) {
    state.tokens = minus(state.tokens, tokenAmplifierCost()); state.tokenMultiplierLevel += 1;
  }
  if (presetAllowsPurchase(1, expansionCost(), state.tokens) && state.automationActive[11] && state.tokenBoostLevel > 0 && gte(state.tokens, expansionCost()) && !state.expansionUnlocked) {
    state.tokens = minus(state.tokens, expansionCost()); state.expansionUnlocked = true;
  }
}
setInterval(() => {
  const now = Date.now();
  const elapsed = Math.max(0, (now - lastTick) / 1000);
  lastTick = now;
  tickEpsilon(elapsed);
  tickSkill(elapsed);
  updateAlphaBouncyBall(elapsed);
  runAutomations();
  if (state.researchBranch === 'automation') for (let i = 0; i < state.researchLevel; i++) runAutomations();
  runPresetResets(now);
  if (state.sparkPrestiges > 0 && rate().gt(0) && now >= state.sparkBurstUntil) state.sparkCharge = Math.min(100, state.sparkCharge + elapsed / 3 * kirbyBonus('spark'));
  if (kirbyAvailable() && state.kirbyAbility === 'stone' && state.cubeUnlocked) {
    if (state.kirbyStoneTarget !== state.cubeTarget) state.kirbyStoneSeconds = 0;
    state.kirbyStoneTarget = state.cubeTarget;
    state.kirbyStoneSeconds = Math.min(300, state.kirbyStoneSeconds + elapsed);
  }
  checkAchievements();
  if (state.cubeUnlocked && state.ascCubeAutoclicker) addCubeClicks(cubeClickGain().times(elapsed));
  const earned = rate().times(elapsed);
  if (state.expedition?.room && now >= state.challengeEndsAt) endExpedition(false);
  if (state.activeChallenge && state.challengeEndsAt && now >= state.challengeEndsAt) { const name = challengeNames[state.activeChallenge]; state.activeChallenge = ''; state.challengeEndsAt = 0; toast(`${name} failed · Time expired`); }
  const passiveTokensEarned = tokenIncomeRate().times(elapsed);
  if (state.alphaGeneratorBought) changeAlpha(applyAlphaGain(cubeMultiplier('alpha').times(elapsed / 10)));
  if (state.alphaMazeUnlocked) {
    const mazeAlphaRate = (state.alphaMazeUpgrades[5] ? 1 : 0) + (state.alphaMazeUpgrades[10] ? 5 : 0);
    if (mazeAlphaRate) changeAlpha(applyAlphaGain(cubeMultiplier('alpha').times(mazeAlphaRate * elapsed)));
  }
  if (state.darkMatter3Bought) {
    state.darkMatterFlipTimer += elapsed;
    while (state.darkMatterFlipTimer >= state.darkMatterFlipDuration) {
      state.darkMatterFlipTimer -= state.darkMatterFlipDuration;
      if (Math.random() < 0.5) {
        state.darkMatterCoinBoost = state.darkMatterCoinBoost.times(2);
        if (state.darkMatter4Bought) state.darkMatterFlipDuration += 1;
      } else {
        state.darkMatterCoinBoost = D(1);
        state.darkMatterFlipDuration = 1;
      }
    }
  }
  const darkMatterEarned = darkMatterRate().times(elapsed);
  if (darkMatterEarned.gt(0)) state.darkMatter = plus(state.darkMatter, darkMatterEarned);
  if (earned.gt(0)) {
    state.balance = plus(state.balance, earned);
    state.runEarned = plus(state.runEarned, earned);
    state.lifetime = plus(state.lifetime, earned);
  }
  if (gt(passiveTokensEarned, 0)) state.tokens = plus(state.tokens, passiveTokensEarned);
  render();
  save();
}, 250);
render();

const saveTools = document.querySelector('#more-menu');

function isSaveObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function isValidSave(snapshot) {
  if (!isSaveObject(snapshot) || !Object.hasOwn(snapshot, 'balance') || !Object.hasOwn(snapshot, 'runEarned')) return false;
  if ((snapshot.activeChallenge === 'expedition') !== Boolean(snapshot.expedition)) return false;
  return Object.entries(snapshot).every(([key, value]) => {
    if (!Object.hasOwn(initialState, key)) return false;
    if (CURRENCY_KEYS.includes(key)) {
      return (typeof value === 'string' && value.trim() !== '' || typeof value === 'number')
        && D(value).isFinite() && D(value).gte(0);
    }
    if (key === 'skillUpgradeLevels') {
      const legacyMax = [1, 10, 2, 10, 10, 10, 10, 10, 10, 10];
      if (!Array.isArray(value) || ![10, 12, 20, 24, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41].includes(value.length)) return false;
      const maxLevels = value.length === 10 ? legacyMax : SKILL_UPGRADE_MAX;
      return value.every((level, index) => Number.isSafeInteger(level) && level >= 0
        && level <= (value.length !== 10 && index === 2 ? Number.MAX_SAFE_INTEGER : maxLevels[index]))
        && (value.length === 10 || value[1] <= 20 + value[4] * 2 && value[4] <= 20 + value[11] * 3);
    }
    if (key === 'skillCyanSquareCounts') return Array.isArray(value) && value.length === 3 && value.every(count => Number.isSafeInteger(count) && count >= 0 && count <= 4);
    if (key === 'totalSkillPrestiges') return Number.isSafeInteger(value) && value >= 0;
    if (key === 'skillUnlocked') return typeof value === 'boolean';
    if (key === 'genTime') return Number.isFinite(value) && value >= 0;
    if (key === 'skillFuelRemaining') return Number.isFinite(value) && value >= 0 && value <= 35;
    if (key === 'skillFuelCooldown') return Number.isFinite(value) && value >= 0 && value <= 180;
    if (key === 'epsilonOctahedrons') return Array.isArray(value) && value.length <= 3 && value.every(n => Number.isInteger(n) && n >= 1 && n <= 9);
    if (key === 'epsilonOctahedronTimer') return Number.isFinite(value) && value >= 0 && value < 5;
    if (key === 'fishGainLevel') return Number.isInteger(value) && value >= 0 && value <= 2;
    if (key === 'redFishLevel' || key === 'fishAlphaLevel') return Number.isInteger(value) && value >= 0 && value <= 1;
    if (key === 'fishTimingLevel') return Number.isInteger(value) && value >= 0 && value <= 5;
    if (key === 'fishGoldenLevel') return Number.isInteger(value) && value >= 0 && value <= 5 && (!value || snapshot.redFishLevel > 0);
    if (key === 'fishSchoolLevel') return Number.isInteger(value) && value >= 0 && value <= 10 && (!value || snapshot.fishGainLevel >= 2);
    if (key === 'alphaMazeUpgrades') return Array.isArray(value) && value.length === 12 && value.every(item => typeof item === 'boolean');
    if (key === 'alphaMazeX' || key === 'alphaMazeY') return Number.isInteger(value) && value >= 0 && value < 31;
    if (key === 'alphaMazeSeen') return Array.isArray(value) && value.length <= 961 && value.every(item => Number.isInteger(item) && item >= 0 && item < 961);
    if (key === 'sectionOctahedrons') return Array.isArray(value) && value.length <= 30 && value.every(id => typeof id === 'string' && /^upgrade-[a-z0-9-]{1,80}$/.test(id));
    if (key === 'sectionOctahedronTimer') return Number.isFinite(value) && value >= 0 && value < 5;
    if (key === 'pointUpgrade22Level') return Number.isInteger(value) && value >= 0 && value <= 2;
    if (key === 'pointUpgrade23Level') return Number.isInteger(value) && value >= 0 && value <= 30;
    if (key === 'tokenRoyaltyLevel') return Number.isInteger(value) && value >= 0 && value <= 5;
    if (key === 'tokenSingularityLevel' || key === 'creditCoreLevel' || key === 'ascendanceCoreLevel') return Number.isInteger(value) && value >= 0 && value <= 5;
    if (key === 'creditVaultLevel' || key === 'ascendantForgeLevel') return Number.isInteger(value) && value >= 0 && value <= 10;
    if (key === 'ballPointGainBought') return typeof value === 'boolean';
    if (key === 'ballPointGainLevel') return Number.isInteger(value) && value >= 0 && value <= 10;
    if (key === 'ballCustomization') {
      const optionKeys = { poison: 'ballPoisonBought', homing: 'ballHomingBought', twins: 'ballTwinsBought', speedy: 'ballSpeedyBought' };
      return Array.isArray(value) && value.length <= (snapshot.ballDualCustomizationBought ? 2 : 1)
        && new Set(value).size === value.length && value.every(option => Object.hasOwn(optionKeys, option) && snapshot[optionKeys[option]])
        && (snapshot.ballCustomizationBought || value.length === 0);
    }
    if (key === 'ballPoisonTimers') return Array.isArray(value) && value.length <= 10000 && value.every(timer => Number.isFinite(timer) && timer >= 0 && timer <= 5);
    if (key.startsWith('epsilonUpgrade') && key.endsWith('Level')) {
      const index = Number(key.match(/\d+/)?.[0]);
      return Number.isInteger(value) && value >= 0 && value <= EPSILON_UPGRADE_MAX[index];
    }
    if (['npcProgress', 'npcTalks'].includes(key)) return Array.isArray(value) && value.length === 3 && value.every(n => Number.isSafeInteger(n) && n >= 0 && n <= (key === 'npcProgress' ? 3 : 1000000));
    if (key === 'expedition') return validExpedition(value);
    if (key === 'expeditionBest') return Number.isInteger(value) && value >= 0 && value <= 8;
    if (key === 'expeditionUpgrades') return Array.isArray(value) && value.length === 3 && value.every(n => Number.isInteger(n) && n >= 0 && n <= 20);
    if (key === 'dieStance') return ['balanced', 'guarded', 'daring'].includes(value) && (value !== 'daring' || snapshot.dieFaces?.length >= 5);
    if (key === 'dieFaces') return Array.isArray(value) && value.length <= 20 && new Set(value).size === value.length && value.every(n => Number.isInteger(n) && n >= 1 && n <= 20);
    if (key === 'dieUpgrades') return Array.isArray(value) && value.length === 3 && value.every(n => Number.isInteger(n) && n >= 0 && n <= 5);
    if (key === 'dieHistory') return Array.isArray(value) && value.length <= 8 && value.every(text => typeof text === 'string' && text.length <= 400);
    const fallback = initialState[key];
    if (['blackjackDeck', 'blackjackPlayer', 'blackjackDealer'].includes(key)) return Array.isArray(value) && value.length <= 52 && new Set(value).size === value.length && value.every(n => Number.isInteger(n) && n >= 0 && n < 52);
    if (key === 'alphaTerms') return value === null || isSaveObject(value) && Object.keys(value).length === 3 && ['base', 'e', 'pi'].every(k => typeof value[k] === 'string' && value[k].trim() !== '' && D(value[k]).isFinite());
    if (key === 'blackjackStakeKind') return ['base', 'e', 'pi'].includes(value);
    if (key === 'prestigeAnimation') return PRESTIGE_STYLES.includes(value);
    if (key === 'kirbyAbility') return ['beam', 'mirror', 'spark', 'stone', 'fisher'].includes(value);
    if (key === 'kirbyStoneTarget') return ['points', 'tokens', 'credits', 'ascendance', 'alpha'].includes(value);
    if (key === 'kirbyFullness') return Number.isInteger(value) && value >= 0 && value <= 100;
    if (key === 'kirbyStoneSeconds') return Number.isFinite(value) && value >= 0 && value <= 300;
    if (key === 'kirbyCatches') return Number.isInteger(value) && value >= 0 && value <= 4;
    if (key === 'fortuneHints') return Number.isInteger(value) && value >= 0 && value <= FORTUNE_HINTS.length;
    if (key === 'fortuneClue') return Number.isInteger(value) && value >= 0 && value <= 4;
    if (key === 'fortuneWedges') return Array.isArray(value) && value.length >= 4 && value.length <= 6 && value.every(v => Object.hasOwn(FORTUNE_WEDGES, v)) && value.reduce((n, v) => n + FORTUNE_WEDGES[v].space, 0) <= 10 + 2 * (snapshot.fortuneFrame || 0) && value.length <= 4 + Math.floor((snapshot.fortuneFrame || 0) / 2);
    if (['fortuneFrame', 'fortuneQuality'].includes(key)) return Number.isInteger(value) && value >= 0 && value <= 4;
    if (key === 'fortuneCharges') return Number.isInteger(value) && value >= 0 && value <= 100;
    if (key === 'fortuneMultiplier') return Number.isInteger(value) && value >= 1 && value <= 8;
    if (key === 'fortuneSeconds') return Number.isInteger(value) && value >= 0 && value <= 120;
    if (key === 'fortuneRefunds') return Number.isInteger(value) && value >= 0 && value <= 2;
    if (key === 'fortuneStreak') return Number.isInteger(value) && value >= 0 && value <= 3;
    if (key === 'fortuneLast') return ['', 'blank'].includes(value) || Object.hasOwn(FORTUNE_WEDGES, value);
    if (key === 'icosahedronResult') return typeof value === 'string' && value.length <= 300;
    if (key === 'fortuneResult') return typeof value === 'string' && value.length <= 200;
    if (key === 'cubeLoadouts') return Array.isArray(value) && value.length === 3 && value.every(v => ['', 'points', 'tokens', 'credits', 'ascendance', 'alpha', 'distance', 'skill', 'genTime'].includes(v));
    if (key === 'researchBranch') return ['none', 'production', 'resets', 'automation'].includes(value);
    if (key === 'researchLevel') return Number.isInteger(value) && value >= 0 && value <= 5;
    if (key === 'completedCombos') return Array.isArray(value) && value.every(v => v.includes('+') && Object.hasOwn(challengeNames, v));
    if (key === 'achievements') return Array.isArray(value) && value.every(v => Object.hasOwn(ACHIEVEMENTS, v));
    if (key === 'achievementTheme') return ['default', 'gold', 'violet'].includes(value);
    if (key === 'automationPresets') return Array.isArray(value) && value.length === 2 && value.every(v => ['off', 'fast', 'save', 'push'].includes(v));
    if (['automationSeconds', 'automationReserve', 'automationLastReset'].includes(key)) return Array.isArray(value) && value.length === 2 && value.every(v => Number.isFinite(v) && v >= 0) && (key !== 'automationReserve' || value.every(v => v <= 90)) && (key !== 'automationSeconds' || value.every(v => v >= 5 && v <= 3600));
    if (key === 'sparkCharge') return Number.isFinite(value) && value >= 0 && value <= 100;
    if (key === 'sparkBurstPower') return Number.isFinite(value) && value >= 1 && value <= 5;
    if (key === 'priceOrigins') {
      return isSaveObject(value) && Object.values(value).every(n => Number.isFinite(n) && n >= 0);
    }
    if (key === 'activeChallenge') return value === '' || Object.hasOwn(challengeNames, value);
    if (key === 'cubeTarget') return ['points', 'tokens', 'credits', 'ascendance', 'alpha', 'distance', 'skill', 'genTime'].includes(value);
    if (key === 'completedChallenges') return Array.isArray(value) && value.every(id => Object.hasOwn(challengeNames, id));
    if (Array.isArray(fallback)) {
      return Array.isArray(value) && value.every(item => typeof item === typeof fallback[0]
        && (typeof item !== 'number' || Number.isSafeInteger(item) && item >= 0));
    }
    if (typeof fallback === 'number') {
      return Number.isFinite(value) && value >= 0
        && (key === 'darkMatterFlipTimer' || Number.isSafeInteger(value));
    }
    return typeof value === typeof fallback;
  });
}

saveTools.querySelector('#export-save').addEventListener('click', () => {
  const backup = JSON.stringify({ format: SAVE_KEY, state: JSON.parse(serializeState()) });
  const url = URL.createObjectURL(new Blob([backup], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'generic-incremental-save.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
const importFile = saveTools.querySelector('input[type=file]');
saveTools.querySelector('#import-save').addEventListener('click', () => importFile.click());
importFile.addEventListener('change', async () => {
  const [file] = importFile.files;
  importFile.value = '';
  if (!file) return;

  let backup;
  try {
    backup = JSON.parse(await file.text());
    if (backup?.format !== SAVE_KEY || !isValidSave(backup.state)) throw new Error('Invalid save');
  } catch {
    toast('Choose a valid Generic Incremental save file.');
    return;
  }
  if (!window.confirm('Replace your current progress with this save?')) return;
  try {
    if (saveConflict || localStorage.getItem(SAVE_KEY) !== savedSnapshot) {
      toast('Another tab updated this save. Close it and reload before importing.');
      return;
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify(backup.state));
  } catch {
    toast('Could not write the save to browser storage.');
    return;
  }
  window.location.reload();
});

document.getElementById('prestige-animation').addEventListener('change', event => {
  if (!PRESTIGE_STYLES.includes(event.target.value)) return;
  state.prestigeAnimation = event.target.value;
  render(); save();
});

// Walls belong to the visible page sections; hidden progression panels add no scroll.
document.querySelectorAll('.game-shell > section:not(.economy)').forEach(section => {
  const wall = document.createElement('div');
  wall.className = 'hard-mode-wall';
  wall.setAttribute('aria-hidden', 'true');
  section.before(wall);
});
document.getElementById('hard-mode').addEventListener('change', event => {
  state.hardMode = event.target.checked;
  render(); save();
});

const deepSettings = document.querySelector('#deep-settings');
document.querySelector('#open-deep-settings').addEventListener('click', () => deepSettings.showModal());

document.getElementById('copyright-mode').addEventListener('change', event => {
  state.copyrightMode = event.target.checked;
  state.kirbyBurstUntil = 0; state.kirbyStoneSeconds = 0;
  render(); save();
});
document.querySelectorAll('[data-kirby-feed]').forEach(b => b.addEventListener('click', () => feedKirby(b.dataset.kirbyFeed)));
document.querySelectorAll('[data-kirby-ability]').forEach(b => b.addEventListener('click', () => {
  const ability = b.dataset.kirbyAbility, now = Date.now();
  if (!kirbyAvailable() || !kirbyAbilities()[ability] || now < state.kirbySwitchAt || now < state.kirbyNapUntil) return;
  state.kirbyAbility = ability; state.kirbySwitchAt = now + 10000; state.kirbyStoneSeconds = 0;
  render(); save();
}));
document.getElementById('kirby-hypernova').addEventListener('click', () => {
  if (!kirbyAvailable() || state.kirbyFullness < 100 || Date.now() < state.kirbyNapUntil || !kirbyAbilities()[state.kirbyAbility]) return;
  state.kirbyFullness = 0; state.kirbyBurstUntil = Date.now() + 30000; state.kirbyNapUntil = state.kirbyBurstUntil + 60000;
  render(); save();
});

document.getElementById('scary-mode').addEventListener('change', event => {
  state.scaryModeActive = event.target.checked;
  render(); save();
});
