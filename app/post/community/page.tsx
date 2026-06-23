import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "community",
  sectionLabel: "Community",
  subcategories: [
    { value: "childcare", label: "Childcare" },
    { value: "classes-workshops", label: "Classes / Workshops" },
    { value: "general", label: "General" },
    { value: "groups", label: "Groups" },
    { value: "lost-found", label: "Lost & Found" },
    { value: "volunteers", label: "Volunteers" },
  ],
  fields: [
    { name: "eventType", label: "Type", type: "select", required: true, options: [
      { value: "event", label: "Event / Happening" },
      { value: "class", label: "Class / Workshop" },
      { value: "group", label: "Group / Club" },
      { value: "lost", label: "Lost Item" },
      { value: "found", label: "Found Item" },
      { value: "volunteer", label: "Volunteer Opportunity" },
      { value: "childcare", label: "Childcare" },
      { value: "other", label: "Other" },
    ]},
    { name: "eventDate", label: "Date (if applicable)", type: "date" },
    { name: "eventTime", label: "Time", type: "text", placeholder: "e.g., 7:00 PM - 9:00 PM" },
    { name: "venue", label: "Venue / Location Name", type: "text", placeholder: "e.g., Community Center, Online" },
    { name: "recurring", label: "Recurring", type: "select", options: [
      { value: "one-time", label: "One-Time Event" },
      { value: "weekly", label: "Weekly" },
      { value: "bi-weekly", label: "Bi-Weekly" },
      { value: "monthly", label: "Monthly" },
      { value: "ongoing", label: "Ongoing" },
    ]},
    { name: "ageGroup", label: "Age Group", type: "select", options: [
      { value: "all-ages", label: "All Ages" },
      { value: "kids", label: "Kids (0-12)" },
      { value: "teens", label: "Teens (13-17)" },
      { value: "adults", label: "Adults (18+)" },
      { value: "seniors", label: "Seniors (55+)" },
    ]},
  ],
  showPrice: true,
  priceLabel: "Cost / Fee",
}

export default function PostCommunityPage() {
  return <SubmissionForm config={config} />
}
