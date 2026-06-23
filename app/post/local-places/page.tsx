import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "local-places",
  sectionLabel: "Local Places",
  subcategories: [
    { value: "events", label: "Events" },
    { value: "bars-clubs", label: "Bars / Clubs" },
    { value: "restaurants", label: "Restaurants" },
    { value: "salons-nails-spas", label: "Salons / Nails / Spas" },
  ],
  fields: [
    { name: "placeType", label: "Type", type: "select", required: true, options: [
      { value: "restaurant", label: "Restaurant" },
      { value: "bar", label: "Bar / Pub" },
      { value: "club", label: "Club / Nightlife" },
      { value: "cafe", label: "Cafe / Coffee Shop" },
      { value: "salon", label: "Salon / Barbershop" },
      { value: "spa", label: "Spa / Wellness" },
      { value: "event-venue", label: "Event Venue" },
      { value: "other", label: "Other" },
    ]},
    { name: "businessName", label: "Business Name", type: "text", placeholder: "Name of the establishment" },
    { name: "cuisine", label: "Cuisine / Specialty", type: "text", placeholder: "e.g., Italian, Sushi, Craft Cocktails" },
    { name: "hours", label: "Hours of Operation", type: "text", placeholder: "e.g., Mon-Sat 11am-10pm" },
    { name: "priceRange", label: "Price Range", type: "select", options: [
      { value: "$", label: "$ - Budget Friendly" },
      { value: "$$", label: "$$ - Moderate" },
      { value: "$$$", label: "$$$ - Upscale" },
      { value: "$$$$", label: "$$$$ - Fine Dining" },
    ]},
    { name: "features", label: "Features", type: "textarea", placeholder: "e.g., Happy Hour, Live Music, Outdoor Seating, Private Rooms", rows: 2 },
    { name: "website", label: "Website", type: "text", placeholder: "https://..." },
    { name: "reservations", label: "Reservations", type: "select", options: [
      { value: "not-needed", label: "Not Needed" },
      { value: "recommended", label: "Recommended" },
      { value: "required", label: "Required" },
    ]},
  ],
  showPrice: false,
}

export default function PostLocalPlacesPage() {
  return <SubmissionForm config={config} />
}
