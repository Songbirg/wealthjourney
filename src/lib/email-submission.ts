import type { FNAFormData } from "@/types/fna-form";

/**
 * Formats form data for email submission
 */
export function formatFormDataForEmail(data: FNAFormData): string {
  const sections: string[] = [];

  // Section 1: Client Information
  sections.push(`
SECTION 1: CLIENT INFORMATION
==============================
Title: ${data.clientInfo.title}
Full Names: ${data.clientInfo.fullNames}
Surname: ${data.clientInfo.surname}
Maiden Name: ${data.clientInfo.maidenName || 'N/A'}
ID/Passport: ${data.clientInfo.idOrPassport}
Date of Birth: ${data.clientInfo.dateOfBirth}
Cell Phone: ${data.clientInfo.cellPhone}
Email: ${data.clientInfo.email}
Occupation: ${data.clientInfo.occupation || 'N/A'}
Qualification: ${data.clientInfo.qualification || 'N/A'}
Smoker Status: ${data.clientInfo.smokerStatus || 'N/A'}
Hazardous Activities: ${data.clientInfo.hazardousActivities || 'N/A'}
Tax Number: ${data.clientInfo.taxNumber || 'N/A'}
Gross Monthly Income: R${data.clientInfo.grossMonthlyIncome.toLocaleString()}
Net Monthly Income: R${data.clientInfo.netMonthlyIncome.toLocaleString()}
Total Monthly Expenses: R${data.clientInfo.totalMonthlyExpenses.toLocaleString()}
Marital Status: ${data.clientInfo.maritalStatus}
Marital Regime: ${data.clientInfo.maritalRegime || 'N/A'}
Date of Marriage: ${data.clientInfo.dateOfMarriage || 'N/A'}
`);

  // Section 2: Married with Accrual (if applicable)
  if (data.clientInfo.maritalRegime === 'ancWithAccrual') {
    sections.push(`
SECTION 2: MARRIED WITH ACCRUAL
================================
Client Starting Value: R${data.marriedWithAccrual.clientStartingValue.toLocaleString()}
Spouse Starting Value: R${data.marriedWithAccrual.spouseStartingValue.toLocaleString()}
Client Assets Excluded: ${data.marriedWithAccrual.clientAssetsExcluded || 'None'}
Spouse Assets Excluded: ${data.marriedWithAccrual.spouseAssetsExcluded || 'None'}
Spouse Gross Asset Value: R${data.marriedWithAccrual.spouseGrossAssetValue.toLocaleString()}
Spouse Liabilities: R${data.marriedWithAccrual.spouseLiabilities.toLocaleString()}
`);
  }

  // Section 3: Spouse
  if (data.clientInfo.maritalStatus === 'married') {
    sections.push(`
SECTION 3: SPOUSE INFORMATION
==============================
Title: ${data.spouse.title}
Full Names: ${data.spouse.fullNames}
Surname: ${data.spouse.surname}
Maiden Name: ${data.spouse.maidenName || 'N/A'}
Date of Birth: ${data.spouse.dateOfBirth}
`);
  }

  // Section 4: Children
  const hasChildren = data.children.some(child => child.nameAndSurname);
  if (hasChildren) {
    sections.push(`
SECTION 4: CHILDREN
===================`);
    data.children.forEach((child, idx) => {
      if (child.nameAndSurname) {
        sections.push(`
Child ${idx + 1}:
  Name: ${child.nameAndSurname}
  Date of Birth: ${child.dateOfBirth}
  Notes: ${child.notes || 'None'}`);
      }
    });
  }

  // Add more sections as needed...

  // Footer with full JSON
  sections.push(`
========================================
COMPLETE FORM DATA (JSON):
========================================
${JSON.stringify(data, null, 2)}
`);

  return sections.join('\n');
}

/**
 * Submit form via mailto
 */
export async function submitFormViaEmail(data: FNAFormData): Promise<void> {
  const emailBody = formatFormDataForEmail(data);
  const subject = `FNA Form Submission - ${data.clientInfo.fullNames} ${data.clientInfo.surname}`;
  
  const mailtoLink = `mailto:info@wealthjourney.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
  
  // Open email client
  window.location.href = mailtoLink;
}

/**
 * Alternative: Submit form to a backend API endpoint
 * Uncomment and configure this when you have a backend
 */
/*
export async function submitFormToBackend(data: FNAFormData): Promise<void> {
  const response = await fetch('/api/submit-fna', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to submit form');
  }

  return response.json();
}
*/
