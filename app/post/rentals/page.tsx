import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "rentals",
  sectionLabel: "Rentals",
  subcategories: [
    { value: "roommates", label: "Roommates" },
    { value: "apt-condo-house", label: "Apt / Condo / House" },
    { value: "commercial-rentals", label: "Commercial" },
    { value: "vacation-rentals", label: "Vacation Rentals" },
    { value: "misc-rentals", label: "Miscellaneous" },
    { value: "rentals-wanted", label: "Rentals Wanted" },
  ],
  fields: [
    { name: "propertyType", label: "Property Type", type: "select", required: true, options: [
      { value: "apartment", label: "Apartment" },
      { value: "condo", label: "Condo / Townhouse" },
      { value: "house", label: "House" },
      { value: "room", label: "Room" },
      { value: "studio", label: "Studio" },
      { value: "commercial", label: "Commercial Space" },
      { value: "other", label: "Other" },
    ]},
    { name: "bedrooms", label: "Bedrooms", type: "select", options: [
      { value: "studio", label: "Studio" },
      { value: "1", label: "1 Bedroom" },
      { value: "2", label: "2 Bedrooms" },
      { value: "3", label: "3 Bedrooms" },
      { value: "4", label: "4 Bedrooms" },
      { value: "5+", label: "5+ Bedrooms" },
    ]},
    { name: "bathrooms", label: "Bathrooms", type: "select", options: [
      { value: "1", label: "1 Bathroom" },
      { value: "1.5", label: "1.5 Bathrooms" },
      { value: "2", label: "2 Bathrooms" },
      { value: "2.5", label: "2.5 Bathrooms" },
      { value: "3+", label: "3+ Bathrooms" },
    ]},
    { name: "sqft", label: "Square Feet", type: "number", placeholder: "e.g., 1200" },
    { name: "availableDate", label: "Available Date", type: "date" },
    { name: "leaseLength", label: "Lease Length", type: "select", options: [
      { value: "month-to-month", label: "Month to Month" },
      { value: "3-months", label: "3 Months" },
      { value: "6-months", label: "6 Months" },
      { value: "1-year", label: "1 Year" },
      { value: "flexible", label: "Flexible" },
    ]},
    { name: "petsAllowed", label: "Pets Allowed", type: "select", options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "cats", label: "Cats Only" },
      { value: "dogs", label: "Dogs Only" },
      { value: "negotiable", label: "Negotiable" },
    ]},
    { name: "utilities", label: "Utilities Included", type: "text", placeholder: "e.g., Water, Gas, Electric, Internet" },
    { name: "parking", label: "Parking", type: "select", options: [
      { value: "none", label: "No Parking" },
      { value: "street", label: "Street Parking" },
      { value: "1-car", label: "1 Car Garage/Spot" },
      { value: "2-car", label: "2 Car Garage/Spots" },
    ]},
    { name: "laundry", label: "Laundry", type: "select", options: [
      { value: "in-unit", label: "In Unit" },
      { value: "in-building", label: "In Building" },
      { value: "none", label: "None" },
    ]},
    { name: "deposit", label: "Security Deposit", type: "number", placeholder: "Amount in USD" },
  ],
  showPrice: true,
  priceLabel: "Monthly Rent",
}

export default function PostRentalsPage() {
  return <SubmissionForm config={config} />
}
