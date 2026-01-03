export interface Dataset {
  id: string
  name: string
  description: string
  recordCount: number
  attributes: string[]
  biasCharacteristics: {
    overall: number
    gender: number
    age: number
    ethnicity: number
    education: number
  }
  fairnessMetrics: {
    demographicParity: number
    equalOpportunity: number
    predictiveParity: number
    equalizedOdds: number
  }
  domainTags: string[]
}

export const SAMPLE_DATASETS: Dataset[] = [
  {
    id: "hiring-tech",
    name: "Tech Industry Hiring Records",
    description: "Employee hiring decisions from major tech companies (2020-2024)",
    recordCount: 10000,
    attributes: ["Age", "Gender", "Ethnicity", "Education", "Experience", "Skills", "Interview Score"],
    biasCharacteristics: {
      overall: 87,
      gender: 92,
      age: 78,
      ethnicity: 91,
      education: 88,
    },
    fairnessMetrics: {
      demographicParity: 0.89,
      equalOpportunity: 0.92,
      predictiveParity: 0.85,
      equalizedOdds: 0.88,
    },
    domainTags: ["Employment", "Technology", "HR"],
  },
  {
    id: "loan-approval",
    name: "Bank Loan Approval Dataset",
    description: "Consumer loan application outcomes from financial institutions",
    recordCount: 15000,
    attributes: ["Age", "Gender", "Income", "Credit Score", "Employment Status", "Loan Amount"],
    biasCharacteristics: {
      overall: 73,
      gender: 81,
      age: 65,
      ethnicity: 69,
      education: 78,
    },
    fairnessMetrics: {
      demographicParity: 0.75,
      equalOpportunity: 0.79,
      predictiveParity: 0.68,
      equalizedOdds: 0.72,
    },
    domainTags: ["Finance", "Banking", "Credit"],
  },
  {
    id: "medical-diagnosis",
    name: "Healthcare Diagnosis Predictions",
    description: "Medical diagnosis outcomes across diverse patient populations",
    recordCount: 8500,
    attributes: ["Age", "Gender", "Ethnicity", "Symptoms", "Medical History", "Insurance Type"],
    biasCharacteristics: {
      overall: 82,
      gender: 88,
      age: 79,
      ethnicity: 76,
      education: 85,
    },
    fairnessMetrics: {
      demographicParity: 0.84,
      equalOpportunity: 0.86,
      predictiveParity: 0.78,
      equalizedOdds: 0.81,
    },
    domainTags: ["Healthcare", "Medicine", "Diagnostics"],
  },
  {
    id: "college-admission",
    name: "University Admission Decisions",
    description: "College acceptance records from diverse educational institutions",
    recordCount: 12000,
    attributes: ["Gender", "Ethnicity", "GPA", "Test Scores", "Extracurricular", "Family Income"],
    biasCharacteristics: {
      overall: 68,
      gender: 85,
      age: 90,
      ethnicity: 58,
      education: 62,
    },
    fairnessMetrics: {
      demographicParity: 0.71,
      equalOpportunity: 0.68,
      predictiveParity: 0.65,
      equalizedOdds: 0.67,
    },
    domainTags: ["Education", "Academia", "Admissions"],
  },
  {
    id: "criminal-recidivism",
    name: "Criminal Justice Risk Assessment",
    description: "Recidivism prediction data from criminal justice system",
    recordCount: 7200,
    attributes: ["Age", "Gender", "Ethnicity", "Prior Offenses", "Education", "Employment"],
    biasCharacteristics: {
      overall: 61,
      gender: 74,
      age: 66,
      ethnicity: 52,
      education: 68,
    },
    fairnessMetrics: {
      demographicParity: 0.63,
      equalOpportunity: 0.59,
      predictiveParity: 0.61,
      equalizedOdds: 0.58,
    },
    domainTags: ["Criminal Justice", "Public Safety", "Risk Assessment"],
  },
  {
    id: "job-promotion",
    name: "Corporate Promotion Analysis",
    description: "Employee promotion decisions across multiple industries",
    recordCount: 9500,
    attributes: ["Age", "Gender", "Ethnicity", "Tenure", "Performance Rating", "Department"],
    biasCharacteristics: {
      overall: 76,
      gender: 70,
      age: 74,
      ethnicity: 82,
      education: 77,
    },
    fairnessMetrics: {
      demographicParity: 0.77,
      equalOpportunity: 0.81,
      predictiveParity: 0.73,
      equalizedOdds: 0.75,
    },
    domainTags: ["HR", "Career Development", "Employment"],
  },
]

export function getDatasetById(id: string): Dataset | undefined {
  return SAMPLE_DATASETS.find((dataset) => dataset.id === id)
}

export function getBiasLevel(score: number): { level: string; color: string; icon: string } {
  if (score >= 85) return { level: "Excellent", color: "text-green-500", icon: "check-circle" }
  if (score >= 75) return { level: "Good", color: "text-blue-500", icon: "check-circle" }
  if (score >= 65) return { level: "Fair", color: "text-yellow-500", icon: "alert-circle" }
  return { level: "Needs Attention", color: "text-red-500", icon: "alert-triangle" }
}
