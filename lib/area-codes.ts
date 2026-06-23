// Complete list of North American Area Codes (USA + Canada)
// NANP (North American Numbering Plan)

export interface AreaCode {
  code: string
  region: string
  state?: string
  province?: string
  country: "US" | "CA"
  major_city?: string
}

// US Area Codes by State
export const US_AREA_CODES: AreaCode[] = [
  // Alabama
  { code: "205", region: "Birmingham", state: "AL", country: "US", major_city: "Birmingham" },
  { code: "251", region: "Mobile", state: "AL", country: "US", major_city: "Mobile" },
  { code: "256", region: "Huntsville", state: "AL", country: "US", major_city: "Huntsville" },
  { code: "334", region: "Montgomery", state: "AL", country: "US", major_city: "Montgomery" },
  { code: "938", region: "Huntsville", state: "AL", country: "US", major_city: "Huntsville" },
  
  // Alaska
  { code: "907", region: "Alaska", state: "AK", country: "US", major_city: "Anchorage" },
  
  // Arizona
  { code: "480", region: "Phoenix East", state: "AZ", country: "US", major_city: "Scottsdale" },
  { code: "520", region: "Tucson", state: "AZ", country: "US", major_city: "Tucson" },
  { code: "602", region: "Phoenix", state: "AZ", country: "US", major_city: "Phoenix" },
  { code: "623", region: "Phoenix West", state: "AZ", country: "US", major_city: "Glendale" },
  { code: "928", region: "Northern Arizona", state: "AZ", country: "US", major_city: "Flagstaff" },
  
  // Arkansas
  { code: "479", region: "Northwest Arkansas", state: "AR", country: "US", major_city: "Fort Smith" },
  { code: "501", region: "Little Rock", state: "AR", country: "US", major_city: "Little Rock" },
  { code: "870", region: "Eastern Arkansas", state: "AR", country: "US", major_city: "Jonesboro" },
  
  // California
  { code: "209", region: "Central Valley", state: "CA", country: "US", major_city: "Stockton" },
  { code: "213", region: "Los Angeles", state: "CA", country: "US", major_city: "Los Angeles" },
  { code: "310", region: "West LA", state: "CA", country: "US", major_city: "Santa Monica" },
  { code: "323", region: "Los Angeles", state: "CA", country: "US", major_city: "Los Angeles" },
  { code: "341", region: "Oakland", state: "CA", country: "US", major_city: "Oakland" },
  { code: "408", region: "San Jose", state: "CA", country: "US", major_city: "San Jose" },
  { code: "415", region: "San Francisco", state: "CA", country: "US", major_city: "San Francisco" },
  { code: "424", region: "West LA", state: "CA", country: "US", major_city: "Santa Monica" },
  { code: "442", region: "Palm Springs", state: "CA", country: "US", major_city: "Oceanside" },
  { code: "510", region: "Oakland", state: "CA", country: "US", major_city: "Oakland" },
  { code: "530", region: "Northern California", state: "CA", country: "US", major_city: "Redding" },
  { code: "559", region: "Fresno", state: "CA", country: "US", major_city: "Fresno" },
  { code: "562", region: "Long Beach", state: "CA", country: "US", major_city: "Long Beach" },
  { code: "619", region: "San Diego", state: "CA", country: "US", major_city: "San Diego" },
  { code: "626", region: "Pasadena", state: "CA", country: "US", major_city: "Pasadena" },
  { code: "628", region: "San Francisco", state: "CA", country: "US", major_city: "San Francisco" },
  { code: "650", region: "San Mateo", state: "CA", country: "US", major_city: "Palo Alto" },
  { code: "657", region: "Anaheim", state: "CA", country: "US", major_city: "Anaheim" },
  { code: "661", region: "Bakersfield", state: "CA", country: "US", major_city: "Bakersfield" },
  { code: "669", region: "San Jose", state: "CA", country: "US", major_city: "San Jose" },
  { code: "707", region: "North Coast", state: "CA", country: "US", major_city: "Santa Rosa" },
  { code: "714", region: "Orange County", state: "CA", country: "US", major_city: "Anaheim" },
  { code: "747", region: "San Fernando Valley", state: "CA", country: "US", major_city: "Burbank" },
  { code: "760", region: "Palm Springs", state: "CA", country: "US", major_city: "Palm Springs" },
  { code: "805", region: "Ventura", state: "CA", country: "US", major_city: "Ventura" },
  { code: "818", region: "San Fernando Valley", state: "CA", country: "US", major_city: "Burbank" },
  { code: "820", region: "Central Valley", state: "CA", country: "US", major_city: "Stockton" },
  { code: "831", region: "Monterey", state: "CA", country: "US", major_city: "Salinas" },
  { code: "840", region: "San Diego", state: "CA", country: "US", major_city: "San Diego" },
  { code: "858", region: "San Diego North", state: "CA", country: "US", major_city: "La Jolla" },
  { code: "909", region: "Inland Empire", state: "CA", country: "US", major_city: "Ontario" },
  { code: "916", region: "Sacramento", state: "CA", country: "US", major_city: "Sacramento" },
  { code: "925", region: "East Bay", state: "CA", country: "US", major_city: "Concord" },
  { code: "949", region: "South OC", state: "CA", country: "US", major_city: "Irvine" },
  { code: "951", region: "Riverside", state: "CA", country: "US", major_city: "Riverside" },
  
  // Colorado
  { code: "303", region: "Denver", state: "CO", country: "US", major_city: "Denver" },
  { code: "719", region: "Colorado Springs", state: "CO", country: "US", major_city: "Colorado Springs" },
  { code: "720", region: "Denver", state: "CO", country: "US", major_city: "Denver" },
  { code: "970", region: "Western Colorado", state: "CO", country: "US", major_city: "Fort Collins" },
  { code: "983", region: "Denver", state: "CO", country: "US", major_city: "Denver" },
  
  // Connecticut
  { code: "203", region: "New Haven", state: "CT", country: "US", major_city: "New Haven" },
  { code: "475", region: "New Haven", state: "CT", country: "US", major_city: "Bridgeport" },
  { code: "860", region: "Hartford", state: "CT", country: "US", major_city: "Hartford" },
  { code: "959", region: "Hartford", state: "CT", country: "US", major_city: "Hartford" },
  
  // Delaware
  { code: "302", region: "Delaware", state: "DE", country: "US", major_city: "Wilmington" },
  
  // Florida
  { code: "239", region: "Fort Myers", state: "FL", country: "US", major_city: "Fort Myers" },
  { code: "305", region: "Miami", state: "FL", country: "US", major_city: "Miami" },
  { code: "321", region: "Orlando", state: "FL", country: "US", major_city: "Orlando" },
  { code: "352", region: "Gainesville", state: "FL", country: "US", major_city: "Gainesville" },
  { code: "386", region: "Daytona Beach", state: "FL", country: "US", major_city: "Daytona Beach" },
  { code: "407", region: "Orlando", state: "FL", country: "US", major_city: "Orlando" },
  { code: "561", region: "West Palm Beach", state: "FL", country: "US", major_city: "West Palm Beach" },
  { code: "689", region: "Orlando", state: "FL", country: "US", major_city: "Orlando" },
  { code: "727", region: "St. Petersburg", state: "FL", country: "US", major_city: "St. Petersburg" },
  { code: "754", region: "Fort Lauderdale", state: "FL", country: "US", major_city: "Fort Lauderdale" },
  { code: "772", region: "Treasure Coast", state: "FL", country: "US", major_city: "Port St. Lucie" },
  { code: "786", region: "Miami", state: "FL", country: "US", major_city: "Miami" },
  { code: "813", region: "Tampa", state: "FL", country: "US", major_city: "Tampa" },
  { code: "850", region: "Tallahassee", state: "FL", country: "US", major_city: "Tallahassee" },
  { code: "863", region: "Lakeland", state: "FL", country: "US", major_city: "Lakeland" },
  { code: "904", region: "Jacksonville", state: "FL", country: "US", major_city: "Jacksonville" },
  { code: "941", region: "Sarasota", state: "FL", country: "US", major_city: "Sarasota" },
  { code: "954", region: "Fort Lauderdale", state: "FL", country: "US", major_city: "Fort Lauderdale" },
  
  // Georgia
  { code: "229", region: "Albany", state: "GA", country: "US", major_city: "Albany" },
  { code: "404", region: "Atlanta", state: "GA", country: "US", major_city: "Atlanta" },
  { code: "470", region: "Atlanta", state: "GA", country: "US", major_city: "Atlanta" },
  { code: "478", region: "Macon", state: "GA", country: "US", major_city: "Macon" },
  { code: "678", region: "Atlanta", state: "GA", country: "US", major_city: "Atlanta" },
  { code: "706", region: "Augusta", state: "GA", country: "US", major_city: "Augusta" },
  { code: "762", region: "Augusta", state: "GA", country: "US", major_city: "Columbus" },
  { code: "770", region: "Atlanta Suburbs", state: "GA", country: "US", major_city: "Marietta" },
  { code: "912", region: "Savannah", state: "GA", country: "US", major_city: "Savannah" },
  { code: "943", region: "Savannah", state: "GA", country: "US", major_city: "Savannah" },
  
  // Hawaii
  { code: "808", region: "Hawaii", state: "HI", country: "US", major_city: "Honolulu" },
  
  // Idaho
  { code: "208", region: "Idaho", state: "ID", country: "US", major_city: "Boise" },
  { code: "986", region: "Idaho", state: "ID", country: "US", major_city: "Boise" },
  
  // Illinois
  { code: "217", region: "Springfield", state: "IL", country: "US", major_city: "Springfield" },
  { code: "224", region: "Chicago Suburbs", state: "IL", country: "US", major_city: "Evanston" },
  { code: "309", region: "Peoria", state: "IL", country: "US", major_city: "Peoria" },
  { code: "312", region: "Chicago", state: "IL", country: "US", major_city: "Chicago" },
  { code: "331", region: "Aurora", state: "IL", country: "US", major_city: "Aurora" },
  { code: "447", region: "Champaign", state: "IL", country: "US", major_city: "Champaign" },
  { code: "464", region: "Chicago", state: "IL", country: "US", major_city: "Chicago" },
  { code: "618", region: "Southern Illinois", state: "IL", country: "US", major_city: "Belleville" },
  { code: "630", region: "Chicago West Suburbs", state: "IL", country: "US", major_city: "Naperville" },
  { code: "708", region: "Chicago South Suburbs", state: "IL", country: "US", major_city: "Cicero" },
  { code: "773", region: "Chicago", state: "IL", country: "US", major_city: "Chicago" },
  { code: "779", region: "Rockford", state: "IL", country: "US", major_city: "Rockford" },
  { code: "815", region: "Rockford", state: "IL", country: "US", major_city: "Rockford" },
  { code: "847", region: "Chicago North Suburbs", state: "IL", country: "US", major_city: "Evanston" },
  { code: "872", region: "Chicago", state: "IL", country: "US", major_city: "Chicago" },
  
  // Indiana
  { code: "219", region: "Gary", state: "IN", country: "US", major_city: "Gary" },
  { code: "260", region: "Fort Wayne", state: "IN", country: "US", major_city: "Fort Wayne" },
  { code: "317", region: "Indianapolis", state: "IN", country: "US", major_city: "Indianapolis" },
  { code: "463", region: "Indianapolis", state: "IN", country: "US", major_city: "Indianapolis" },
  { code: "574", region: "South Bend", state: "IN", country: "US", major_city: "South Bend" },
  { code: "765", region: "Muncie", state: "IN", country: "US", major_city: "Lafayette" },
  { code: "812", region: "Evansville", state: "IN", country: "US", major_city: "Evansville" },
  { code: "930", region: "Evansville", state: "IN", country: "US", major_city: "Bloomington" },
  
  // Iowa
  { code: "319", region: "Cedar Rapids", state: "IA", country: "US", major_city: "Cedar Rapids" },
  { code: "515", region: "Des Moines", state: "IA", country: "US", major_city: "Des Moines" },
  { code: "563", region: "Davenport", state: "IA", country: "US", major_city: "Davenport" },
  { code: "641", region: "Mason City", state: "IA", country: "US", major_city: "Mason City" },
  { code: "712", region: "Sioux City", state: "IA", country: "US", major_city: "Sioux City" },
  
  // Kansas
  { code: "316", region: "Wichita", state: "KS", country: "US", major_city: "Wichita" },
  { code: "620", region: "Dodge City", state: "KS", country: "US", major_city: "Dodge City" },
  { code: "785", region: "Topeka", state: "KS", country: "US", major_city: "Topeka" },
  { code: "913", region: "Kansas City", state: "KS", country: "US", major_city: "Kansas City" },
  
  // Kentucky
  { code: "270", region: "Bowling Green", state: "KY", country: "US", major_city: "Bowling Green" },
  { code: "364", region: "Bowling Green", state: "KY", country: "US", major_city: "Owensboro" },
  { code: "502", region: "Louisville", state: "KY", country: "US", major_city: "Louisville" },
  { code: "606", region: "Eastern Kentucky", state: "KY", country: "US", major_city: "Ashland" },
  { code: "859", region: "Lexington", state: "KY", country: "US", major_city: "Lexington" },
  
  // Louisiana
  { code: "225", region: "Baton Rouge", state: "LA", country: "US", major_city: "Baton Rouge" },
  { code: "318", region: "Shreveport", state: "LA", country: "US", major_city: "Shreveport" },
  { code: "337", region: "Lafayette", state: "LA", country: "US", major_city: "Lafayette" },
  { code: "504", region: "New Orleans", state: "LA", country: "US", major_city: "New Orleans" },
  { code: "985", region: "Houma", state: "LA", country: "US", major_city: "Houma" },
  
  // Maine
  { code: "207", region: "Maine", state: "ME", country: "US", major_city: "Portland" },
  
  // Maryland
  { code: "240", region: "Western Maryland", state: "MD", country: "US", major_city: "Rockville" },
  { code: "301", region: "Western Maryland", state: "MD", country: "US", major_city: "Silver Spring" },
  { code: "410", region: "Baltimore", state: "MD", country: "US", major_city: "Baltimore" },
  { code: "443", region: "Baltimore", state: "MD", country: "US", major_city: "Baltimore" },
  { code: "667", region: "Baltimore", state: "MD", country: "US", major_city: "Baltimore" },
  
  // Massachusetts
  { code: "339", region: "Boston Metro", state: "MA", country: "US", major_city: "Boston" },
  { code: "351", region: "North Shore", state: "MA", country: "US", major_city: "Lowell" },
  { code: "413", region: "Western Massachusetts", state: "MA", country: "US", major_city: "Springfield" },
  { code: "508", region: "Worcester", state: "MA", country: "US", major_city: "Worcester" },
  { code: "617", region: "Boston", state: "MA", country: "US", major_city: "Boston" },
  { code: "774", region: "Worcester", state: "MA", country: "US", major_city: "Worcester" },
  { code: "781", region: "Boston Suburbs", state: "MA", country: "US", major_city: "Quincy" },
  { code: "857", region: "Boston", state: "MA", country: "US", major_city: "Boston" },
  { code: "978", region: "North Shore", state: "MA", country: "US", major_city: "Lowell" },
  
  // Michigan
  { code: "231", region: "Muskegon", state: "MI", country: "US", major_city: "Muskegon" },
  { code: "248", region: "Troy", state: "MI", country: "US", major_city: "Troy" },
  { code: "269", region: "Kalamazoo", state: "MI", country: "US", major_city: "Kalamazoo" },
  { code: "313", region: "Detroit", state: "MI", country: "US", major_city: "Detroit" },
  { code: "517", region: "Lansing", state: "MI", country: "US", major_city: "Lansing" },
  { code: "586", region: "Warren", state: "MI", country: "US", major_city: "Warren" },
  { code: "616", region: "Grand Rapids", state: "MI", country: "US", major_city: "Grand Rapids" },
  { code: "734", region: "Ann Arbor", state: "MI", country: "US", major_city: "Ann Arbor" },
  { code: "810", region: "Flint", state: "MI", country: "US", major_city: "Flint" },
  { code: "906", region: "Upper Peninsula", state: "MI", country: "US", major_city: "Marquette" },
  { code: "947", region: "Troy", state: "MI", country: "US", major_city: "Troy" },
  { code: "989", region: "Saginaw", state: "MI", country: "US", major_city: "Saginaw" },
  
  // Minnesota
  { code: "218", region: "Duluth", state: "MN", country: "US", major_city: "Duluth" },
  { code: "320", region: "St. Cloud", state: "MN", country: "US", major_city: "St. Cloud" },
  { code: "507", region: "Rochester", state: "MN", country: "US", major_city: "Rochester" },
  { code: "612", region: "Minneapolis", state: "MN", country: "US", major_city: "Minneapolis" },
  { code: "651", region: "St. Paul", state: "MN", country: "US", major_city: "St. Paul" },
  { code: "763", region: "Minneapolis Suburbs", state: "MN", country: "US", major_city: "Brooklyn Park" },
  { code: "952", region: "Bloomington", state: "MN", country: "US", major_city: "Bloomington" },
  
  // Mississippi
  { code: "228", region: "Gulfport", state: "MS", country: "US", major_city: "Gulfport" },
  { code: "601", region: "Jackson", state: "MS", country: "US", major_city: "Jackson" },
  { code: "662", region: "Tupelo", state: "MS", country: "US", major_city: "Tupelo" },
  { code: "769", region: "Jackson", state: "MS", country: "US", major_city: "Jackson" },
  
  // Missouri
  { code: "314", region: "St. Louis", state: "MO", country: "US", major_city: "St. Louis" },
  { code: "417", region: "Springfield", state: "MO", country: "US", major_city: "Springfield" },
  { code: "573", region: "Columbia", state: "MO", country: "US", major_city: "Columbia" },
  { code: "636", region: "St. Louis Suburbs", state: "MO", country: "US", major_city: "Chesterfield" },
  { code: "660", region: "Sedalia", state: "MO", country: "US", major_city: "Sedalia" },
  { code: "816", region: "Kansas City", state: "MO", country: "US", major_city: "Kansas City" },
  
  // Montana
  { code: "406", region: "Montana", state: "MT", country: "US", major_city: "Billings" },
  
  // Nebraska
  { code: "308", region: "Grand Island", state: "NE", country: "US", major_city: "Grand Island" },
  { code: "402", region: "Omaha", state: "NE", country: "US", major_city: "Omaha" },
  { code: "531", region: "Omaha", state: "NE", country: "US", major_city: "Omaha" },
  
  // Nevada
  { code: "702", region: "Las Vegas", state: "NV", country: "US", major_city: "Las Vegas" },
  { code: "725", region: "Las Vegas", state: "NV", country: "US", major_city: "Las Vegas" },
  { code: "775", region: "Reno", state: "NV", country: "US", major_city: "Reno" },
  
  // New Hampshire
  { code: "603", region: "New Hampshire", state: "NH", country: "US", major_city: "Manchester" },
  
  // New Jersey
  { code: "201", region: "Jersey City", state: "NJ", country: "US", major_city: "Jersey City" },
  { code: "551", region: "Jersey City", state: "NJ", country: "US", major_city: "Jersey City" },
  { code: "609", region: "Trenton", state: "NJ", country: "US", major_city: "Trenton" },
  { code: "640", region: "Trenton", state: "NJ", country: "US", major_city: "Atlantic City" },
  { code: "732", region: "New Brunswick", state: "NJ", country: "US", major_city: "New Brunswick" },
  { code: "848", region: "New Brunswick", state: "NJ", country: "US", major_city: "Toms River" },
  { code: "856", region: "Camden", state: "NJ", country: "US", major_city: "Camden" },
  { code: "862", region: "Newark", state: "NJ", country: "US", major_city: "Newark" },
  { code: "908", region: "Elizabeth", state: "NJ", country: "US", major_city: "Elizabeth" },
  { code: "973", region: "Newark", state: "NJ", country: "US", major_city: "Newark" },
  
  // New Mexico
  { code: "505", region: "Albuquerque", state: "NM", country: "US", major_city: "Albuquerque" },
  { code: "575", region: "Las Cruces", state: "NM", country: "US", major_city: "Las Cruces" },
  
  // New York
  { code: "212", region: "Manhattan", state: "NY", country: "US", major_city: "New York" },
  { code: "315", region: "Syracuse", state: "NY", country: "US", major_city: "Syracuse" },
  { code: "332", region: "Manhattan", state: "NY", country: "US", major_city: "New York" },
  { code: "347", region: "Brooklyn", state: "NY", country: "US", major_city: "Brooklyn" },
  { code: "516", region: "Nassau County", state: "NY", country: "US", major_city: "Hempstead" },
  { code: "518", region: "Albany", state: "NY", country: "US", major_city: "Albany" },
  { code: "585", region: "Rochester", state: "NY", country: "US", major_city: "Rochester" },
  { code: "607", region: "Binghamton", state: "NY", country: "US", major_city: "Binghamton" },
  { code: "631", region: "Suffolk County", state: "NY", country: "US", major_city: "Islip" },
  { code: "646", region: "Manhattan", state: "NY", country: "US", major_city: "New York" },
  { code: "680", region: "Syracuse", state: "NY", country: "US", major_city: "Syracuse" },
  { code: "716", region: "Buffalo", state: "NY", country: "US", major_city: "Buffalo" },
  { code: "718", region: "Brooklyn", state: "NY", country: "US", major_city: "Brooklyn" },
  { code: "838", region: "Albany", state: "NY", country: "US", major_city: "Albany" },
  { code: "845", region: "Hudson Valley", state: "NY", country: "US", major_city: "Poughkeepsie" },
  { code: "914", region: "Westchester", state: "NY", country: "US", major_city: "Yonkers" },
  { code: "917", region: "NYC", state: "NY", country: "US", major_city: "New York" },
  { code: "929", region: "Brooklyn", state: "NY", country: "US", major_city: "Brooklyn" },
  { code: "934", region: "Suffolk County", state: "NY", country: "US", major_city: "Islip" },
  
  // North Carolina
  { code: "252", region: "Greenville", state: "NC", country: "US", major_city: "Greenville" },
  { code: "336", region: "Greensboro", state: "NC", country: "US", major_city: "Greensboro" },
  { code: "704", region: "Charlotte", state: "NC", country: "US", major_city: "Charlotte" },
  { code: "743", region: "Greensboro", state: "NC", country: "US", major_city: "Greensboro" },
  { code: "828", region: "Asheville", state: "NC", country: "US", major_city: "Asheville" },
  { code: "910", region: "Fayetteville", state: "NC", country: "US", major_city: "Fayetteville" },
  { code: "919", region: "Raleigh", state: "NC", country: "US", major_city: "Raleigh" },
  { code: "980", region: "Charlotte", state: "NC", country: "US", major_city: "Charlotte" },
  { code: "984", region: "Raleigh", state: "NC", country: "US", major_city: "Raleigh" },
  
  // North Dakota
  { code: "701", region: "North Dakota", state: "ND", country: "US", major_city: "Fargo" },
  
  // Ohio
  { code: "216", region: "Cleveland", state: "OH", country: "US", major_city: "Cleveland" },
  { code: "220", region: "Newark", state: "OH", country: "US", major_city: "Newark" },
  { code: "234", region: "Akron", state: "OH", country: "US", major_city: "Akron" },
  { code: "283", region: "Cincinnati", state: "OH", country: "US", major_city: "Cincinnati" },
  { code: "326", region: "Dayton", state: "OH", country: "US", major_city: "Dayton" },
  { code: "330", region: "Akron", state: "OH", country: "US", major_city: "Akron" },
  { code: "380", region: "Columbus", state: "OH", country: "US", major_city: "Columbus" },
  { code: "419", region: "Toledo", state: "OH", country: "US", major_city: "Toledo" },
  { code: "440", region: "Cleveland Suburbs", state: "OH", country: "US", major_city: "Lorain" },
  { code: "513", region: "Cincinnati", state: "OH", country: "US", major_city: "Cincinnati" },
  { code: "567", region: "Toledo", state: "OH", country: "US", major_city: "Toledo" },
  { code: "614", region: "Columbus", state: "OH", country: "US", major_city: "Columbus" },
  { code: "740", region: "Southeast Ohio", state: "OH", country: "US", major_city: "Athens" },
  { code: "937", region: "Dayton", state: "OH", country: "US", major_city: "Dayton" },
  
  // Oklahoma
  { code: "405", region: "Oklahoma City", state: "OK", country: "US", major_city: "Oklahoma City" },
  { code: "539", region: "Tulsa", state: "OK", country: "US", major_city: "Tulsa" },
  { code: "572", region: "Oklahoma City", state: "OK", country: "US", major_city: "Oklahoma City" },
  { code: "580", region: "Lawton", state: "OK", country: "US", major_city: "Lawton" },
  { code: "918", region: "Tulsa", state: "OK", country: "US", major_city: "Tulsa" },
  
  // Oregon
  { code: "458", region: "Eugene", state: "OR", country: "US", major_city: "Eugene" },
  { code: "503", region: "Portland", state: "OR", country: "US", major_city: "Portland" },
  { code: "541", region: "Eugene", state: "OR", country: "US", major_city: "Eugene" },
  { code: "971", region: "Portland", state: "OR", country: "US", major_city: "Portland" },
  
  // Pennsylvania
  { code: "215", region: "Philadelphia", state: "PA", country: "US", major_city: "Philadelphia" },
  { code: "223", region: "Harrisburg", state: "PA", country: "US", major_city: "Lancaster" },
  { code: "267", region: "Philadelphia", state: "PA", country: "US", major_city: "Philadelphia" },
  { code: "272", region: "Scranton", state: "PA", country: "US", major_city: "Scranton" },
  { code: "412", region: "Pittsburgh", state: "PA", country: "US", major_city: "Pittsburgh" },
  { code: "445", region: "Philadelphia", state: "PA", country: "US", major_city: "Philadelphia" },
  { code: "484", region: "Allentown", state: "PA", country: "US", major_city: "Allentown" },
  { code: "570", region: "Scranton", state: "PA", country: "US", major_city: "Scranton" },
  { code: "582", region: "Pittsburgh", state: "PA", country: "US", major_city: "Pittsburgh" },
  { code: "610", region: "Allentown", state: "PA", country: "US", major_city: "Allentown" },
  { code: "717", region: "Harrisburg", state: "PA", country: "US", major_city: "Harrisburg" },
  { code: "724", region: "Pittsburgh Suburbs", state: "PA", country: "US", major_city: "New Castle" },
  { code: "814", region: "Erie", state: "PA", country: "US", major_city: "Erie" },
  { code: "835", region: "Allentown", state: "PA", country: "US", major_city: "Allentown" },
  { code: "878", region: "Pittsburgh", state: "PA", country: "US", major_city: "Pittsburgh" },
  
  // Rhode Island
  { code: "401", region: "Rhode Island", state: "RI", country: "US", major_city: "Providence" },
  
  // South Carolina
  { code: "803", region: "Columbia", state: "SC", country: "US", major_city: "Columbia" },
  { code: "839", region: "Columbia", state: "SC", country: "US", major_city: "Columbia" },
  { code: "843", region: "Charleston", state: "SC", country: "US", major_city: "Charleston" },
  { code: "854", region: "Charleston", state: "SC", country: "US", major_city: "Charleston" },
  { code: "864", region: "Greenville", state: "SC", country: "US", major_city: "Greenville" },
  
  // South Dakota
  { code: "605", region: "South Dakota", state: "SD", country: "US", major_city: "Sioux Falls" },
  
  // Tennessee
  { code: "423", region: "Chattanooga", state: "TN", country: "US", major_city: "Chattanooga" },
  { code: "615", region: "Nashville", state: "TN", country: "US", major_city: "Nashville" },
  { code: "629", region: "Nashville", state: "TN", country: "US", major_city: "Nashville" },
  { code: "731", region: "Jackson", state: "TN", country: "US", major_city: "Jackson" },
  { code: "865", region: "Knoxville", state: "TN", country: "US", major_city: "Knoxville" },
  { code: "901", region: "Memphis", state: "TN", country: "US", major_city: "Memphis" },
  { code: "931", region: "Clarksville", state: "TN", country: "US", major_city: "Clarksville" },
  
  // Texas
  { code: "210", region: "San Antonio", state: "TX", country: "US", major_city: "San Antonio" },
  { code: "214", region: "Dallas", state: "TX", country: "US", major_city: "Dallas" },
  { code: "254", region: "Waco", state: "TX", country: "US", major_city: "Waco" },
  { code: "281", region: "Houston", state: "TX", country: "US", major_city: "Houston" },
  { code: "325", region: "Abilene", state: "TX", country: "US", major_city: "Abilene" },
  { code: "346", region: "Houston", state: "TX", country: "US", major_city: "Houston" },
  { code: "361", region: "Corpus Christi", state: "TX", country: "US", major_city: "Corpus Christi" },
  { code: "409", region: "Beaumont", state: "TX", country: "US", major_city: "Beaumont" },
  { code: "430", region: "Tyler", state: "TX", country: "US", major_city: "Tyler" },
  { code: "432", region: "Midland", state: "TX", country: "US", major_city: "Midland" },
  { code: "469", region: "Dallas", state: "TX", country: "US", major_city: "Dallas" },
  { code: "512", region: "Austin", state: "TX", country: "US", major_city: "Austin" },
  { code: "682", region: "Fort Worth", state: "TX", country: "US", major_city: "Fort Worth" },
  { code: "713", region: "Houston", state: "TX", country: "US", major_city: "Houston" },
  { code: "726", region: "San Antonio", state: "TX", country: "US", major_city: "San Antonio" },
  { code: "737", region: "Austin", state: "TX", country: "US", major_city: "Austin" },
  { code: "806", region: "Lubbock", state: "TX", country: "US", major_city: "Lubbock" },
  { code: "817", region: "Fort Worth", state: "TX", country: "US", major_city: "Fort Worth" },
  { code: "830", region: "New Braunfels", state: "TX", country: "US", major_city: "New Braunfels" },
  { code: "832", region: "Houston", state: "TX", country: "US", major_city: "Houston" },
  { code: "903", region: "Tyler", state: "TX", country: "US", major_city: "Tyler" },
  { code: "915", region: "El Paso", state: "TX", country: "US", major_city: "El Paso" },
  { code: "936", region: "Conroe", state: "TX", country: "US", major_city: "Conroe" },
  { code: "940", region: "Wichita Falls", state: "TX", country: "US", major_city: "Denton" },
  { code: "945", region: "Dallas", state: "TX", country: "US", major_city: "Frisco" },
  { code: "956", region: "Laredo", state: "TX", country: "US", major_city: "Laredo" },
  { code: "972", region: "Dallas", state: "TX", country: "US", major_city: "Dallas" },
  { code: "979", region: "College Station", state: "TX", country: "US", major_city: "College Station" },
  
  // Utah
  { code: "385", region: "Salt Lake City", state: "UT", country: "US", major_city: "Salt Lake City" },
  { code: "435", region: "St. George", state: "UT", country: "US", major_city: "St. George" },
  { code: "801", region: "Salt Lake City", state: "UT", country: "US", major_city: "Salt Lake City" },
  
  // Vermont
  { code: "802", region: "Vermont", state: "VT", country: "US", major_city: "Burlington" },
  
  // Virginia
  { code: "276", region: "Bristol", state: "VA", country: "US", major_city: "Bristol" },
  { code: "434", region: "Lynchburg", state: "VA", country: "US", major_city: "Charlottesville" },
  { code: "540", region: "Roanoke", state: "VA", country: "US", major_city: "Roanoke" },
  { code: "571", region: "Northern Virginia", state: "VA", country: "US", major_city: "Arlington" },
  { code: "703", region: "Northern Virginia", state: "VA", country: "US", major_city: "Alexandria" },
  { code: "757", region: "Norfolk", state: "VA", country: "US", major_city: "Norfolk" },
  { code: "804", region: "Richmond", state: "VA", country: "US", major_city: "Richmond" },
  { code: "826", region: "Richmond", state: "VA", country: "US", major_city: "Richmond" },
  { code: "948", region: "Norfolk", state: "VA", country: "US", major_city: "Virginia Beach" },
  
  // Washington
  { code: "206", region: "Seattle", state: "WA", country: "US", major_city: "Seattle" },
  { code: "253", region: "Tacoma", state: "WA", country: "US", major_city: "Tacoma" },
  { code: "360", region: "Vancouver", state: "WA", country: "US", major_city: "Vancouver" },
  { code: "425", region: "Bellevue", state: "WA", country: "US", major_city: "Bellevue" },
  { code: "509", region: "Spokane", state: "WA", country: "US", major_city: "Spokane" },
  { code: "564", region: "Vancouver", state: "WA", country: "US", major_city: "Olympia" },
  
  // Washington D.C.
  { code: "202", region: "Washington DC", state: "DC", country: "US", major_city: "Washington" },
  
  // West Virginia
  { code: "304", region: "West Virginia", state: "WV", country: "US", major_city: "Charleston" },
  { code: "681", region: "West Virginia", state: "WV", country: "US", major_city: "Charleston" },
  
  // Wisconsin
  { code: "262", region: "Racine", state: "WI", country: "US", major_city: "Racine" },
  { code: "274", region: "Green Bay", state: "WI", country: "US", major_city: "Green Bay" },
  { code: "414", region: "Milwaukee", state: "WI", country: "US", major_city: "Milwaukee" },
  { code: "534", region: "Eau Claire", state: "WI", country: "US", major_city: "Eau Claire" },
  { code: "608", region: "Madison", state: "WI", country: "US", major_city: "Madison" },
  { code: "715", region: "Eau Claire", state: "WI", country: "US", major_city: "Eau Claire" },
  { code: "920", region: "Green Bay", state: "WI", country: "US", major_city: "Green Bay" },
  
  // Wyoming
  { code: "307", region: "Wyoming", state: "WY", country: "US", major_city: "Cheyenne" },
]

// Canadian Area Codes by Province
export const CA_AREA_CODES: AreaCode[] = [
  // Alberta
  { code: "403", region: "Calgary", province: "AB", country: "CA", major_city: "Calgary" },
  { code: "587", region: "Alberta", province: "AB", country: "CA", major_city: "Calgary" },
  { code: "780", region: "Edmonton", province: "AB", country: "CA", major_city: "Edmonton" },
  { code: "825", region: "Alberta", province: "AB", country: "CA", major_city: "Calgary" },
  { code: "368", region: "Alberta", province: "AB", country: "CA", major_city: "Calgary" },
  
  // British Columbia
  { code: "236", region: "British Columbia", province: "BC", country: "CA", major_city: "Vancouver" },
  { code: "250", region: "British Columbia", province: "BC", country: "CA", major_city: "Victoria" },
  { code: "604", region: "Vancouver", province: "BC", country: "CA", major_city: "Vancouver" },
  { code: "672", region: "British Columbia", province: "BC", country: "CA", major_city: "Vancouver" },
  { code: "778", region: "British Columbia", province: "BC", country: "CA", major_city: "Vancouver" },
  
  // Manitoba
  { code: "204", region: "Manitoba", province: "MB", country: "CA", major_city: "Winnipeg" },
  { code: "431", region: "Manitoba", province: "MB", country: "CA", major_city: "Winnipeg" },
  { code: "584", region: "Manitoba", province: "MB", country: "CA", major_city: "Winnipeg" },
  
  // New Brunswick
  { code: "506", region: "New Brunswick", province: "NB", country: "CA", major_city: "Saint John" },
  { code: "428", region: "New Brunswick", province: "NB", country: "CA", major_city: "Moncton" },
  
  // Newfoundland and Labrador
  { code: "709", region: "Newfoundland", province: "NL", country: "CA", major_city: "St. John's" },
  { code: "879", region: "Newfoundland", province: "NL", country: "CA", major_city: "St. John's" },
  
  // Northwest Territories
  { code: "867", region: "Northern Territories", province: "NT", country: "CA", major_city: "Yellowknife" },
  
  // Nova Scotia
  { code: "902", region: "Nova Scotia/PEI", province: "NS", country: "CA", major_city: "Halifax" },
  { code: "782", region: "Nova Scotia/PEI", province: "NS", country: "CA", major_city: "Halifax" },
  
  // Nunavut
  { code: "867", region: "Nunavut", province: "NU", country: "CA", major_city: "Iqaluit" },
  
  // Ontario
  { code: "226", region: "Southwestern Ontario", province: "ON", country: "CA", major_city: "London" },
  { code: "249", region: "Northern Ontario", province: "ON", country: "CA", major_city: "Sudbury" },
  { code: "289", region: "Greater Toronto", province: "ON", country: "CA", major_city: "Mississauga" },
  { code: "343", region: "Ottawa", province: "ON", country: "CA", major_city: "Ottawa" },
  { code: "365", region: "Greater Toronto", province: "ON", country: "CA", major_city: "Hamilton" },
  { code: "382", region: "Ontario", province: "ON", country: "CA", major_city: "London" },
  { code: "416", region: "Toronto", province: "ON", country: "CA", major_city: "Toronto" },
  { code: "437", region: "Toronto", province: "ON", country: "CA", major_city: "Toronto" },
  { code: "519", region: "Southwestern Ontario", province: "ON", country: "CA", major_city: "London" },
  { code: "548", region: "Southwestern Ontario", province: "ON", country: "CA", major_city: "Kitchener" },
  { code: "613", region: "Ottawa", province: "ON", country: "CA", major_city: "Ottawa" },
  { code: "647", region: "Toronto", province: "ON", country: "CA", major_city: "Toronto" },
  { code: "683", region: "Ontario", province: "ON", country: "CA", major_city: "Toronto" },
  { code: "705", region: "Northern Ontario", province: "ON", country: "CA", major_city: "Sudbury" },
  { code: "742", region: "Ontario", province: "ON", country: "CA", major_city: "Toronto" },
  { code: "753", region: "Ontario", province: "ON", country: "CA", major_city: "Ottawa" },
  { code: "807", region: "Northwestern Ontario", province: "ON", country: "CA", major_city: "Thunder Bay" },
  { code: "905", region: "Greater Toronto", province: "ON", country: "CA", major_city: "Mississauga" },
  { code: "942", region: "Ontario", province: "ON", country: "CA", major_city: "Toronto" },
  
  // Prince Edward Island
  { code: "902", region: "PEI", province: "PE", country: "CA", major_city: "Charlottetown" },
  { code: "782", region: "PEI", province: "PE", country: "CA", major_city: "Charlottetown" },
  
  // Quebec
  { code: "263", region: "Quebec", province: "QC", country: "CA", major_city: "Montreal" },
  { code: "354", region: "Quebec", province: "QC", country: "CA", major_city: "Sherbrooke" },
  { code: "367", region: "Quebec", province: "QC", country: "CA", major_city: "Quebec City" },
  { code: "418", region: "Quebec City", province: "QC", country: "CA", major_city: "Quebec City" },
  { code: "438", region: "Montreal", province: "QC", country: "CA", major_city: "Montreal" },
  { code: "450", region: "Greater Montreal", province: "QC", country: "CA", major_city: "Laval" },
  { code: "468", region: "Quebec", province: "QC", country: "CA", major_city: "Quebec City" },
  { code: "514", region: "Montreal", province: "QC", country: "CA", major_city: "Montreal" },
  { code: "579", region: "Greater Montreal", province: "QC", country: "CA", major_city: "Longueuil" },
  { code: "581", region: "Quebec City", province: "QC", country: "CA", major_city: "Quebec City" },
  { code: "819", region: "Western Quebec", province: "QC", country: "CA", major_city: "Gatineau" },
  { code: "873", region: "Western Quebec", province: "QC", country: "CA", major_city: "Sherbrooke" },
  
  // Saskatchewan
  { code: "306", region: "Saskatchewan", province: "SK", country: "CA", major_city: "Regina" },
  { code: "474", region: "Saskatchewan", province: "SK", country: "CA", major_city: "Saskatoon" },
  { code: "639", region: "Saskatchewan", province: "SK", country: "CA", major_city: "Saskatoon" },
  
  // Yukon
  { code: "867", region: "Yukon", province: "YT", country: "CA", major_city: "Whitehorse" },
]

// Combined list of all area codes
export const ALL_AREA_CODES: AreaCode[] = [...US_AREA_CODES, ...CA_AREA_CODES]

// US States list
export const US_STATES = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "DC", name: "Washington DC" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
]

// Canadian Provinces list
export const CA_PROVINCES = [
  { code: "AB", name: "Alberta" },
  { code: "BC", name: "British Columbia" },
  { code: "MB", name: "Manitoba" },
  { code: "NB", name: "New Brunswick" },
  { code: "NL", name: "Newfoundland and Labrador" },
  { code: "NS", name: "Nova Scotia" },
  { code: "NT", name: "Northwest Territories" },
  { code: "NU", name: "Nunavut" },
  { code: "ON", name: "Ontario" },
  { code: "PE", name: "Prince Edward Island" },
  { code: "QC", name: "Quebec" },
  { code: "SK", name: "Saskatchewan" },
  { code: "YT", name: "Yukon" },
]

// Helper functions
export function getAreaCodesByState(stateCode: string): AreaCode[] {
  return US_AREA_CODES.filter(ac => ac.state === stateCode)
}

export function getAreaCodesByProvince(provinceCode: string): AreaCode[] {
  return CA_AREA_CODES.filter(ac => ac.province === provinceCode)
}

export function getAreaCodesByCountry(country: "US" | "CA"): AreaCode[] {
  return country === "US" ? US_AREA_CODES : CA_AREA_CODES
}

export function lookupAreaCode(code: string): AreaCode | undefined {
  return ALL_AREA_CODES.find(ac => ac.code === code)
}

export function getAreaCodesForCity(city: string): AreaCode[] {
  const searchCity = city.toLowerCase()
  return ALL_AREA_CODES.filter(ac => 
    ac.major_city?.toLowerCase().includes(searchCity) ||
    ac.region.toLowerCase().includes(searchCity)
  )
}

export function validatePhoneNumber(phone: string): { valid: boolean; areaCode?: AreaCode } {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, "")
  
  // Check for valid North American format (10 or 11 digits)
  if (digits.length === 10) {
    const areaCode = lookupAreaCode(digits.substring(0, 3))
    return { valid: !!areaCode, areaCode }
  }
  
  if (digits.length === 11 && digits.startsWith("1")) {
    const areaCode = lookupAreaCode(digits.substring(1, 4))
    return { valid: !!areaCode, areaCode }
  }
  
  return { valid: false }
}

export function formatPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`
  }
  
  return phone
}

// Get all unique states/provinces with their area codes count
export function getRegionsSummary(): { code: string; name: string; country: "US" | "CA"; areaCodesCount: number }[] {
  const usRegions = US_STATES.map(state => ({
    code: state.code,
    name: state.name,
    country: "US" as const,
    areaCodesCount: getAreaCodesByState(state.code).length
  }))
  
  const caRegions = CA_PROVINCES.map(prov => ({
    code: prov.code,
    name: prov.name,
    country: "CA" as const,
    areaCodesCount: getAreaCodesByProvince(prov.code).length
  }))
  
  return [...usRegions, ...caRegions]
}
