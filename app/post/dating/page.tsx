import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "dating",
  sectionLabel: "Dating",
  subcategories: [
    { value: "women-seeking-men", label: "Women Seeking Men" },
    { value: "men-seeking-women", label: "Men Seeking Women" },
    { value: "men-seeking-men", label: "Men Seeking Men" },
    { value: "women-seeking-women", label: "Women Seeking Women" },
    { value: "trans", label: "Trans" },
  ],
  fields: [
    { name: "lookingFor", label: "Looking For", type: "select", required: true, options: [
      { value: "relationship", label: "Serious Relationship" },
      { value: "casual", label: "Casual Dating" },
      { value: "friendship", label: "Friendship" },
      { value: "activity-partner", label: "Activity Partner" },
      { value: "open", label: "Open to Anything" },
    ]},
    { name: "ageRange", label: "Preferred Age Range", type: "text", placeholder: "e.g., 25-35" },
    { name: "bodyType", label: "Body Type", type: "select", options: [
      { value: "athletic", label: "Athletic" },
      { value: "average", label: "Average" },
      { value: "curvy", label: "Curvy" },
      { value: "slim", label: "Slim" },
      { value: "other", label: "Other" },
    ]},
    { name: "height", label: "Height", type: "text", placeholder: "e.g., 5'8\" or 173cm" },
    { name: "ethnicity", label: "Ethnicity", type: "text", placeholder: "Optional" },
    { name: "smoking", label: "Smoking", type: "select", options: [
      { value: "non-smoker", label: "Non-Smoker" },
      { value: "occasional", label: "Occasional" },
      { value: "regular", label: "Regular Smoker" },
    ]},
    { name: "drinking", label: "Drinking", type: "select", options: [
      { value: "non-drinker", label: "Non-Drinker" },
      { value: "social", label: "Social Drinker" },
      { value: "regular", label: "Regular" },
    ]},
    { name: "interests", label: "Interests / Hobbies", type: "textarea", placeholder: "Movies, hiking, music, travel, cooking...", rows: 3 },
  ],
  showPrice: false,
  showAge: true,
}

export default function PostDatingPage() {
  return <SubmissionForm config={config} />
}
