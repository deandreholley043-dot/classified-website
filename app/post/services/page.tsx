import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "services",
  sectionLabel: "Services",
  subcategories: [
    { value: "biz-opps", label: "Business Opportunities" },
    { value: "business-services", label: "Business Services" },
    { value: "cleaning", label: "Cleaning" },
    { value: "computer-services", label: "Computer Services" },
    { value: "creative", label: "Creative" },
    { value: "financial", label: "Financial" },
    { value: "health-beauty", label: "Health & Beauty" },
    { value: "home-improvement", label: "Home Improvement" },
    { value: "landscape-lawn", label: "Landscape / Lawn" },
    { value: "labor-moving", label: "Labor / Moving" },
    { value: "legal", label: "Legal" },
    { value: "massage", label: "Massage" },
    { value: "misc-services", label: "Miscellaneous" },
    { value: "real-estate-services", label: "Real Estate" },
  ],
  fields: [
    { name: "serviceType", label: "Service Type", type: "select", required: true, options: [
      { value: "offering", label: "Offering Services" },
      { value: "seeking", label: "Seeking Services" },
    ]},
    { name: "availability", label: "Availability", type: "select", options: [
      { value: "weekdays", label: "Weekdays" },
      { value: "weekends", label: "Weekends" },
      { value: "evenings", label: "Evenings" },
      { value: "flexible", label: "Flexible" },
      { value: "24-7", label: "24/7" },
    ]},
    { name: "experience", label: "Years of Experience", type: "number", placeholder: "e.g., 5" },
    { name: "licensed", label: "Licensed / Certified", type: "select", options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "in-progress", label: "In Progress" },
    ]},
    { name: "insurance", label: "Insurance", type: "select", options: [
      { value: "yes", label: "Fully Insured" },
      { value: "no", label: "Not Insured" },
      { value: "bonded", label: "Bonded & Insured" },
    ]},
    { name: "serviceArea", label: "Service Area", type: "text", placeholder: "e.g., Los Angeles area, 25 mile radius" },
    { name: "freeEstimate", label: "Free Estimates", type: "checkbox" },
  ],
  showPrice: true,
  priceLabel: "Starting Price / Rate",
}

export default function PostServicesPage() {
  return <SubmissionForm config={config} />
}
