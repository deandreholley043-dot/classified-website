import { SubmissionForm, type SectionConfig } from "@/components/submission-form"

const config: SectionConfig = {
  section: "musician",
  sectionLabel: "Musician",
  subcategories: [
    { value: "musicians-available", label: "Available / Wanted" },
    { value: "music-equipment", label: "Equipment / Instruments" },
    { value: "music-instruction", label: "Instruction / Lessons" },
    { value: "music-services", label: "Services" },
    { value: "plug-the-band", label: "Plug the Band" },
  ],
  fields: [
    { name: "musicianType", label: "Type", type: "select", required: true, options: [
      { value: "musician-available", label: "Musician Available" },
      { value: "seeking-musicians", label: "Seeking Musicians" },
      { value: "band-forming", label: "Band Forming" },
      { value: "equipment-sale", label: "Equipment for Sale" },
      { value: "lessons", label: "Offering Lessons" },
      { value: "seeking-lessons", label: "Seeking Lessons" },
      { value: "studio", label: "Studio Services" },
      { value: "gig", label: "Gig / Performance" },
    ]},
    { name: "instruments", label: "Instrument(s)", type: "text", placeholder: "e.g., Guitar, Drums, Vocals, Bass" },
    { name: "genres", label: "Genre(s)", type: "text", placeholder: "e.g., Rock, Jazz, Country, Hip-Hop" },
    { name: "experience", label: "Experience Level", type: "select", options: [
      { value: "beginner", label: "Beginner (0-2 years)" },
      { value: "intermediate", label: "Intermediate (2-5 years)" },
      { value: "advanced", label: "Advanced (5-10 years)" },
      { value: "professional", label: "Professional (10+ years)" },
    ]},
    { name: "availability", label: "Availability", type: "text", placeholder: "e.g., Weekends, Evenings" },
    { name: "hasEquipment", label: "Has Own Equipment", type: "checkbox" },
    { name: "hasTransport", label: "Has Transportation", type: "checkbox" },
    { name: "influences", label: "Influences / Style", type: "textarea", placeholder: "Artists or bands that influence your style", rows: 2 },
  ],
  showPrice: true,
  priceLabel: "Price / Rate",
}

export default function PostMusicianPage() {
  return <SubmissionForm config={config} />
}
