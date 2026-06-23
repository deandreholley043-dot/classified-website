import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "real-estate",
  sectionLabel: "Real Estate",
  subcategories: [
    { value: "house-condo", label: "House / Condo" },
    { value: "land-for-sale", label: "Land for Sale" },
    { value: "commercial-real-estate", label: "Commercial" },
    { value: "misc-real-estate", label: "Miscellaneous" },
    { value: "real-estate-wanted", label: "Real Estate Wanted" },
  ],
  fields: [
    { name: "propertyType", label: "Property Type", type: "select", required: true, options: [
      { value: "single-family", label: "Single Family Home" },
      { value: "condo", label: "Condo" },
      { value: "townhouse", label: "Townhouse" },
      { value: "multi-family", label: "Multi-Family" },
      { value: "land", label: "Land / Lot" },
      { value: "commercial", label: "Commercial" },
      { value: "mobile-home", label: "Mobile Home" },
      { value: "other", label: "Other" },
    ]},
    { name: "bedrooms", label: "Bedrooms", type: "select", options: [
      { value: "1", label: "1 Bedroom" },
      { value: "2", label: "2 Bedrooms" },
      { value: "3", label: "3 Bedrooms" },
      { value: "4", label: "4 Bedrooms" },
      { value: "5", label: "5 Bedrooms" },
      { value: "6+", label: "6+ Bedrooms" },
    ]},
    { name: "bathrooms", label: "Bathrooms", type: "select", options: [
      { value: "1", label: "1 Bathroom" },
      { value: "1.5", label: "1.5 Bathrooms" },
      { value: "2", label: "2 Bathrooms" },
      { value: "2.5", label: "2.5 Bathrooms" },
      { value: "3", label: "3 Bathrooms" },
      { value: "4+", label: "4+ Bathrooms" },
    ]},
    { name: "sqft", label: "Square Feet", type: "number", placeholder: "e.g., 2000" },
    { name: "lotSize", label: "Lot Size (acres)", type: "text", placeholder: "e.g., 0.25 acres" },
    { name: "yearBuilt", label: "Year Built", type: "number", min: 1800, max: 2027, placeholder: "e.g., 1990" },
    { name: "garage", label: "Garage", type: "select", options: [
      { value: "none", label: "No Garage" },
      { value: "1-car", label: "1 Car" },
      { value: "2-car", label: "2 Car" },
      { value: "3-car", label: "3+ Car" },
      { value: "carport", label: "Carport" },
    ]},
    { name: "hoa", label: "HOA Fees (Monthly)", type: "number", placeholder: "Leave blank if none" },
    { name: "openHouse", label: "Open House Date", type: "date" },
  ],
  showPrice: true,
  priceLabel: "Asking Price",
}

export default function PostRealEstatePage() {
  return <SubmissionForm config={config} />
}
