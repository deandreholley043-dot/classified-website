import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "jobs",
  sectionLabel: "Jobs",
  subcategories: [
    { value: "accounting-finance", label: "Accounting / Finance" },
    { value: "admin-office", label: "Admin / Office" },
    { value: "computer-technical", label: "Computer / Technical" },
    { value: "customer-service", label: "Customer Service" },
    { value: "domestic", label: "Domestic" },
    { value: "driver-delivery", label: "Driver / Delivery / Courier" },
    { value: "education", label: "Education" },
    { value: "focus-group", label: "Focus Group / Studies" },
    { value: "job-wanted", label: "Job Wanted / Resume" },
    { value: "management-professional", label: "Management / Professional" },
    { value: "medical-health", label: "Medical / Health" },
    { value: "misc-jobs", label: "Miscellaneous" },
    { value: "real-estate-jobs", label: "Real Estate" },
    { value: "restaurant-retail", label: "Restaurant / Retail / Hotel" },
    { value: "sales-marketing", label: "Sales / Marketing" },
    { value: "salon-spa", label: "Salon / Spa" },
    { value: "show-biz", label: "Show Biz / Audition" },
    { value: "trades-labor", label: "Trades / Labor" },
  ],
  fields: [
    { name: "jobType", label: "Job Type", type: "select", required: true, options: [
      { value: "full-time", label: "Full-Time" },
      { value: "part-time", label: "Part-Time" },
      { value: "contract", label: "Contract" },
      { value: "temporary", label: "Temporary" },
      { value: "internship", label: "Internship" },
      { value: "freelance", label: "Freelance" },
    ]},
    { name: "salary", label: "Salary/Pay", type: "text", placeholder: "e.g., $50,000/year or $25/hour" },
    { name: "experience", label: "Experience Required", type: "select", options: [
      { value: "none", label: "No Experience" },
      { value: "entry", label: "Entry Level (0-2 years)" },
      { value: "mid", label: "Mid Level (2-5 years)" },
      { value: "senior", label: "Senior Level (5+ years)" },
    ]},
    { name: "remote", label: "Remote Work", type: "select", options: [
      { value: "onsite", label: "On-Site Only" },
      { value: "remote", label: "Fully Remote" },
      { value: "hybrid", label: "Hybrid" },
    ]},
    { name: "companyName", label: "Company Name", type: "text", placeholder: "Your company name" },
    { name: "benefits", label: "Benefits", type: "textarea", placeholder: "Health insurance, 401k, PTO, etc.", rows: 3 },
  ],
  showPrice: false,
  priceLabel: "Salary",
}

export default function PostJobPage() {
  return <SubmissionForm config={config} />
}
