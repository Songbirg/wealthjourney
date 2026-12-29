// Content for Wealth Journey Solutions (Pty) Ltd.
export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'label'; text: string }
  | { type: 'item'; text: string };

export type PracticeArea = {
  slug: string;
  title: string;
  blurb: string;
  category: 'personal' | 'business';
  blocks: ContentBlock[];
  faqs: { q: string; a: string }[];
  people: { name: string; email: string }[];
};

export const CONTACT = {
  address: 'Block B Sweet Thorn Office Park, On Beyers Office Park, 61 Bosbok Rd, Randpark Ridge, 2169',
  phone: '011 466 0126',
  phoneHref: 'tel:+27114660126',
  mobile: '+27 82 955 1867',
  mobileHref: 'tel:+27829551867',
  whatsapp: '064 502 3952',
  whatsappHref: 'https://wa.me/27645023952',
  email: 'info@wealthjourney.co.za',
  emailDonald: 'donald@wealthjourney.co.za',
  facebook: '',
  linkedin: '',
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
  { label: 'Tax Guide', href: '/tax-guide' },
  { label: 'Contact Us', href: '/contact' },
] as const;

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "financial-protection",
    title: "Financial Protection",
    category: 'personal',
    blurb: "Protecting every stage of your financial journey—from disability and critical illness to retirement and estate planning.",
    blocks: [
      { type: 'p', text: "We insure the car and the house without thinking twice, but the income that pays for them often goes unprotected. Your ability to earn is your biggest asset." },
      { type: 'p', text: "By the end of our conversation, you'll know where you're protected and where there might be gaps across four critical life situations." },
      { type: 'label', text: "Four situations worth planning for:" },
      { type: 'item', text: "Disability - If you can no longer work" },
      { type: 'item', text: "Critical Illness - If you fall seriously ill" },
      { type: 'item', text: "Retirement - When you choose to stop working" },
      { type: 'item', text: "Estate Planning - When you're no longer here" }
    ],
    faqs: [
      { q: "Why is disability cover so important?", a: "If you couldn't work for six months, or never again, how would the bond, school fees and day-to-day costs be paid? Most people need both income protection (monthly income) and lump sum disability cover (for major once-off costs)." },
      { q: "What's the difference between disability and critical illness cover?", a: "Disability cover pays when you can't work. Critical illness cover pays when you're diagnosed with a serious illness, whether or not you can still work. These are two different triggers for two different financial needs." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
  {
    slug: "estate-planning",
    title: "Estate Planning",
    category: 'personal',
    blurb: "Protect what you've built with comprehensive estate planning that ensures your wealth passes to your beneficiaries as intended.",
    blocks: [
      { type: 'p', text: "Estate planning is more than just writing a will. It's about ensuring your financial plan works properly when you're no longer there to manage it. We help identify both personal estate and business risks which may lead to, for example, business interests leaving loved ones destitute as death often triggers several costs at once." },
      { type: 'p', text: "Many estates face unnecessary delays and costs because of poor liquidity planning or outdated documentation. We help you avoid these pitfalls." },
      { type: 'label', text: "Major death taxes and costs:" },
      { type: 'item', text: "Estate Duty - 20% above R3.5 million" },
      { type: 'item', text: "Capital Gains Tax - SARS treats death as a sale of all your assets" },
      { type: 'item', text: "Donations Tax - Applies to transfers above annual exemptions" },
      { type: 'item', text: "Executor's Fees - 3.5% + VAT" },
      { type: 'label', text: "Estate planning services include:" },
      { type: 'item', text: "Will drafting and updates" },
      { type: 'item', text: "Beneficiary nomination reviews" },
      { type: 'item', text: "Estate liquidity planning" },
      { type: 'item', text: "Trust structuring and administration" },
      { type: 'item', text: "Estate duty planning" },
      { type: 'item', text: "Living wills and healthcare directives" },
      { type: 'item', text: "Executor appointment guidance" },
      { type: 'p', text: "Important: All pension and retirement products do not go into the estate pot and therefore are not part of deemed assets which inflate an estate size." }
    ],
    faqs: [
      { q: "What happens if my estate lacks liquidity?", a: "When an estate lacks liquidity, families are often forced to sell off assets, contribute funds, or face long delays in inheritance payouts. Planning for liquidity ensures that taxes, debts, and administrative costs can be settled without unnecessary complications." },
      { q: "How often should I update my will and beneficiary nominations?", a: "Review your will and beneficiary nominations after major life events: marriage, divorce, birth of children, death of a beneficiary, or significant changes in your financial situation. Many people overlook this and their estates don't reflect their current wishes." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
  {
    slug: "critical-illness",
    title: "Critical Illness",
    category: 'personal',
    blurb: "Financial protection when you need it most—ensuring you can focus on recovery without worrying about income loss.",
    blocks: [
      { type: 'p', text: "Critical illness cover provides a lump sum payment if you're diagnosed with a serious condition like cancer, heart attack, or stroke. This money can be used to cover medical expenses, household costs, or income replacement while you recover." },
      { type: 'p', text: "Many people underestimate the financial impact of critical illness. Medical aid covers treatment, but who pays your bond, school fees, and living expenses if you can't work?" },
      { type: 'label', text: "Critical illness cover includes:" },
      { type: 'item', text: "Lump sum payment on diagnosis" },
      { type: 'item', text: "Coverage for major illnesses and conditions" },
      { type: 'item', text: "Income replacement during recovery" },
      { type: 'item', text: "No restrictions on how funds are used" },
      { type: 'item', text: "Options for severe illness benefit payouts" }
    ],
    faqs: [
      { q: "What's the difference between critical illness and disability cover?", a: "Critical illness pays a lump sum on diagnosis of a specified condition, while disability cover typically provides monthly income if you're unable to work. Both serve different purposes and many people need both for comprehensive protection." },
      { q: "How much critical illness cover do I need?", a: "The amount depends on your financial obligations, lifestyle, and recovery costs. We typically recommend cover that can replace 3-5 years of income or settle major debts like your home loan." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
  {
    slug: "business-risk",
    title: "Business Risk",
    category: 'business',
    blurb: "Protect your business from the financial impact of losing key people, with tailored risk solutions for business owners and partners.",
    blocks: [
      { type: 'p', text: "Business risk insurance protects your company from the financial consequences of losing a key person—whether through death, disability, or critical illness. It ensures business continuity and protects the interests of partners, shareholders, and families." },
      { type: 'p', text: "When a business owner dies, the business interest becomes part of their estate and attracts estate duty at 20% (on estates above R3.5 million). Without proper planning, this can force the sale of business interests or burden surviving partners." },
      { type: 'label', text: "Estate duty implications for business owners:" },
      { type: 'item', text: "Business value included in estate - triggers 20% estate duty on amounts above R3.5 million" },
      { type: 'item', text: "Estate duty payable within one year - creates immediate liquidity pressure" },
      { type: 'item', text: "Surviving partners may be unable to afford buyout without insurance" },
      { type: 'item', text: "Deceased's family may be forced to sell business interest at distressed prices" },
      { type: 'item', text: "Business operations disrupted during estate administration" },
      { type: 'p', text: "Solution: Business assurance policies can be structured so proceeds pass outside the estate, avoiding estate duty and providing immediate liquidity for buyouts." },
      { type: 'label', text: "Business risk solutions include:" },
      { type: 'item', text: "Key person insurance" },
      { type: 'item', text: "Buy and sell agreements (funded by life insurance)" },
      { type: 'item', text: "Partnership protection" },
      { type: 'item', text: "Shareholder protection" },
      { type: 'item', text: "Loan protection for business debt" },
      { type: 'item', text: "Business overhead expense cover" },
      { type: 'item', text: "Succession planning" },
      { type: 'item', text: "Estate duty mitigation strategies" }
    ],
    faqs: [
      { q: "What is key person insurance?", a: "Key person insurance provides a cash injection to your business if a key employee, director, or owner dies or becomes disabled. This money can be used to recruit and train a replacement, cover lost revenue, or stabilize operations during transition." },
      { q: "Why do I need a buy and sell agreement?", a: "A buy and sell agreement, funded by insurance, ensures that if one partner dies or becomes disabled, the remaining partners can buy out their share without liquidating the business or taking on debt. It prevents family members of a deceased partner from becoming unwilling business partners." },
      { q: "How does business assurance affect estate duty?", a: "If structured correctly, business assurance proceeds can pass directly to surviving partners without forming part of the deceased's estate. This avoids the 20% estate duty and provides immediate liquidity for the buyout, protecting both the business and the deceased's family." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
  {
    slug: "employee-benefits",
    title: "Employee Benefits",
    category: 'business',
    blurb: "Comprehensive employee benefit solutions that help you attract and retain talent while protecting your team's financial wellbeing.",
    blocks: [
      { type: 'p', text: "Employee benefits are a crucial part of your company's value proposition and staff retention strategy. We help businesses design and implement benefit structures that balance cost with comprehensive protection for employees." },
      { type: 'label', text: "Employee benefit services include:" },
      { type: 'item', text: "Group life insurance" },
      { type: 'item', text: "Group disability cover" },
      { type: 'item', text: "Group critical illness" },
      { type: 'item', text: "Retirement fund consulting" },
      { type: 'item', text: "Medical aid scheme selection" },
      { type: 'item', text: "Risk benefit design and benchmarking" },
      { type: 'item', text: "Employee education and communication" },
      { type: 'item', text: "Benefit administration support" }
    ],
    faqs: [
      { q: "What employee benefits should a small business offer?", a: "At minimum, consider retirement fund contributions, group life insurance, and disability cover. These provide essential protection while remaining cost-effective. As your business grows, you can add critical illness, medical aid subsidies, and enhanced benefits." },
      { q: "How do I know if my employee benefits are competitive?", a: "We provide benefit benchmarking against industry standards to ensure your offering is competitive. This helps with recruitment and retention while managing costs effectively." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
  {
    slug: "commercial-insurance",
    title: "Commercial Lines Insurance",
    category: 'business',
    blurb: "Comprehensive insurance for businesses covering property, casualty, liability, and specialized risks tailored to your industry.",
    blocks: [
      { type: 'p', text: "Commercial lines insurance helps businesses safeguard their assets and operations by offering coverage tailored to specific industry risks and needs." },
      { type: 'p', text: "Commercial lines insurance includes property and casualty coverage for businesses, shielding them from losses they cannot cover on their own, and enabling them to continue operating even under risky circumstances. Commercial line insurance differs from personal insurance because it is for businesses and doesn't protect personal possessions." },
      { type: 'label', text: "Key Takeaways:" },
      { type: 'item', text: "Commercial lines insurance offers property and casualty coverage designed for businesses" },
      { type: 'item', text: "This insurance helps businesses manage risks, such as lawsuits and natural disasters" },
      { type: 'item', text: "Types of commercial lines insurance include workers' compensation, general liability, and builder's risk" },
      { type: 'item', text: "Small businesses often require commercial coverage, as homeowners' insurance typically doesn't cover business activities" },
      { type: 'item', text: "The cost of commercial insurance varies based on the type of business, number of employees, and coverage needs" },
      { type: 'label', text: "What Commercial Lines Insurance Covers:" },
      { type: 'p', text: "All businesses should purchase commercial lines insurance to protect against financial loss. Each policy is tailored to the type of business covered and the client's unique needs." },
      { type: 'p', text: "A structural engineering firm might need professional liability insurance for negligence claims related to design, inspections, and construction oversight. They could also obtain general project coverage and protection against punitive damages." },
      { type: 'label', text: "Types of Commercial Lines Insurance:" },
      { type: 'item', text: "Workers' Compensation - Protects employees and employers in case of work-related injuries or illnesses" },
      { type: 'item', text: "General Liability Insurance - Covers third-party bodily injury, property damage, and advertising injury claims" },
      { type: 'item', text: "Professional Liability Insurance (Malpractice) - Protects against negligence claims and professional errors" },
      { type: 'item', text: "Builder's Risk Insurance - Covers buildings under construction or renovation" },
      { type: 'item', text: "Commercial Auto Insurance - Protects business vehicles and drivers" },
      { type: 'item', text: "Business Interruption Insurance - Covers lost income when operations are disrupted" },
      { type: 'item', text: "Commercial Property Insurance - Protects buildings, equipment, inventory, and furniture" },
      { type: 'p', text: "Small- and home-based business owners should consider acquiring a commercial line of insurance because homeowners' insurance typically provides limited or no coverage for business activities." },
      { type: 'p', text: "Premiums vary based on business types, size, and location. We help you assess your business risks and find the right coverage at competitive rates." }
    ],
    faqs: [
      { q: "What's the difference between commercial and personal insurance?", a: "Commercial lines insurance is specifically designed for business operations and assets, while personal insurance protects individual possessions and liabilities. Homeowners' insurance typically provides little to no coverage for business activities conducted from home." },
      { q: "What types of businesses need commercial insurance?", a: "All businesses should have commercial insurance to protect against financial loss. This includes small businesses, home-based businesses, contractors, professional services firms, retail stores, manufacturers, and any entity engaged in commercial activities." },
      { q: "How much does commercial insurance cost?", a: "Premiums vary significantly based on your business type, size, number of employees, location, revenue, and the specific coverages you need. We provide customized quotes tailored to your unique business circumstances and risk profile." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
  {
    slug: "life-insurance",
    title: "Life Insurance",
    category: 'personal',
    blurb: "Protect your family's financial future with comprehensive life insurance covering death, disability, and critical illness.",
    blocks: [
      { type: 'p', text: "Life insurance ensures your family is financially protected when they need it most. It's about replacing your income, settling debts, and maintaining your family's lifestyle if something happens to you." },
      { type: 'p', text: "Many people are underinsured or have outdated cover that no longer matches their circumstances. We help you understand what you need and ensure your life insurance aligns with your financial responsibilities." },
      { type: 'label', text: "Life insurance services include:" },
      { type: 'item', text: "Life cover (death benefit)" },
      { type: 'item', text: "Income protection (disability cover)" },
      { type: 'item', text: "Lump sum disability cover" },
      { type: 'item', text: "Critical illness cover" },
      { type: 'item', text: "Severe illness benefit" },
      { type: 'item', text: "Funeral cover" },
      { type: 'item', text: "Policy reviews and needs analysis" }
    ],
    faqs: [
      { q: "How much life cover do I need?", a: "Life cover should typically cover all your debts (home loan, car loans, etc.), plus provide ongoing income replacement for your family. A common guideline is 10-15 times your annual income, but this depends on your specific circumstances, dependents, and financial obligations." },
      { q: "What's the difference between life cover and income protection?", a: "Life cover pays a lump sum to your beneficiaries when you die. Income protection (disability cover) pays you a monthly income if you're unable to work due to illness or injury. Most people need both—life cover protects your family after you're gone, while income protection protects you and your family while you're still alive but can't earn an income." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
  {
    slug: "investment-planning",
    title: "Investment Planning",
    category: 'personal',
    blurb: "Tax-efficient investment structures and inflation-beating strategies for building long-term wealth.",
    blocks: [
      { type: 'p', text: "Investment planning is about choosing the most tax-efficient structures and implementing inflation-beating investment strategies. We help high earners and families build wealth through smart investment vehicles that offer tax benefits, creditor protection, and long-term growth." },
      { type: 'label', text: "Key benefits of structured investment planning:" },
      { type: 'item', text: "Tax capped at 30% for high earners according to legislation" },
      { type: 'item', text: "Available as once-off or recurring investments" },
      { type: 'item', text: "Suitable for education funding" },
      { type: 'item', text: "Can help pay off home loans earlier than original loan term" },
      { type: 'item', text: "Power of compounding interest builds wealth over time" },
      { type: 'item', text: "Investments accepted by financiers as surety" },
      { type: 'item', text: "Protected from creditors" },
      { type: 'item', text: "Access to special investment vehicles (tranches) with above-average returns" },
      { type: 'item', text: "Beneficiary nomination avoids executor handling, saving on executor's fees" },
      { type: 'item', text: "If insolvent policyholder dies, trustee of insolvent estate has no claim on proceeds (when beneficiary is nominated)" },
      { type: 'label', text: "Common investment goals we help with:" },
      { type: 'item', text: "Building an education fund for children" },
      { type: 'item', text: "Early home loan settlement strategies" },
      { type: 'item', text: "Retirement capital accumulation" },
      { type: 'item', text: "Tax-efficient wealth building" },
      { type: 'item', text: "Estate liquidity planning" },
      { type: 'p', text: "Payouts are generally received net of tax, making these structures particularly attractive for high earners looking to maximize after-tax returns." }
    ],
    faqs: [
      { q: "Why are investment policies better than direct investments?", a: "Investment policies offer several advantages: tax efficiency (capped at 30%), creditor protection, beneficiary nominations that bypass estate administration, and they can be used as surety with financiers. The power of compounding within these structures builds significant wealth over time." },
      { q: "How do beneficiary nominations save on costs?", a: "When you nominate a beneficiary on an investment policy, the proceeds pass directly to them without going through your estate. This means the executor doesn't handle these funds, saving you the 3.5% + VAT executor's fee, and your beneficiaries receive the money faster." }
    ],
    people: [
      { name: "Donald Dama", email: "donald@wealthjourney.co.za" }
    ],
  },
];

export type TeamMember = { name: string; role: string; bio: string };
export const TEAM: TeamMember[] = [
  { 
    name: "Donald Dama", 
    role: "Founder & Financial Planner", 
    bio: "Donald Dama founded Wealth Journey Solutions in 2019 after spending over four decades in South African financial services, including more than 25 years as a qualified financial planner. Before founding WJS, Donald built his career in client-facing financial planning roles at Momentum Financial Planning, Oracle Brokers, Kestrel Consulting and Sage Life. He holds a National Certificate in Wealth Management (NQF Level 5), the FPI Regulatory Examination Certificate, and a Tax Technician (SA)™ certification with SAIT. Donald's focus is deliberate: estate planning, retirement solutions and short-term insurance—areas that are more connected than many people realise." 
  },
];

export type NewsItem = { title: string; excerpt: string; url: string; date: string };
export const NEWS: NewsItem[] = [
  {
    title: "Protecting What You've Built",
    excerpt: "Most people don't lose their wealth because of bad investments. They lose it because of overlooked details—a beneficiary nomination that was never updated, a will that was never signed, or a short-term insurance policy with a gap that only becomes visible when a claim is declined.",
    url: "#",
    date: "2024"
  },
  {
    title: "The Connection Between Retirement and Estate Planning",
    excerpt: "A retirement plan needs a solid estate plan behind it. All pension and retirement products do not go into the estate pot and therefore are not part of deemed assets which inflate an estate size. Understanding major death taxes—Estate Duty, Capital Gains Tax, Donations Tax, and Executor's Fees—is crucial for protecting your wealth.",
    url: "#",
    date: "2024"
  },
  {
    title: "Financial Blind Spots",
    excerpt: "From outdated wills and beneficiary nominations to retirement plans that haven't been stress-tested against inflation, and insurance policies that no longer reflect a client's circumstances—these are the gaps I see repeatedly.",
    url: "#",
    date: "2024"
  },
];
