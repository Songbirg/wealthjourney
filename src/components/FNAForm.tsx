import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  Trash2, 
  Printer, 
  Send,
  Plus,
  X
} from "lucide-react";
import type { FNAFormData } from "@/types/fna-form";
import { FNA_CONFIG } from "@/config/fna-form-config";
import { submitFormViaEmail } from "@/lib/email-submission";

// Zod schema for validation
const fnaSchema = z.object({
  clientInfo: z.object({
    title: z.string().min(1, "Title is required"),
    fullNames: z.string().min(1, "Full names are required"),
    surname: z.string().min(1, "Surname is required"),
    maidenName: z.string(),
    idOrPassport: z.string().min(1, "ID or passport number is required"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    cellPhone: z.string().min(10, "Valid cell phone number is required"),
    email: z.string().email("Valid email is required"),
    occupation: z.string(),
    qualification: z.string(),
    smokerStatus: z.string(),
    hazardousActivities: z.string(),
    taxNumber: z.string(),
    grossMonthlyIncome: z.number().min(0),
    netMonthlyIncome: z.number().min(0),
    totalMonthlyExpenses: z.number().min(0),
    maritalStatus: z.enum(['single', 'married', 'widowed', 'divorced', 'commonLaw']),
    maritalRegime: z.enum(['cop', 'ancWithAccrual', 'ancWithoutAccrual', '']),
    dateOfMarriage: z.string(),
  }),
  marriedWithAccrual: z.object({
    clientStartingValue: z.number(),
    spouseStartingValue: z.number(),
    clientAssetsExcluded: z.string(),
    spouseAssetsExcluded: z.string(),
    spouseGrossAssetValue: z.number(),
    spouseLiabilities: z.number(),
  }),
  spouse: z.object({
    title: z.string(),
    fullNames: z.string(),
    surname: z.string(),
    maidenName: z.string(),
    dateOfBirth: z.string(),
  }),
  children: z.array(z.object({
    title: z.string(),
    nameAndSurname: z.string(),
    dateOfBirth: z.string(),
    notes: z.string(),
  })),
  physicalAssets: z.array(z.object({
    description: z.string(),
    marketValue: z.number(),
    ownershipPercentage: z.number().min(0).max(100),
    purchasePrice: z.number(),
    leftToSpouse: z.boolean(),
    percentReceivedDeath: z.number().min(0).max(100),
    percentReceivedDisability: z.number().min(0).max(100),
    percentReceivedRetirement: z.number().min(0).max(100),
  })),
  primaryResidence: z.object({
    purchaseDate: z.string(),
    purchasePrice: z.number(),
    monthsResidentSinceOct2001: z.number(),
    costOfImprovementsBefore2001: z.number(),
    improvementsMultipleYears: z.enum(['yes', 'no', '']),
    marketValueOct2001: z.number(),
    costOfImprovementsAfter2001: z.number(),
  }),
  liabilities: z.array(z.object({
    description: z.string(),
    liabilityValue: z.number(),
    ownershipPercentage: z.number().min(0).max(100),
    monthlyRepayment: z.number(),
    provider: z.string(),
    interestRate: z.number(),
  })),
  financialAssets: z.array(z.object({
    description: z.string(),
    marketValue: z.number(),
    ownershipPercentage: z.number().min(0).max(100),
    baseCost: z.number(),
    bequeathedToSpouse: z.boolean(),
    percentRealisedDeath: z.number().min(0).max(100),
    percentRealisedDisability: z.number().min(0).max(100),
    percentRealisedRetirement: z.number().min(0).max(100),
  })),
  retirementProducts: z.object({
    retirementAnnuity: z.array(z.object({
      providerDescription: z.string(),
      contribution: z.number(),
      escalationRate: z.number(),
      fundValueVested: z.number(),
      fundValueSavings: z.number(),
      fundValueRetirement: z.number(),
      retirementLumpSum: z.number(),
    })),
    pensionFund: z.array(z.object({
      providerDescription: z.string(),
      contribution: z.number(),
      escalationRate: z.number(),
      fundValueVested: z.number(),
      fundValueSavings: z.number(),
      fundValueRetirement: z.number(),
      retirementLumpSum: z.number(),
    })),
    providentFund: z.array(z.object({
      providerDescription: z.string(),
      contribution: z.number(),
      escalationRate: z.number(),
      fundValueVested: z.number(),
      fundValueNonVested: z.number(),
      fundValueSavings: z.number(),
      fundValueRetirement: z.number(),
      retirementLumpSum: z.number(),
    })),
  }),
  riskProducts: z.object({
    policy1: z.object({
      individualOrGroup: z.string(),
      providerDescription: z.string(),
      owner: z.enum(['client', 'spouse', 'other']),
      lifeCover: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      illness: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      disability: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      incomeProtection: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
    }),
    policy2: z.object({
      individualOrGroup: z.string(),
      providerDescription: z.string(),
      owner: z.enum(['client', 'spouse', 'other']),
      lifeCover: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      illness: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      disability: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      incomeProtection: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
    }),
    policy3: z.object({
      individualOrGroup: z.string(),
      providerDescription: z.string(),
      owner: z.enum(['client', 'spouse', 'other']),
      lifeCover: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      illness: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      disability: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
      incomeProtection: z.object({
        amount: z.number(),
        expiry: z.string(),
        abi: z.string(),
      }),
    }),
  }),
  mandateAndNeeds: z.array(z.object({
    type: z.enum(['death', 'disability', 'severeIllness', 'retirement', 'savings']),
    selected: z.boolean(),
    monthlyIncomeRequired: z.number(),
    yearsOfIncomeRequired: z.number(),
    settleLiabilities: z.enum(['yes', 'no', '']),
    otherLumpSumsRequired: z.string(),
  })),
  educationNeeds: z.string(),
  willAndTestament: z.string(),
  medicalAidDetails: z.string(),
  shortTermInsurance: z.string(),
  generalNotes: z.string(),
});

const STEPS = [
  { id: 1, title: "Client Information", sections: [1] },
  { id: 2, title: "Family & Marriage", sections: [2, 3, 4] },
  { id: 3, title: "Assets & Liabilities", sections: [5, 6, 7, 8] },
  { id: 4, title: "Retirement Products", sections: [9] },
  { id: 5, title: "Risk Products", sections: [10] },
  { id: 6, title: "Needs & Details", sections: [11, 12, 13, 14, 15, 16] },
];

const getDefaultFormData = (): FNAFormData => ({
  clientInfo: {
    title: '',
    fullNames: '',
    surname: '',
    maidenName: '',
    idOrPassport: '',
    dateOfBirth: '',
    cellPhone: '',
    email: '',
    occupation: '',
    qualification: '',
    smokerStatus: '',
    hazardousActivities: '',
    taxNumber: '',
    grossMonthlyIncome: 0,
    netMonthlyIncome: 0,
    totalMonthlyExpenses: 0,
    maritalStatus: 'single',
    maritalRegime: '',
    dateOfMarriage: '',
  },
  marriedWithAccrual: {
    clientStartingValue: 0,
    spouseStartingValue: 0,
    clientAssetsExcluded: '',
    spouseAssetsExcluded: '',
    spouseGrossAssetValue: 0,
    spouseLiabilities: 0,
  },
  spouse: {
    title: '',
    fullNames: '',
    surname: '',
    maidenName: '',
    dateOfBirth: '',
  },
  children: Array(3).fill(null).map(() => ({
    title: '',
    nameAndSurname: '',
    dateOfBirth: '',
    notes: '',
  })),
  physicalAssets: Array(7).fill(null).map(() => ({
    description: '',
    marketValue: 0,
    ownershipPercentage: 0,
    purchasePrice: 0,
    leftToSpouse: false,
    percentReceivedDeath: 0,
    percentReceivedDisability: 0,
    percentReceivedRetirement: 0,
  })),
  primaryResidence: {
    purchaseDate: '',
    purchasePrice: 0,
    monthsResidentSinceOct2001: 0,
    costOfImprovementsBefore2001: 0,
    improvementsMultipleYears: '',
    marketValueOct2001: 0,
    costOfImprovementsAfter2001: 0,
  },
  liabilities: Array(5).fill(null).map(() => ({
    description: '',
    liabilityValue: 0,
    ownershipPercentage: 0,
    monthlyRepayment: 0,
    provider: '',
    interestRate: 0,
  })),
  financialAssets: Array(7).fill(null).map(() => ({
    description: '',
    marketValue: 0,
    ownershipPercentage: 0,
    baseCost: 0,
    bequeathedToSpouse: false,
    percentRealisedDeath: 0,
    percentRealisedDisability: 0,
    percentRealisedRetirement: 0,
  })),
  retirementProducts: {
    retirementAnnuity: Array(4).fill(null).map(() => ({
      providerDescription: '',
      contribution: 0,
      escalationRate: 0,
      fundValueVested: 0,
      fundValueSavings: 0,
      fundValueRetirement: 0,
      retirementLumpSum: 0,
    })),
    pensionFund: Array(2).fill(null).map(() => ({
      providerDescription: '',
      contribution: 0,
      escalationRate: 0,
      fundValueVested: 0,
      fundValueSavings: 0,
      fundValueRetirement: 0,
      retirementLumpSum: 0,
    })),
    providentFund: Array(2).fill(null).map(() => ({
      providerDescription: '',
      contribution: 0,
      escalationRate: 0,
      fundValueVested: 0,
      fundValueNonVested: 0,
      fundValueSavings: 0,
      fundValueRetirement: 0,
      retirementLumpSum: 0,
    })),
  },
  riskProducts: {
    policy1: {
      individualOrGroup: '',
      providerDescription: '',
      owner: 'client',
      lifeCover: { amount: 0, expiry: '', abi: '' },
      illness: { amount: 0, expiry: '', abi: '' },
      disability: { amount: 0, expiry: '', abi: '' },
      incomeProtection: { amount: 0, expiry: '', abi: '' },
    },
    policy2: {
      individualOrGroup: '',
      providerDescription: '',
      owner: 'client',
      lifeCover: { amount: 0, expiry: '', abi: '' },
      illness: { amount: 0, expiry: '', abi: '' },
      disability: { amount: 0, expiry: '', abi: '' },
      incomeProtection: { amount: 0, expiry: '', abi: '' },
    },
    policy3: {
      individualOrGroup: '',
      providerDescription: '',
      owner: 'client',
      lifeCover: { amount: 0, expiry: '', abi: '' },
      illness: { amount: 0, expiry: '', abi: '' },
      disability: { amount: 0, expiry: '', abi: '' },
      incomeProtection: { amount: 0, expiry: '', abi: '' },
    },
  },
  mandateAndNeeds: [
    { type: 'death', selected: false, monthlyIncomeRequired: 0, yearsOfIncomeRequired: 0, settleLiabilities: '', otherLumpSumsRequired: '' },
    { type: 'disability', selected: false, monthlyIncomeRequired: 0, yearsOfIncomeRequired: 0, settleLiabilities: '', otherLumpSumsRequired: '' },
    { type: 'severeIllness', selected: false, monthlyIncomeRequired: 0, yearsOfIncomeRequired: 0, settleLiabilities: '', otherLumpSumsRequired: '' },
    { type: 'retirement', selected: false, monthlyIncomeRequired: 0, yearsOfIncomeRequired: 0, settleLiabilities: '', otherLumpSumsRequired: '' },
    { type: 'savings', selected: false, monthlyIncomeRequired: 0, yearsOfIncomeRequired: 0, settleLiabilities: '', otherLumpSumsRequired: '' },
  ],
  educationNeeds: '',
  willAndTestament: '',
  medicalAidDetails: '',
  shortTermInsurance: '',
  generalNotes: '',
});

export function FNAForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FNAFormData>({
    resolver: zodResolver(fnaSchema),
    defaultValues: getDefaultFormData(),
  });

  const formData = watch();

  // Auto-save to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('fna-form-draft', JSON.stringify(formData));
    }, 1000);
    return () => clearTimeout(timer);
  }, [formData]);

  // Load draft on mount
  useEffect(() => {
    const draft = localStorage.getItem('fna-form-draft');
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        Object.keys(parsedDraft).forEach((key) => {
          setValue(key as any, parsedDraft[key]);
        });
      } catch (e) {
        console.error('Failed to load draft', e);
      }
    }
  }, [setValue]);

  const saveDraft = () => {
    setIsSaving(true);
    localStorage.setItem('fna-form-draft', JSON.stringify(formData));
    setTimeout(() => setIsSaving(false), 500);
  };

  const clearForm = () => {
    if (confirm('Are you sure you want to clear the entire form? This cannot be undone.')) {
      localStorage.removeItem('fna-form-draft');
      window.location.reload();
    }
  };

  const printForm = () => {
    window.print();
  };

  const onSubmit = async (data: FNAFormData) => {
    try {
      // Submit form via email
      await submitFormViaEmail(data);
      
      // Log to console for debugging
      console.log('Form submitted:', JSON.stringify(data, null, 2));
      
      // Ask user if they want to clear the draft
      setTimeout(() => {
        if (confirm('Form has been prepared for email submission. Would you like to clear the form draft?')) {
          localStorage.removeItem('fna-form-draft');
        }
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error preparing your submission. Please try again.');
    }
  };

  const nextStep = () => {
    if (currentStep < STEPS.length) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Print visible */}
      <div className="bg-white border-b-2 border-[#1F3864] print:block">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src="/wjs-logo.png" 
              alt="WJS Logo" 
              className="w-20 h-20 object-contain"
            />
            <div>
              <div className="text-xl font-bold">
                <span className="text-[#1F3864]">WEALTH JOURNEY</span>{" "}
                <span className="text-gray-400 font-light">SOLUTIONS™</span>
              </div>
              <p className="text-xs text-gray-500">It is your journey. It is your business's journey.</p>
              <p className="text-xs text-gray-500">Authorized Financial Services Provider FSP No. 49784</p>
            </div>
          </div>
          <div className="text-right text-xs text-gray-500 print:block hidden">
            <p>Block B Sweet Thorn Office Park</p>
            <p>On Beyers Office Park</p>
            <p>61 Bosbok Rd</p>
            <p>Randpark Ridge, 2169</p>
          </div>
          <div className="text-right text-sm text-gray-500 print:hidden">
            <p className="font-medium text-[#1F3864]">Client Information Form:</p>
            <p>FNA or Will drafting</p>
          </div>
        </div>
      </div>

      {/* Title Block */}
      <div className="bg-white border-b border-gray-200 print:block">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-[#1F3864] mb-2">Client Information Form</h1>
          <p className="text-lg text-[#1F3864] font-medium mb-3">Financial Needs Analysis (FNA) or Will drafting</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Your input on this form is essential. It helps us understand your planning goals and gives your adviser 
            the opportunity to provide tailor-made solutions. We treat your personal information with strict confidentiality 
            and protect it according to our high privacy standards. Your trust and security are our top priorities.
          </p>
        </div>
      </div>

      {/* Progress Bar - Screen only */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 print:hidden">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-2">
            {STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`flex-1 text-center py-2 px-4 text-sm font-medium transition-colors ${
                  currentStep === step.id
                    ? 'bg-[#1F3864] text-white'
                    : currentStep > step.id
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                Step {step.id}: {step.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Step 1: Client Information */}
        {currentStep === 1 && (
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Step 1: Client Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Title
                  </label>
                  <select
                    {...register('clientInfo.title')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  >
                    <option value="">Select...</option>
                    {FNA_CONFIG.titleOptions.map((title) => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </select>
                  {errors.clientInfo?.title && (
                    <p className="text-red-600 text-xs mt-1">{errors.clientInfo.title.message}</p>
                  )}
                </div>

                {/* Full names */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Full names
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.fullNames')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                  {errors.clientInfo?.fullNames && (
                    <p className="text-red-600 text-xs mt-1">{errors.clientInfo.fullNames.message}</p>
                  )}
                </div>

                {/* Surname */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Surname
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.surname')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                  {errors.clientInfo?.surname && (
                    <p className="text-red-600 text-xs mt-1">{errors.clientInfo.surname.message}</p>
                  )}
                </div>

                {/* Maiden name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Maiden name (if applicable)
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.maidenName')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>

                {/* ID or passport */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    ID or passport number
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.idOrPassport')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                  {errors.clientInfo?.idOrPassport && (
                    <p className="text-red-600 text-xs mt-1">{errors.clientInfo.idOrPassport.message}</p>
                  )}
                </div>

                {/* Date of birth */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Date of birth
                  </label>
                  <input
                    type="date"
                    {...register('clientInfo.dateOfBirth')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                  {errors.clientInfo?.dateOfBirth && (
                    <p className="text-red-600 text-xs mt-1">{errors.clientInfo.dateOfBirth.message}</p>
                  )}
                </div>

                {/* Cell phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Cell phone number
                  </label>
                  <input
                    type="tel"
                    {...register('clientInfo.cellPhone')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                  {errors.clientInfo?.cellPhone && (
                    <p className="text-red-600 text-xs mt-1">{errors.clientInfo.cellPhone.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Email address
                  </label>
                  <input
                    type="email"
                    {...register('clientInfo.email')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                  {errors.clientInfo?.email && (
                    <p className="text-red-600 text-xs mt-1">{errors.clientInfo.email.message}</p>
                  )}
                </div>

                {/* Occupation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Occupation
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.occupation')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>

                {/* Qualification */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Qualification
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.qualification')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>

                {/* Smoker status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Smoker status
                  </label>
                  <select
                    {...register('clientInfo.smokerStatus')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  >
                    <option value="">Select...</option>
                    {FNA_CONFIG.smokerStatusOptions.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>

                {/* Hazardous activities */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Hazardous activities
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.hazardousActivities')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>

                {/* Tax number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Tax number
                  </label>
                  <input
                    type="text"
                    {...register('clientInfo.taxNumber')}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>

                {/* Gross monthly income */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Gross monthly income
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('clientInfo.grossMonthlyIncome', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>

                {/* Net monthly income */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Net monthly income
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('clientInfo.netMonthlyIncome', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>

                {/* Total monthly expenses */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Total monthly expenses
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('clientInfo.totalMonthlyExpenses', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Marital status */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 bg-[#E8F0F8] p-2">
                  Marital status
                </label>
                <div className="flex flex-wrap gap-4">
                  {[
                    { value: 'single', label: 'Single' },
                    { value: 'married', label: 'Married' },
                    { value: 'widowed', label: 'Widowed' },
                    { value: 'divorced', label: 'Divorced' },
                    { value: 'commonLaw', label: 'Common-law spouse' },
                  ].map((option) => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value={option.value}
                        {...register('clientInfo.maritalStatus')}
                        className="w-4 h-4 text-[#1F3864] focus:ring-[#1F3864]"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Marital regime */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 bg-[#E8F0F8] p-2">
                  Marital regime
                </label>
                <div className="flex flex-wrap gap-4">
                  {[
                    { value: 'cop', label: 'COP' },
                    { value: 'ancWithAccrual', label: 'ANC with accrual' },
                    { value: 'ancWithoutAccrual', label: 'ANC without accrual' },
                  ].map((option) => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value={option.value}
                        {...register('clientInfo.maritalRegime')}
                        className="w-4 h-4 text-[#1F3864] focus:ring-[#1F3864]"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Date of marriage */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                  Date of marriage if applicable
                </label>
                <input
                  type="date"
                  {...register('clientInfo.dateOfMarriage')}
                  className="w-full md:w-1/2 border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#1F3864] focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Family & Marriage */}
        {currentStep === 2 && (
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
            {/* Section 2: Married with Accrual */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 2: Married with Accrual
              </h2>
              <p className="text-sm text-gray-600 mb-4">Complete this section only if married with accrual</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Client's Starting Value
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('marriedWithAccrual.clientStartingValue', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Spouse's Starting Value
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('marriedWithAccrual.spouseStartingValue', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Client's Assets Excluded from Accrual
                  </label>
                  <textarea
                    {...register('marriedWithAccrual.clientAssetsExcluded')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Spouse's Assets Excluded from Accrual
                  </label>
                  <textarea
                    {...register('marriedWithAccrual.spouseAssetsExcluded')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Spouse's Gross Asset Value
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('marriedWithAccrual.spouseGrossAssetValue', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Spouse's Liabilities
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('marriedWithAccrual.spouseLiabilities', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Spouse */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 3: Spouse Details
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Title
                  </label>
                  <select
                    {...register('spouse.title')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  >
                    <option value="">Select...</option>
                    {FNA_CONFIG.titleOptions.map((title) => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Full Names
                  </label>
                  <input
                    type="text"
                    {...register('spouse.fullNames')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Surname
                  </label>
                  <input
                    type="text"
                    {...register('spouse.surname')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Maiden Name
                  </label>
                  <input
                    type="text"
                    {...register('spouse.maidenName')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    {...register('spouse.dateOfBirth')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Children */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 4: Children
              </h2>
              
              <div className="space-y-6">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <h3 className="font-semibold text-gray-700 mb-3">Child {index + 1}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Title
                        </label>
                        <select
                          {...register(`children.${index}.title`)}
                          className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
                        >
                          <option value="">Select...</option>
                          {FNA_CONFIG.titleOptions.map((title) => (
                            <option key={title} value={title}>{title}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Name and Surname
                        </label>
                        <input
                          type="text"
                          {...register(`children.${index}.nameAndSurname`)}
                          className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          {...register(`children.${index}.dateOfBirth`)}
                          className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Notes
                        </label>
                        <input
                          type="text"
                          {...register(`children.${index}.notes`)}
                          className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Assets & Liabilities */}
        {currentStep === 3 && (
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
            {/* Section 5: Physical Assets */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 5: Physical Assets
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8F0F8]">
                      <th className="border border-gray-300 p-2 text-left">#</th>
                      <th className="border border-gray-300 p-2 text-left">Description</th>
                      <th className="border border-gray-300 p-2 text-left">Market Value</th>
                      <th className="border border-gray-300 p-2 text-left">Ownership %</th>
                      <th className="border border-gray-300 p-2 text-left">Purchase Price</th>
                      <th className="border border-gray-300 p-2 text-left">Left to Spouse</th>
                      <th className="border border-gray-300 p-2 text-left">% Received Death</th>
                      <th className="border border-gray-300 p-2 text-left">% Received Disability</th>
                      <th className="border border-gray-300 p-2 text-left">% Received Retirement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3, 4, 5, 6].map((index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 p-2">{index + 1}</td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="text"
                            {...register(`physicalAssets.${index}.description`)}
                            className="w-full px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`physicalAssets.${index}.marketValue`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`physicalAssets.${index}.ownershipPercentage`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`physicalAssets.${index}.purchasePrice`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2 text-center">
                          <input
                            type="checkbox"
                            {...register(`physicalAssets.${index}.leftToSpouse`)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`physicalAssets.${index}.percentReceivedDeath`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`physicalAssets.${index}.percentReceivedDisability`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`physicalAssets.${index}.percentReceivedRetirement`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 6: Primary Residence */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 6: Primary Residence
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Purchase Date
                  </label>
                  <input
                    type="date"
                    {...register('primaryResidence.purchaseDate')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Purchase Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('primaryResidence.purchasePrice', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Months Resident Since Oct 2001
                  </label>
                  <input
                    type="number"
                    {...register('primaryResidence.monthsResidentSinceOct2001', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Cost of Improvements Before 2001
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('primaryResidence.costOfImprovementsBefore2001', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Improvements Over Multiple Years?
                  </label>
                  <select
                    {...register('primaryResidence.improvementsMultipleYears')}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  >
                    <option value="">Select...</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Market Value Oct 2001
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('primaryResidence.marketValueOct2001', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 bg-[#E8F0F8] p-2">
                    Cost of Improvements After 2001
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('primaryResidence.costOfImprovementsAfter2001', { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>
            </div>

            {/* Section 7: Liabilities */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 7: Liabilities
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8F0F8]">
                      <th className="border border-gray-300 p-2 text-left">#</th>
                      <th className="border border-gray-300 p-2 text-left">Description</th>
                      <th className="border border-gray-300 p-2 text-left">Liability Value</th>
                      <th className="border border-gray-300 p-2 text-left">Ownership %</th>
                      <th className="border border-gray-300 p-2 text-left">Monthly Repayment</th>
                      <th className="border border-gray-300 p-2 text-left">Provider</th>
                      <th className="border border-gray-300 p-2 text-left">Interest Rate %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3, 4].map((index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 p-2">{index + 1}</td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="text"
                            {...register(`liabilities.${index}.description`)}
                            className="w-full px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`liabilities.${index}.liabilityValue`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`liabilities.${index}.ownershipPercentage`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`liabilities.${index}.monthlyRepayment`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="text"
                            {...register(`liabilities.${index}.provider`)}
                            className="w-full px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`liabilities.${index}.interestRate`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 8: Financial Assets */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 8: Financial Assets
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8F0F8]">
                      <th className="border border-gray-300 p-2 text-left">#</th>
                      <th className="border border-gray-300 p-2 text-left">Description</th>
                      <th className="border border-gray-300 p-2 text-left">Market Value</th>
                      <th className="border border-gray-300 p-2 text-left">Ownership %</th>
                      <th className="border border-gray-300 p-2 text-left">Base Cost</th>
                      <th className="border border-gray-300 p-2 text-left">Bequeathed to Spouse</th>
                      <th className="border border-gray-300 p-2 text-left">% Realised Death</th>
                      <th className="border border-gray-300 p-2 text-left">% Realised Disability</th>
                      <th className="border border-gray-300 p-2 text-left">% Realised Retirement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3, 4, 5, 6].map((index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 p-2">{index + 1}</td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="text"
                            {...register(`financialAssets.${index}.description`)}
                            className="w-full px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`financialAssets.${index}.marketValue`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`financialAssets.${index}.ownershipPercentage`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`financialAssets.${index}.baseCost`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2 text-center">
                          <input
                            type="checkbox"
                            {...register(`financialAssets.${index}.bequeathedToSpouse`)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`financialAssets.${index}.percentRealisedDeath`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`financialAssets.${index}.percentRealisedDisability`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="1"
                            {...register(`financialAssets.${index}.percentRealisedRetirement`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Retirement Products */}
        {currentStep === 4 && (
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
            <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
              Section 9: Retirement Products
            </h2>

            {/* Retirement Annuity */}
            <div>
              <h3 className="text-xl font-semibold text-[#1F3864] mb-4">Retirement Annuity</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8F0F8]">
                      <th className="border border-gray-300 p-2 text-left">#</th>
                      <th className="border border-gray-300 p-2 text-left">Provider/Description</th>
                      <th className="border border-gray-300 p-2 text-left">Contribution</th>
                      <th className="border border-gray-300 p-2 text-left">Escalation Rate %</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Vested</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Savings</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Retirement</th>
                      <th className="border border-gray-300 p-2 text-left">Retirement Lump Sum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3].map((index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 p-2">{index + 1}</td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="text"
                            {...register(`retirementProducts.retirementAnnuity.${index}.providerDescription`)}
                            className="w-full px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.retirementAnnuity.${index}.contribution`, { valueAsNumber: true })}
                            className="w-28 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.retirementAnnuity.${index}.escalationRate`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.retirementAnnuity.${index}.fundValueVested`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.retirementAnnuity.${index}.fundValueSavings`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.retirementAnnuity.${index}.fundValueRetirement`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.retirementAnnuity.${index}.retirementLumpSum`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pension Fund */}
            <div>
              <h3 className="text-xl font-semibold text-[#1F3864] mb-4">Pension Fund</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8F0F8]">
                      <th className="border border-gray-300 p-2 text-left">#</th>
                      <th className="border border-gray-300 p-2 text-left">Provider/Description</th>
                      <th className="border border-gray-300 p-2 text-left">Contribution</th>
                      <th className="border border-gray-300 p-2 text-left">Escalation Rate %</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Vested</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Savings</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Retirement</th>
                      <th className="border border-gray-300 p-2 text-left">Retirement Lump Sum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1].map((index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 p-2">{index + 1}</td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="text"
                            {...register(`retirementProducts.pensionFund.${index}.providerDescription`)}
                            className="w-full px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.pensionFund.${index}.contribution`, { valueAsNumber: true })}
                            className="w-28 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.pensionFund.${index}.escalationRate`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.pensionFund.${index}.fundValueVested`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.pensionFund.${index}.fundValueSavings`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.pensionFund.${index}.fundValueRetirement`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.pensionFund.${index}.retirementLumpSum`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Provident Fund */}
            <div>
              <h3 className="text-xl font-semibold text-[#1F3864] mb-4">Provident Fund</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8F0F8]">
                      <th className="border border-gray-300 p-2 text-left">#</th>
                      <th className="border border-gray-300 p-2 text-left">Provider/Description</th>
                      <th className="border border-gray-300 p-2 text-left">Contribution</th>
                      <th className="border border-gray-300 p-2 text-left">Escalation Rate %</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Vested</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Non-Vested</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Savings</th>
                      <th className="border border-gray-300 p-2 text-left">Fund Value Retirement</th>
                      <th className="border border-gray-300 p-2 text-left">Retirement Lump Sum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1].map((index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 p-2">{index + 1}</td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="text"
                            {...register(`retirementProducts.providentFund.${index}.providerDescription`)}
                            className="w-full px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.providentFund.${index}.contribution`, { valueAsNumber: true })}
                            className="w-28 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.providentFund.${index}.escalationRate`, { valueAsNumber: true })}
                            className="w-20 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.providentFund.${index}.fundValueVested`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.providentFund.${index}.fundValueNonVested`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.providentFund.${index}.fundValueSavings`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.providentFund.${index}.fundValueRetirement`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                        <td className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            {...register(`retirementProducts.providentFund.${index}.retirementLumpSum`, { valueAsNumber: true })}
                            className="w-32 px-2 py-1"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Risk Products */}
        {currentStep === 5 && (
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
            <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
              Section 10: Risk Products
            </h2>

            {(['policy1', 'policy2', 'policy3'] as const).map((policyKey, policyIndex) => (
              <div key={policyKey} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <h3 className="text-xl font-semibold text-[#1F3864] mb-4">Policy {policyIndex + 1}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Individual or Group
                    </label>
                    <input
                      type="text"
                      {...register(`riskProducts.${policyKey}.individualOrGroup`)}
                      className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Provider/Description
                    </label>
                    <input
                      type="text"
                      {...register(`riskProducts.${policyKey}.providerDescription`)}
                      className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Owner
                    </label>
                    <select
                      {...register(`riskProducts.${policyKey}.owner`)}
                      className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
                    >
                      <option value="client">Client</option>
                      <option value="spouse">Spouse</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#E8F0F8]">
                        <th className="border border-gray-300 p-2 text-left">Benefit Type</th>
                        <th className="border border-gray-300 p-2 text-left">Amount</th>
                        <th className="border border-gray-300 p-2 text-left">Expiry</th>
                        <th className="border border-gray-300 p-2 text-left">ABI (Accelerated Benefit Indicator)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(['lifeCover', 'illness', 'disability', 'incomeProtection'] as const).map((benefitType) => (
                        <tr key={benefitType}>
                          <td className="border border-gray-300 p-2 font-medium capitalize">
                            {benefitType.replace(/([A-Z])/g, ' $1').trim()}
                          </td>
                          <td className="border border-gray-300 p-2">
                            <input
                              type="number"
                              step="0.01"
                              {...register(`riskProducts.${policyKey}.${benefitType}.amount`, { valueAsNumber: true })}
                              className="w-full px-2 py-1"
                            />
                          </td>
                          <td className="border border-gray-300 p-2">
                            <input
                              type="text"
                              {...register(`riskProducts.${policyKey}.${benefitType}.expiry`)}
                              className="w-full px-2 py-1"
                            />
                          </td>
                          <td className="border border-gray-300 p-2">
                            <input
                              type="text"
                              {...register(`riskProducts.${policyKey}.${benefitType}.abi`)}
                              className="w-full px-2 py-1"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 6: Needs & Details */}
        {currentStep === 6 && (
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
            {/* Section 11: Mandate and Needs */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 11: Mandate and Needs
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8F0F8]">
                      <th className="border border-gray-300 p-2 text-left">Need Type</th>
                      <th className="border border-gray-300 p-2 text-center">Select</th>
                      <th className="border border-gray-300 p-2 text-left">Monthly Income Required</th>
                      <th className="border border-gray-300 p-2 text-left">Years of Income Required</th>
                      <th className="border border-gray-300 p-2 text-left">Settle Liabilities</th>
                      <th className="border border-gray-300 p-2 text-left">Other Lump Sums Required</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.mandateAndNeeds?.map((_, index) => {
                      const needTypes = ['Death', 'Disability', 'Severe Illness', 'Retirement', 'Savings'];
                      return (
                        <tr key={index}>
                          <td className="border border-gray-300 p-2 font-medium">{needTypes[index]}</td>
                          <td className="border border-gray-300 p-2 text-center">
                            <input
                              type="checkbox"
                              {...register(`mandateAndNeeds.${index}.selected`)}
                              className="w-4 h-4"
                            />
                          </td>
                          <td className="border border-gray-300 p-2">
                            <input
                              type="number"
                              step="0.01"
                              {...register(`mandateAndNeeds.${index}.monthlyIncomeRequired`, { valueAsNumber: true })}
                              className="w-full px-2 py-1"
                            />
                          </td>
                          <td className="border border-gray-300 p-2">
                            <input
                              type="number"
                              step="1"
                              {...register(`mandateAndNeeds.${index}.yearsOfIncomeRequired`, { valueAsNumber: true })}
                              className="w-24 px-2 py-1"
                            />
                          </td>
                          <td className="border border-gray-300 p-2">
                            <select
                              {...register(`mandateAndNeeds.${index}.settleLiabilities`)}
                              className="w-full px-2 py-1"
                            >
                              <option value="">Select...</option>
                              <option value="yes">Yes</option>
                              <option value="no">No</option>
                            </select>
                          </td>
                          <td className="border border-gray-300 p-2">
                            <input
                              type="text"
                              {...register(`mandateAndNeeds.${index}.otherLumpSumsRequired`)}
                              className="w-full px-2 py-1"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 12: Education Needs */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 12: Education Needs
              </h2>
              <textarea
                {...register('educationNeeds')}
                className="w-full border border-gray-300 rounded px-3 py-2"
                rows={4}
                placeholder="Describe education needs and planning..."
              />
            </div>

            {/* Section 13: Will and Testament */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 13: Will and Testament Details
              </h2>
              <textarea
                {...register('willAndTestament')}
                className="w-full border border-gray-300 rounded px-3 py-2"
                rows={4}
                placeholder="Details about existing will, executors, trustees, beneficiaries..."
              />
            </div>

            {/* Section 14: Medical Aid */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 14: Medical Aid Details
              </h2>
              <textarea
                {...register('medicalAidDetails')}
                className="w-full border border-gray-300 rounded px-3 py-2"
                rows={4}
                placeholder="Medical aid provider, plan, dependents covered, monthly premium..."
              />
            </div>

            {/* Section 15: Short-term Insurance */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 15: Short-term Insurance Details
              </h2>
              <textarea
                {...register('shortTermInsurance')}
                className="w-full border border-gray-300 rounded px-3 py-2"
                rows={4}
                placeholder="Car insurance, home insurance, contents insurance, providers, coverage amounts..."
              />
            </div>

            {/* Section 16: General Notes */}
            <div>
              <h2 className="text-2xl font-bold text-[#1F3864] border-b-2 border-[#1F3864] pb-2 mb-6">
                Section 16: General Notes
              </h2>
              <textarea
                {...register('generalNotes')}
                className="w-full border border-gray-300 rounded px-3 py-2"
                rows={4}
                placeholder="Any additional information, concerns, or special circumstances..."
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex items-center justify-between gap-4 print:hidden">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={saveDraft}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saved!' : 'Save Draft'}
            </button>
            <button
              type="button"
              onClick={clearForm}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              <Trash2 className="w-4 h-4" />
              Clear Form
            </button>
            <button
              type="button"
              onClick={printForm}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              <Printer className="w-4 h-4" />
              Print / PDF
            </button>
          </div>

          <div className="flex gap-2">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
            )}
            {currentStep < STEPS.length ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-2 px-6 py-2 bg-[#1F3864] text-white rounded hover:bg-[#2a4d8f]"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                <Send className="w-4 h-4" />
                Submit
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Closing Note */}
      <div className="max-w-7xl mx-auto px-6 pb-8 print:block">
        <div className="bg-blue-50 border-l-4 border-[#1F3864] p-4 rounded">
          <p className="text-sm text-gray-700">
            <strong>Please note:</strong> the fiduciary specialist who will assist clients wanting will drafting 
            (at no cost to you) will require most of the information above.
          </p>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
          .print\\:hidden { display: none !important; }
          .print\\:block { display: block !important; }
          .page-break { page-break-before: always; }
          @page { margin: 1cm; size: A4; }
        }
      `}</style>
    </div>
  );
}
