export type HouseType = "basic" | "standard" | "premium";

export type CostInput = {
  houseType: HouseType;
  area: number;
  pincode: string;
  floors?: number;
  interior?: boolean;
};

export type CostBreakdown = {
  cement: number;
  steel: number;
  sand: number;
  bricks: number;
  finishing: number;
  labor: number;
};

export type CostEstimateResult = {
  totalCost: number;
  costPerSqFt: number;
  area: number;
  houseType: HouseType;
  pincode: string;
  floors: number;
  interior: boolean;
  baseRate: number;
  metroAdjustmentPercent: number;
  floorAdjustmentPercent: number;
  interiorAdjustmentPercent: number;
  contingency: number;
  approvalsAndArchitectFees: number;
  temporaryInfrastructure: number;
  breakdown: CostBreakdown;
  breakdownPercentages: Record<keyof CostBreakdown, number>;
};

const BASE_RATE_BY_TYPE: Record<HouseType, number> = {
  basic: 1400,
  standard: 1800,
  premium: 2600,
};

const METRO_PINCODE_PREFIXES = new Set([
  "110", // Delhi
  "122", // Gurgaon
  "201", // Noida
  "400", // Mumbai
  "411", // Pune
  "500", // Hyderabad
  "560", // Bengaluru
  "600", // Chennai
  "700", // Kolkata
  "380", // Ahmedabad
]);

const COMPONENT_WEIGHTS = {
  cement: 16,
  steel: 25,
  sand: 13,
  bricks: 5,
  finishing: 32,
} as const;

const LABOR_PERCENT = 30;
const MATERIAL_PERCENT = 70;

const roundToRupee = (value: number) => Math.round(value);

const normalizeFloors = (value: number | undefined) => {
  if (!value || Number.isNaN(value)) return 1;
  return Math.max(1, Math.floor(value));
};

const pincodePrefix = (pincode: string) => pincode.trim().slice(0, 3);

const getMetroAdjustmentPercent = (pincode: string) =>
  METRO_PINCODE_PREFIXES.has(pincodePrefix(pincode)) ? 12 : 0;

const getFloorAdjustmentPercent = (floors: number) =>
  floors > 1 ? (floors - 1) * 2 : 0;

const getInteriorAdjustmentPercent = (interior: boolean) => (interior ? 12 : 0);

const deriveBreakdownPercentages = () => {
  const materialWeightSum =
    COMPONENT_WEIGHTS.cement +
    COMPONENT_WEIGHTS.steel +
    COMPONENT_WEIGHTS.sand +
    COMPONENT_WEIGHTS.bricks +
    COMPONENT_WEIGHTS.finishing;

  const cement = (MATERIAL_PERCENT * COMPONENT_WEIGHTS.cement) / materialWeightSum;
  const steel = (MATERIAL_PERCENT * COMPONENT_WEIGHTS.steel) / materialWeightSum;
  const sand = (MATERIAL_PERCENT * COMPONENT_WEIGHTS.sand) / materialWeightSum;
  const bricks = (MATERIAL_PERCENT * COMPONENT_WEIGHTS.bricks) / materialWeightSum;
  const finishing =
    (MATERIAL_PERCENT * COMPONENT_WEIGHTS.finishing) / materialWeightSum;

  return {
    cement,
    steel,
    sand,
    bricks,
    finishing,
    labor: LABOR_PERCENT,
  };
};

export const estimateConstructionCost = (input: CostInput): CostEstimateResult => {
  const houseType = input.houseType;
  const area = Math.max(1, Math.round(input.area));
  const floors = normalizeFloors(input.floors);
  const interior = Boolean(input.interior);
  const pincode = input.pincode.trim();

  const baseRate = BASE_RATE_BY_TYPE[houseType];
  const metroAdjustmentPercent = getMetroAdjustmentPercent(pincode);
  const floorAdjustmentPercent = getFloorAdjustmentPercent(floors);
  const interiorAdjustmentPercent = getInteriorAdjustmentPercent(interior);

  const baseCost = area * baseRate;
  const afterMetro = baseCost * (1 + metroAdjustmentPercent / 100);
  const afterFloors = afterMetro * (1 + floorAdjustmentPercent / 100);
  const subtotal = afterFloors * (1 + interiorAdjustmentPercent / 100);

  const contingency = subtotal * 0.1;
  const approvalsAndArchitectFees = subtotal * 0.025;
  const temporaryInfrastructure = subtotal * 0.03;
  const totalCost =
    subtotal + contingency + approvalsAndArchitectFees + temporaryInfrastructure;

  const breakdownPercentages = deriveBreakdownPercentages();
  const breakdown = {
    cement: roundToRupee((totalCost * breakdownPercentages.cement) / 100),
    steel: roundToRupee((totalCost * breakdownPercentages.steel) / 100),
    sand: roundToRupee((totalCost * breakdownPercentages.sand) / 100),
    bricks: roundToRupee((totalCost * breakdownPercentages.bricks) / 100),
    finishing: roundToRupee((totalCost * breakdownPercentages.finishing) / 100),
    labor: roundToRupee((totalCost * breakdownPercentages.labor) / 100),
  };

  return {
    totalCost: roundToRupee(totalCost),
    costPerSqFt: roundToRupee(totalCost / area),
    area,
    houseType,
    pincode,
    floors,
    interior,
    baseRate,
    metroAdjustmentPercent,
    floorAdjustmentPercent,
    interiorAdjustmentPercent,
    contingency: roundToRupee(contingency),
    approvalsAndArchitectFees: roundToRupee(approvalsAndArchitectFees),
    temporaryInfrastructure: roundToRupee(temporaryInfrastructure),
    breakdown,
    breakdownPercentages,
  };
};

