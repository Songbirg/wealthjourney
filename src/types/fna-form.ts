// TypeScript interfaces for FNA Client Information Form

export interface FNAFormData {
  // Section 1: Client Information
  clientInfo: {
    title: string;
    fullNames: string;
    surname: string;
    maidenName: string;
    idOrPassport: string;
    dateOfBirth: string;
    cellPhone: string;
    email: string;
    occupation: string;
    qualification: string;
    smokerStatus: string;
    hazardousActivities: string;
    taxNumber: string;
    grossMonthlyIncome: number;
    netMonthlyIncome: number;
    totalMonthlyExpenses: number;
    maritalStatus: 'single' | 'married' | 'widowed' | 'divorced' | 'commonLaw';
    maritalRegime: 'cop' | 'ancWithAccrual' | 'ancWithoutAccrual' | '';
    dateOfMarriage: string;
  };

  // Section 2: Married with Accrual
  marriedWithAccrual: {
    clientStartingValue: number;
    spouseStartingValue: number;
    clientAssetsExcluded: string;
    spouseAssetsExcluded: string;
    spouseGrossAssetValue: number;
    spouseLiabilities: number;
  };

  // Section 3: Spouse
  spouse: {
    title: string;
    fullNames: string;
    surname: string;
    maidenName: string;
    dateOfBirth: string;
  };

  // Section 4: Children
  children: Child[];

  // Section 5: Physical Assets
  physicalAssets: PhysicalAsset[];

  // Section 6: Primary Residence
  primaryResidence: {
    purchaseDate: string;
    purchasePrice: number;
    monthsResidentSinceOct2001: number;
    costOfImprovementsBefore2001: number;
    improvementsMultipleYears: 'yes' | 'no' | '';
    marketValueOct2001: number;
    costOfImprovementsAfter2001: number;
  };

  // Section 7: Liabilities
  liabilities: Liability[];

  // Section 8: Financial Assets
  financialAssets: FinancialAsset[];

  // Section 9: Retirement Products
  retirementProducts: {
    retirementAnnuity: RetirementAnnuity[];
    pensionFund: PensionFund[];
    providentFund: ProvidentFund[];
  };

  // Section 10: Risk Products
  riskProducts: {
    policy1: RiskPolicy;
    policy2: RiskPolicy;
    policy3: RiskPolicy;
  };

  // Section 11: Mandate and Needs
  mandateAndNeeds: MandateNeed[];

  // Section 12: Education Needs
  educationNeeds: string;

  // Section 13: Will and Testament Details
  willAndTestament: string;

  // Section 14: Medical Aid Details
  medicalAidDetails: string;

  // Section 15: Short-term Insurance Details
  shortTermInsurance: string;

  // Section 16: General Notes
  generalNotes: string;
}

export interface Child {
  title: string;
  nameAndSurname: string;
  dateOfBirth: string;
  notes: string;
}

export interface PhysicalAsset {
  description: string;
  marketValue: number;
  ownershipPercentage: number;
  purchasePrice: number;
  leftToSpouse: boolean;
  percentReceivedDeath: number;
  percentReceivedDisability: number;
  percentReceivedRetirement: number;
}

export interface Liability {
  description: string;
  liabilityValue: number;
  ownershipPercentage: number;
  monthlyRepayment: number;
  provider: string;
  interestRate: number;
}

export interface FinancialAsset {
  description: string;
  marketValue: number;
  ownershipPercentage: number;
  baseCost: number;
  bequeathedToSpouse: boolean;
  percentRealisedDeath: number;
  percentRealisedDisability: number;
  percentRealisedRetirement: number;
}

export interface RetirementAnnuity {
  providerDescription: string;
  contribution: number;
  escalationRate: number;
  fundValueVested: number;
  fundValueSavings: number;
  fundValueRetirement: number;
  retirementLumpSum: number;
}

export interface PensionFund {
  providerDescription: string;
  contribution: number;
  escalationRate: number;
  fundValueVested: number;
  fundValueSavings: number;
  fundValueRetirement: number;
  retirementLumpSum: number;
}

export interface ProvidentFund {
  providerDescription: string;
  contribution: number;
  escalationRate: number;
  fundValueVested: number;
  fundValueNonVested: number;
  fundValueSavings: number;
  fundValueRetirement: number;
  retirementLumpSum: number;
}

export interface RiskPolicy {
  individualOrGroup: string;
  providerDescription: string;
  owner: 'client' | 'spouse' | 'other';
  lifeCover: BenefitDetail;
  illness: BenefitDetail;
  disability: BenefitDetail;
  incomeProtection: BenefitDetail;
}

export interface BenefitDetail {
  amount: number;
  expiry: string;
  abi: string;
}

export interface MandateNeed {
  type: 'death' | 'disability' | 'severeIllness' | 'retirement' | 'savings';
  selected: boolean;
  monthlyIncomeRequired: number;
  yearsOfIncomeRequired: number;
  settleLiabilities: 'yes' | 'no' | '';
  otherLumpSumsRequired: string;
}
