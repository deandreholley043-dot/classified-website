import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "automotive",
  sectionLabel: "Automotive",
  subcategories: [
    { value: "auto-truck-rv", label: "Auto / Truck / RV" },
    { value: "auto-parts", label: "Auto Parts" },
    { value: "automotive-services", label: "Services" },
  ],
  fields: [
    { name: "vehicleType", label: "Vehicle Type", type: "select", required: true, options: [
      { value: "car", label: "Car / Sedan" },
      { value: "suv", label: "SUV / Crossover" },
      { value: "truck", label: "Truck / Pickup" },
      { value: "van", label: "Van / Minivan" },
      { value: "motorcycle", label: "Motorcycle" },
      { value: "rv", label: "RV / Camper" },
      { value: "boat", label: "Boat" },
      { value: "parts", label: "Parts / Accessories" },
      { value: "other", label: "Other" },
    ]},
    { name: "make", label: "Make", type: "text", placeholder: "e.g., Toyota, Ford, Honda" },
    { name: "model", label: "Model", type: "text", placeholder: "e.g., Camry, F-150, Civic" },
    { name: "year", label: "Year", type: "number", min: 1900, max: 2027, placeholder: "e.g., 2020" },
    { name: "mileage", label: "Mileage", type: "number", placeholder: "e.g., 45000" },
    { name: "condition", label: "Condition", type: "select", options: [
      { value: "new", label: "New" },
      { value: "like-new", label: "Like New" },
      { value: "excellent", label: "Excellent" },
      { value: "good", label: "Good" },
      { value: "fair", label: "Fair" },
      { value: "parts", label: "For Parts" },
    ]},
    { name: "transmission", label: "Transmission", type: "select", options: [
      { value: "automatic", label: "Automatic" },
      { value: "manual", label: "Manual" },
      { value: "cvt", label: "CVT" },
    ]},
    { name: "fuelType", label: "Fuel Type", type: "select", options: [
      { value: "gasoline", label: "Gasoline" },
      { value: "diesel", label: "Diesel" },
      { value: "electric", label: "Electric" },
      { value: "hybrid", label: "Hybrid" },
      { value: "other", label: "Other" },
    ]},
    { name: "color", label: "Color", type: "text", placeholder: "Exterior color" },
    { name: "vin", label: "VIN (Optional)", type: "text", placeholder: "Vehicle Identification Number" },
  ],
  showPrice: true,
  priceLabel: "Asking Price",
}

export default function PostAutomotivePage() {
  return <SubmissionForm config={config} />
}
