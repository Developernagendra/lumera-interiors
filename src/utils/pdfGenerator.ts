// import { jsPDF } from 'jspdf'; // Temporarily commented out due to missing dependency

interface EstimateResult {
  estimatedCost: { min: number; max: number; average: number };
  materialSuggestions: string[];
  timeline: string;
  recommendedPackage: string;
}

interface EstimateInputs {
  roomType: string;
  area: number;
  budget: number | null;
  designStyle: string;
}

export const generateQuotePDF = (result: EstimateResult, inputs: EstimateInputs) => {
  // const doc = new jsPDF(...);
  console.log('PDF Generation temporarily disabled. Please run `npm install jspdf` to enable.');
  alert('PDF Generation temporarily disabled. Please run `npm install jspdf` in your terminal to enable this feature.');
};
