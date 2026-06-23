import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "buy-sell-trade",
  sectionLabel: "Buy / Sell / Trade",
  subcategories: [
    { value: "antiques-collectibles", label: "Antiques / Collectibles" },
    { value: "appliances", label: "Appliances" },
    { value: "business", label: "Business" },
    { value: "boats-motorcycles", label: "Boats & Motorcycles" },
    { value: "farm-garden", label: "Farm / Garden" },
    { value: "clothing-jewelry", label: "Clothing / Jewelry" },
    { value: "computers-electronics", label: "Computers / Electronics" },
    { value: "household-items", label: "Household Items" },
    { value: "free", label: "Free" },
    { value: "furniture", label: "Furniture" },
    { value: "miscellaneous", label: "Miscellaneous" },
    { value: "pets", label: "Pets / Pet Supplies" },
    { value: "sports-equipment", label: "Sports Equipment" },
    { value: "tickets", label: "Tickets" },
    { value: "tools-materials", label: "Tools / Materials" },
    { value: "want-trade", label: "Want / Trade" },
    { value: "yard-sales", label: "Yard Sales" },
  ],
  fields: [
    { name: "listingType", label: "Listing Type", type: "select", required: true, options: [
      { value: "for-sale", label: "For Sale" },
      { value: "wanted", label: "Wanted" },
      { value: "trade", label: "For Trade" },
      { value: "free", label: "Free" },
    ]},
    { name: "condition", label: "Condition", type: "select", options: [
      { value: "new", label: "New (Never Used)" },
      { value: "like-new", label: "Like New" },
      { value: "excellent", label: "Excellent" },
      { value: "good", label: "Good" },
      { value: "fair", label: "Fair" },
      { value: "parts", label: "For Parts / Not Working" },
    ]},
    { name: "brand", label: "Brand / Manufacturer", type: "text", placeholder: "e.g., Apple, Samsung, IKEA" },
    { name: "model", label: "Model", type: "text", placeholder: "Model name or number" },
    { name: "quantity", label: "Quantity", type: "number", min: 1, placeholder: "1" },
    { name: "deliveryOption", label: "Delivery", type: "select", options: [
      { value: "pickup", label: "Pickup Only" },
      { value: "will-deliver", label: "Will Deliver" },
      { value: "shipping", label: "Will Ship" },
      { value: "flexible", label: "Flexible" },
    ]},
    { name: "negotiable", label: "Price Negotiable", type: "checkbox" },
  ],
  showPrice: true,
  priceLabel: "Price",
}

export default function PostBuySellTradePage() {
  return <SubmissionForm config={config} />
}
