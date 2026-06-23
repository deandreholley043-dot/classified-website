// US ZIP Codes and Canadian Postal Codes Database
// Comprehensive coverage for location-based features

export interface ZipCodeEntry {
  code: string
  city: string
  state: string
  stateCode: string
  country: "US" | "CA"
  latitude?: number
  longitude?: number
  timezone?: string
}

// US ZIP Code Ranges by State
export const US_ZIP_RANGES: Record<string, { min: string; max: string; state: string }[]> = {
  AL: [{ min: "35000", max: "36999", state: "Alabama" }],
  AK: [{ min: "99500", max: "99999", state: "Alaska" }],
  AZ: [{ min: "85000", max: "86999", state: "Arizona" }],
  AR: [{ min: "71600", max: "72999", state: "Arkansas" }],
  CA: [{ min: "90000", max: "96699", state: "California" }],
  CO: [{ min: "80000", max: "81699", state: "Colorado" }],
  CT: [{ min: "06000", max: "06999", state: "Connecticut" }],
  DE: [{ min: "19700", max: "19999", state: "Delaware" }],
  DC: [{ min: "20000", max: "20099", state: "District of Columbia" }, { min: "20200", max: "20599", state: "District of Columbia" }],
  FL: [{ min: "32000", max: "34999", state: "Florida" }],
  GA: [{ min: "30000", max: "31999", state: "Georgia" }, { min: "39800", max: "39999", state: "Georgia" }],
  HI: [{ min: "96700", max: "96899", state: "Hawaii" }],
  ID: [{ min: "83200", max: "83899", state: "Idaho" }],
  IL: [{ min: "60000", max: "62999", state: "Illinois" }],
  IN: [{ min: "46000", max: "47999", state: "Indiana" }],
  IA: [{ min: "50000", max: "52899", state: "Iowa" }],
  KS: [{ min: "66000", max: "67999", state: "Kansas" }],
  KY: [{ min: "40000", max: "42799", state: "Kentucky" }],
  LA: [{ min: "70000", max: "71499", state: "Louisiana" }],
  ME: [{ min: "03900", max: "04999", state: "Maine" }],
  MD: [{ min: "20600", max: "21999", state: "Maryland" }],
  MA: [{ min: "01000", max: "02799", state: "Massachusetts" }],
  MI: [{ min: "48000", max: "49999", state: "Michigan" }],
  MN: [{ min: "55000", max: "56799", state: "Minnesota" }],
  MS: [{ min: "38600", max: "39799", state: "Mississippi" }],
  MO: [{ min: "63000", max: "65899", state: "Missouri" }],
  MT: [{ min: "59000", max: "59999", state: "Montana" }],
  NE: [{ min: "68000", max: "69399", state: "Nebraska" }],
  NV: [{ min: "88900", max: "89899", state: "Nevada" }],
  NH: [{ min: "03000", max: "03899", state: "New Hampshire" }],
  NJ: [{ min: "07000", max: "08999", state: "New Jersey" }],
  NM: [{ min: "87000", max: "88499", state: "New Mexico" }],
  NY: [{ min: "00500", max: "00599", state: "New York" }, { min: "10000", max: "14999", state: "New York" }],
  NC: [{ min: "27000", max: "28999", state: "North Carolina" }],
  ND: [{ min: "58000", max: "58899", state: "North Dakota" }],
  OH: [{ min: "43000", max: "45999", state: "Ohio" }],
  OK: [{ min: "73000", max: "74999", state: "Oklahoma" }],
  OR: [{ min: "97000", max: "97999", state: "Oregon" }],
  PA: [{ min: "15000", max: "19699", state: "Pennsylvania" }],
  RI: [{ min: "02800", max: "02999", state: "Rhode Island" }],
  SC: [{ min: "29000", max: "29999", state: "South Carolina" }],
  SD: [{ min: "57000", max: "57799", state: "South Dakota" }],
  TN: [{ min: "37000", max: "38599", state: "Tennessee" }],
  TX: [{ min: "75000", max: "79999", state: "Texas" }, { min: "88500", max: "88599", state: "Texas" }],
  UT: [{ min: "84000", max: "84799", state: "Utah" }],
  VT: [{ min: "05000", max: "05999", state: "Vermont" }],
  VA: [{ min: "20100", max: "20199", state: "Virginia" }, { min: "22000", max: "24699", state: "Virginia" }],
  WA: [{ min: "98000", max: "99499", state: "Washington" }],
  WV: [{ min: "24700", max: "26899", state: "West Virginia" }],
  WI: [{ min: "53000", max: "54999", state: "Wisconsin" }],
  WY: [{ min: "82000", max: "83199", state: "Wyoming" }],
  PR: [{ min: "00600", max: "00999", state: "Puerto Rico" }],
  VI: [{ min: "00800", max: "00899", state: "Virgin Islands" }],
  GU: [{ min: "96910", max: "96932", state: "Guam" }],
  AS: [{ min: "96799", max: "96799", state: "American Samoa" }],
  MP: [{ min: "96950", max: "96952", state: "Northern Mariana Islands" }],
}

// Major US Cities with ZIP Codes
export const US_MAJOR_CITIES: ZipCodeEntry[] = [
  // Alabama
  { code: "35201", city: "Birmingham", state: "Alabama", stateCode: "AL", country: "US", latitude: 33.5207, longitude: -86.8025 },
  { code: "35801", city: "Huntsville", state: "Alabama", stateCode: "AL", country: "US", latitude: 34.7304, longitude: -86.5861 },
  { code: "36101", city: "Montgomery", state: "Alabama", stateCode: "AL", country: "US", latitude: 32.3792, longitude: -86.3077 },
  { code: "36601", city: "Mobile", state: "Alabama", stateCode: "AL", country: "US", latitude: 30.6954, longitude: -88.0399 },
  
  // Alaska
  { code: "99501", city: "Anchorage", state: "Alaska", stateCode: "AK", country: "US", latitude: 61.2181, longitude: -149.9003 },
  { code: "99701", city: "Fairbanks", state: "Alaska", stateCode: "AK", country: "US", latitude: 64.8378, longitude: -147.7164 },
  { code: "99801", city: "Juneau", state: "Alaska", stateCode: "AK", country: "US", latitude: 58.3019, longitude: -134.4197 },
  
  // Arizona
  { code: "85001", city: "Phoenix", state: "Arizona", stateCode: "AZ", country: "US", latitude: 33.4484, longitude: -112.0740 },
  { code: "85701", city: "Tucson", state: "Arizona", stateCode: "AZ", country: "US", latitude: 32.2226, longitude: -110.9747 },
  { code: "85281", city: "Tempe", state: "Arizona", stateCode: "AZ", country: "US", latitude: 33.4255, longitude: -111.9400 },
  { code: "85201", city: "Mesa", state: "Arizona", stateCode: "AZ", country: "US", latitude: 33.4152, longitude: -111.8315 },
  { code: "85301", city: "Glendale", state: "Arizona", stateCode: "AZ", country: "US", latitude: 33.5387, longitude: -112.1860 },
  { code: "86001", city: "Flagstaff", state: "Arizona", stateCode: "AZ", country: "US", latitude: 35.1983, longitude: -111.6513 },
  
  // Arkansas
  { code: "72201", city: "Little Rock", state: "Arkansas", stateCode: "AR", country: "US", latitude: 34.7465, longitude: -92.2896 },
  { code: "72701", city: "Fayetteville", state: "Arkansas", stateCode: "AR", country: "US", latitude: 36.0626, longitude: -94.1574 },
  { code: "72901", city: "Fort Smith", state: "Arkansas", stateCode: "AR", country: "US", latitude: 35.3859, longitude: -94.3985 },
  
  // California
  { code: "90001", city: "Los Angeles", state: "California", stateCode: "CA", country: "US", latitude: 33.9425, longitude: -118.2551 },
  { code: "90210", city: "Beverly Hills", state: "California", stateCode: "CA", country: "US", latitude: 34.0901, longitude: -118.4065 },
  { code: "90401", city: "Santa Monica", state: "California", stateCode: "CA", country: "US", latitude: 34.0195, longitude: -118.4912 },
  { code: "91101", city: "Pasadena", state: "California", stateCode: "CA", country: "US", latitude: 34.1478, longitude: -118.1445 },
  { code: "92101", city: "San Diego", state: "California", stateCode: "CA", country: "US", latitude: 32.7157, longitude: -117.1611 },
  { code: "94102", city: "San Francisco", state: "California", stateCode: "CA", country: "US", latitude: 37.7749, longitude: -122.4194 },
  { code: "94501", city: "Alameda", state: "California", stateCode: "CA", country: "US", latitude: 37.7652, longitude: -122.2416 },
  { code: "94601", city: "Oakland", state: "California", stateCode: "CA", country: "US", latitude: 37.8044, longitude: -122.2712 },
  { code: "95101", city: "San Jose", state: "California", stateCode: "CA", country: "US", latitude: 37.3382, longitude: -121.8863 },
  { code: "95814", city: "Sacramento", state: "California", stateCode: "CA", country: "US", latitude: 38.5816, longitude: -121.4944 },
  { code: "92602", city: "Irvine", state: "California", stateCode: "CA", country: "US", latitude: 33.6846, longitude: -117.8265 },
  { code: "93101", city: "Santa Barbara", state: "California", stateCode: "CA", country: "US", latitude: 34.4208, longitude: -119.6982 },
  { code: "92701", city: "Santa Ana", state: "California", stateCode: "CA", country: "US", latitude: 33.7455, longitude: -117.8677 },
  { code: "90802", city: "Long Beach", state: "California", stateCode: "CA", country: "US", latitude: 33.7701, longitude: -118.1937 },
  { code: "93701", city: "Fresno", state: "California", stateCode: "CA", country: "US", latitude: 36.7378, longitude: -119.7871 },
  
  // Colorado
  { code: "80202", city: "Denver", state: "Colorado", stateCode: "CO", country: "US", latitude: 39.7392, longitude: -104.9903 },
  { code: "80301", city: "Boulder", state: "Colorado", stateCode: "CO", country: "US", latitude: 40.0150, longitude: -105.2705 },
  { code: "80903", city: "Colorado Springs", state: "Colorado", stateCode: "CO", country: "US", latitude: 38.8339, longitude: -104.8214 },
  { code: "80521", city: "Fort Collins", state: "Colorado", stateCode: "CO", country: "US", latitude: 40.5853, longitude: -105.0844 },
  { code: "81501", city: "Grand Junction", state: "Colorado", stateCode: "CO", country: "US", latitude: 39.0639, longitude: -108.5506 },
  
  // Connecticut
  { code: "06101", city: "Hartford", state: "Connecticut", stateCode: "CT", country: "US", latitude: 41.7658, longitude: -72.6734 },
  { code: "06501", city: "New Haven", state: "Connecticut", stateCode: "CT", country: "US", latitude: 41.3083, longitude: -72.9279 },
  { code: "06901", city: "Stamford", state: "Connecticut", stateCode: "CT", country: "US", latitude: 41.0534, longitude: -73.5387 },
  { code: "06601", city: "Bridgeport", state: "Connecticut", stateCode: "CT", country: "US", latitude: 41.1865, longitude: -73.1952 },
  
  // Delaware
  { code: "19801", city: "Wilmington", state: "Delaware", stateCode: "DE", country: "US", latitude: 39.7391, longitude: -75.5398 },
  { code: "19901", city: "Dover", state: "Delaware", stateCode: "DE", country: "US", latitude: 39.1582, longitude: -75.5244 },
  
  // District of Columbia
  { code: "20001", city: "Washington", state: "District of Columbia", stateCode: "DC", country: "US", latitude: 38.9072, longitude: -77.0369 },
  { code: "20500", city: "Washington (White House)", state: "District of Columbia", stateCode: "DC", country: "US", latitude: 38.8977, longitude: -77.0365 },
  
  // Florida
  { code: "33101", city: "Miami", state: "Florida", stateCode: "FL", country: "US", latitude: 25.7617, longitude: -80.1918 },
  { code: "33301", city: "Fort Lauderdale", state: "Florida", stateCode: "FL", country: "US", latitude: 26.1224, longitude: -80.1373 },
  { code: "33401", city: "West Palm Beach", state: "Florida", stateCode: "FL", country: "US", latitude: 26.7153, longitude: -80.0534 },
  { code: "32801", city: "Orlando", state: "Florida", stateCode: "FL", country: "US", latitude: 28.5383, longitude: -81.3792 },
  { code: "33601", city: "Tampa", state: "Florida", stateCode: "FL", country: "US", latitude: 27.9506, longitude: -82.4572 },
  { code: "32201", city: "Jacksonville", state: "Florida", stateCode: "FL", country: "US", latitude: 30.3322, longitude: -81.6557 },
  { code: "32301", city: "Tallahassee", state: "Florida", stateCode: "FL", country: "US", latitude: 30.4383, longitude: -84.2807 },
  { code: "33701", city: "St. Petersburg", state: "Florida", stateCode: "FL", country: "US", latitude: 27.7676, longitude: -82.6403 },
  { code: "34102", city: "Naples", state: "Florida", stateCode: "FL", country: "US", latitude: 26.1420, longitude: -81.7948 },
  
  // Georgia
  { code: "30301", city: "Atlanta", state: "Georgia", stateCode: "GA", country: "US", latitude: 33.7490, longitude: -84.3880 },
  { code: "31401", city: "Savannah", state: "Georgia", stateCode: "GA", country: "US", latitude: 32.0809, longitude: -81.0912 },
  { code: "30901", city: "Augusta", state: "Georgia", stateCode: "GA", country: "US", latitude: 33.4735, longitude: -82.0105 },
  { code: "31201", city: "Macon", state: "Georgia", stateCode: "GA", country: "US", latitude: 32.8407, longitude: -83.6324 },
  
  // Hawaii
  { code: "96801", city: "Honolulu", state: "Hawaii", stateCode: "HI", country: "US", latitude: 21.3069, longitude: -157.8583 },
  { code: "96720", city: "Hilo", state: "Hawaii", stateCode: "HI", country: "US", latitude: 19.7297, longitude: -155.0900 },
  { code: "96761", city: "Lahaina", state: "Hawaii", stateCode: "HI", country: "US", latitude: 20.8783, longitude: -156.6825 },
  
  // Idaho
  { code: "83701", city: "Boise", state: "Idaho", stateCode: "ID", country: "US", latitude: 43.6150, longitude: -116.2023 },
  { code: "83201", city: "Pocatello", state: "Idaho", stateCode: "ID", country: "US", latitude: 42.8713, longitude: -112.4455 },
  { code: "83301", city: "Twin Falls", state: "Idaho", stateCode: "ID", country: "US", latitude: 42.5558, longitude: -114.4701 },
  
  // Illinois
  { code: "60601", city: "Chicago", state: "Illinois", stateCode: "IL", country: "US", latitude: 41.8781, longitude: -87.6298 },
  { code: "60602", city: "Chicago (Loop)", state: "Illinois", stateCode: "IL", country: "US", latitude: 41.8819, longitude: -87.6278 },
  { code: "62701", city: "Springfield", state: "Illinois", stateCode: "IL", country: "US", latitude: 39.7817, longitude: -89.6501 },
  { code: "61101", city: "Rockford", state: "Illinois", stateCode: "IL", country: "US", latitude: 42.2711, longitude: -89.0940 },
  { code: "60201", city: "Evanston", state: "Illinois", stateCode: "IL", country: "US", latitude: 42.0451, longitude: -87.6877 },
  { code: "61801", city: "Champaign", state: "Illinois", stateCode: "IL", country: "US", latitude: 40.1164, longitude: -88.2434 },
  
  // Indiana
  { code: "46201", city: "Indianapolis", state: "Indiana", stateCode: "IN", country: "US", latitude: 39.7684, longitude: -86.1581 },
  { code: "46801", city: "Fort Wayne", state: "Indiana", stateCode: "IN", country: "US", latitude: 41.0793, longitude: -85.1394 },
  { code: "47401", city: "Bloomington", state: "Indiana", stateCode: "IN", country: "US", latitude: 39.1653, longitude: -86.5264 },
  { code: "46601", city: "South Bend", state: "Indiana", stateCode: "IN", country: "US", latitude: 41.6764, longitude: -86.2520 },
  
  // Iowa
  { code: "50301", city: "Des Moines", state: "Iowa", stateCode: "IA", country: "US", latitude: 41.5868, longitude: -93.6250 },
  { code: "52401", city: "Cedar Rapids", state: "Iowa", stateCode: "IA", country: "US", latitude: 41.9779, longitude: -91.6656 },
  { code: "52240", city: "Iowa City", state: "Iowa", stateCode: "IA", country: "US", latitude: 41.6611, longitude: -91.5302 },
  
  // Kansas
  { code: "67201", city: "Wichita", state: "Kansas", stateCode: "KS", country: "US", latitude: 37.6872, longitude: -97.3301 },
  { code: "66101", city: "Kansas City", state: "Kansas", stateCode: "KS", country: "US", latitude: 39.1141, longitude: -94.6275 },
  { code: "66601", city: "Topeka", state: "Kansas", stateCode: "KS", country: "US", latitude: 39.0473, longitude: -95.6752 },
  
  // Kentucky
  { code: "40201", city: "Louisville", state: "Kentucky", stateCode: "KY", country: "US", latitude: 38.2527, longitude: -85.7585 },
  { code: "40501", city: "Lexington", state: "Kentucky", stateCode: "KY", country: "US", latitude: 38.0406, longitude: -84.5037 },
  { code: "42101", city: "Bowling Green", state: "Kentucky", stateCode: "KY", country: "US", latitude: 36.9685, longitude: -86.4808 },
  
  // Louisiana
  { code: "70112", city: "New Orleans", state: "Louisiana", stateCode: "LA", country: "US", latitude: 29.9511, longitude: -90.0715 },
  { code: "70801", city: "Baton Rouge", state: "Louisiana", stateCode: "LA", country: "US", latitude: 30.4515, longitude: -91.1871 },
  { code: "71101", city: "Shreveport", state: "Louisiana", stateCode: "LA", country: "US", latitude: 32.5252, longitude: -93.7502 },
  
  // Maine
  { code: "04101", city: "Portland", state: "Maine", stateCode: "ME", country: "US", latitude: 43.6591, longitude: -70.2568 },
  { code: "04330", city: "Augusta", state: "Maine", stateCode: "ME", country: "US", latitude: 44.3106, longitude: -69.7795 },
  { code: "04401", city: "Bangor", state: "Maine", stateCode: "ME", country: "US", latitude: 44.8016, longitude: -68.7712 },
  
  // Maryland
  { code: "21201", city: "Baltimore", state: "Maryland", stateCode: "MD", country: "US", latitude: 39.2904, longitude: -76.6122 },
  { code: "20850", city: "Rockville", state: "Maryland", stateCode: "MD", country: "US", latitude: 39.0840, longitude: -77.1528 },
  { code: "21401", city: "Annapolis", state: "Maryland", stateCode: "MD", country: "US", latitude: 38.9784, longitude: -76.4922 },
  
  // Massachusetts
  { code: "02101", city: "Boston", state: "Massachusetts", stateCode: "MA", country: "US", latitude: 42.3601, longitude: -71.0589 },
  { code: "02139", city: "Cambridge", state: "Massachusetts", stateCode: "MA", country: "US", latitude: 42.3736, longitude: -71.1097 },
  { code: "01101", city: "Springfield", state: "Massachusetts", stateCode: "MA", country: "US", latitude: 42.1015, longitude: -72.5898 },
  { code: "01601", city: "Worcester", state: "Massachusetts", stateCode: "MA", country: "US", latitude: 42.2626, longitude: -71.8023 },
  
  // Michigan
  { code: "48201", city: "Detroit", state: "Michigan", stateCode: "MI", country: "US", latitude: 42.3314, longitude: -83.0458 },
  { code: "49501", city: "Grand Rapids", state: "Michigan", stateCode: "MI", country: "US", latitude: 42.9634, longitude: -85.6681 },
  { code: "48823", city: "East Lansing", state: "Michigan", stateCode: "MI", country: "US", latitude: 42.7370, longitude: -84.4839 },
  { code: "48101", city: "Allen Park", state: "Michigan", stateCode: "MI", country: "US", latitude: 42.2573, longitude: -83.2110 },
  { code: "48104", city: "Ann Arbor", state: "Michigan", stateCode: "MI", country: "US", latitude: 42.2808, longitude: -83.7430 },
  
  // Minnesota
  { code: "55401", city: "Minneapolis", state: "Minnesota", stateCode: "MN", country: "US", latitude: 44.9778, longitude: -93.2650 },
  { code: "55101", city: "St. Paul", state: "Minnesota", stateCode: "MN", country: "US", latitude: 44.9537, longitude: -93.0900 },
  { code: "55801", city: "Duluth", state: "Minnesota", stateCode: "MN", country: "US", latitude: 46.7867, longitude: -92.1005 },
  { code: "55901", city: "Rochester", state: "Minnesota", stateCode: "MN", country: "US", latitude: 44.0121, longitude: -92.4802 },
  
  // Mississippi
  { code: "39201", city: "Jackson", state: "Mississippi", stateCode: "MS", country: "US", latitude: 32.2988, longitude: -90.1848 },
  { code: "39530", city: "Biloxi", state: "Mississippi", stateCode: "MS", country: "US", latitude: 30.3960, longitude: -88.8853 },
  { code: "39401", city: "Hattiesburg", state: "Mississippi", stateCode: "MS", country: "US", latitude: 31.3271, longitude: -89.2903 },
  
  // Missouri
  { code: "64101", city: "Kansas City", state: "Missouri", stateCode: "MO", country: "US", latitude: 39.0997, longitude: -94.5786 },
  { code: "63101", city: "St. Louis", state: "Missouri", stateCode: "MO", country: "US", latitude: 38.6270, longitude: -90.1994 },
  { code: "65801", city: "Springfield", state: "Missouri", stateCode: "MO", country: "US", latitude: 37.2090, longitude: -93.2923 },
  { code: "65201", city: "Columbia", state: "Missouri", stateCode: "MO", country: "US", latitude: 38.9517, longitude: -92.3341 },
  
  // Montana
  { code: "59601", city: "Helena", state: "Montana", stateCode: "MT", country: "US", latitude: 46.5891, longitude: -112.0391 },
  { code: "59101", city: "Billings", state: "Montana", stateCode: "MT", country: "US", latitude: 45.7833, longitude: -108.5007 },
  { code: "59801", city: "Missoula", state: "Montana", stateCode: "MT", country: "US", latitude: 46.8721, longitude: -113.9940 },
  
  // Nebraska
  { code: "68501", city: "Lincoln", state: "Nebraska", stateCode: "NE", country: "US", latitude: 40.8258, longitude: -96.6852 },
  { code: "68101", city: "Omaha", state: "Nebraska", stateCode: "NE", country: "US", latitude: 41.2565, longitude: -95.9345 },
  
  // Nevada
  { code: "89101", city: "Las Vegas", state: "Nevada", stateCode: "NV", country: "US", latitude: 36.1699, longitude: -115.1398 },
  { code: "89501", city: "Reno", state: "Nevada", stateCode: "NV", country: "US", latitude: 39.5296, longitude: -119.8138 },
  { code: "89701", city: "Carson City", state: "Nevada", stateCode: "NV", country: "US", latitude: 39.1638, longitude: -119.7674 },
  
  // New Hampshire
  { code: "03101", city: "Manchester", state: "New Hampshire", stateCode: "NH", country: "US", latitude: 42.9956, longitude: -71.4548 },
  { code: "03301", city: "Concord", state: "New Hampshire", stateCode: "NH", country: "US", latitude: 43.2081, longitude: -71.5376 },
  { code: "03801", city: "Portsmouth", state: "New Hampshire", stateCode: "NH", country: "US", latitude: 43.0718, longitude: -70.7626 },
  
  // New Jersey
  { code: "07101", city: "Newark", state: "New Jersey", stateCode: "NJ", country: "US", latitude: 40.7357, longitude: -74.1724 },
  { code: "08601", city: "Trenton", state: "New Jersey", stateCode: "NJ", country: "US", latitude: 40.2171, longitude: -74.7429 },
  { code: "07302", city: "Jersey City", state: "New Jersey", stateCode: "NJ", country: "US", latitude: 40.7178, longitude: -74.0431 },
  { code: "08401", city: "Atlantic City", state: "New Jersey", stateCode: "NJ", country: "US", latitude: 39.3643, longitude: -74.4229 },
  
  // New Mexico
  { code: "87101", city: "Albuquerque", state: "New Mexico", stateCode: "NM", country: "US", latitude: 35.0844, longitude: -106.6504 },
  { code: "87501", city: "Santa Fe", state: "New Mexico", stateCode: "NM", country: "US", latitude: 35.6870, longitude: -105.9378 },
  { code: "88001", city: "Las Cruces", state: "New Mexico", stateCode: "NM", country: "US", latitude: 32.3199, longitude: -106.7637 },
  
  // New York
  { code: "10001", city: "New York (Manhattan)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7484, longitude: -73.9967 },
  { code: "10002", city: "New York (Lower East Side)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7157, longitude: -73.9863 },
  { code: "10003", city: "New York (Greenwich Village)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7317, longitude: -73.9892 },
  { code: "10004", city: "New York (Financial District)", state: "New York", stateCode: "NY", country: "US", latitude: 40.6986, longitude: -74.0411 },
  { code: "10005", city: "New York (Wall Street)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7069, longitude: -74.0089 },
  { code: "10006", city: "New York (World Trade Center)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7097, longitude: -74.0133 },
  { code: "10007", city: "New York (City Hall)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7135, longitude: -74.0079 },
  { code: "10016", city: "New York (Murray Hill)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7448, longitude: -73.9783 },
  { code: "10017", city: "New York (Grand Central)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7527, longitude: -73.9772 },
  { code: "10019", city: "New York (Midtown West)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7654, longitude: -73.9867 },
  { code: "10022", city: "New York (Midtown East)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7587, longitude: -73.9673 },
  { code: "10036", city: "New York (Times Square)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7590, longitude: -73.9845 },
  { code: "11201", city: "Brooklyn", state: "New York", stateCode: "NY", country: "US", latitude: 40.6945, longitude: -73.9906 },
  { code: "10451", city: "Bronx", state: "New York", stateCode: "NY", country: "US", latitude: 40.8176, longitude: -73.9212 },
  { code: "11101", city: "Queens (Long Island City)", state: "New York", stateCode: "NY", country: "US", latitude: 40.7470, longitude: -73.9454 },
  { code: "10301", city: "Staten Island", state: "New York", stateCode: "NY", country: "US", latitude: 40.6273, longitude: -74.0945 },
  { code: "12201", city: "Albany", state: "New York", stateCode: "NY", country: "US", latitude: 42.6526, longitude: -73.7562 },
  { code: "14201", city: "Buffalo", state: "New York", stateCode: "NY", country: "US", latitude: 42.8864, longitude: -78.8784 },
  { code: "14601", city: "Rochester", state: "New York", stateCode: "NY", country: "US", latitude: 43.1566, longitude: -77.6088 },
  { code: "13201", city: "Syracuse", state: "New York", stateCode: "NY", country: "US", latitude: 43.0481, longitude: -76.1474 },
  
  // North Carolina
  { code: "27601", city: "Raleigh", state: "North Carolina", stateCode: "NC", country: "US", latitude: 35.7796, longitude: -78.6382 },
  { code: "28201", city: "Charlotte", state: "North Carolina", stateCode: "NC", country: "US", latitude: 35.2271, longitude: -80.8431 },
  { code: "27101", city: "Winston-Salem", state: "North Carolina", stateCode: "NC", country: "US", latitude: 36.0999, longitude: -80.2442 },
  { code: "27401", city: "Greensboro", state: "North Carolina", stateCode: "NC", country: "US", latitude: 36.0726, longitude: -79.7920 },
  { code: "27701", city: "Durham", state: "North Carolina", stateCode: "NC", country: "US", latitude: 35.9940, longitude: -78.8986 },
  { code: "28401", city: "Wilmington", state: "North Carolina", stateCode: "NC", country: "US", latitude: 34.2257, longitude: -77.9447 },
  
  // North Dakota
  { code: "58501", city: "Bismarck", state: "North Dakota", stateCode: "ND", country: "US", latitude: 46.8083, longitude: -100.7837 },
  { code: "58102", city: "Fargo", state: "North Dakota", stateCode: "ND", country: "US", latitude: 46.8772, longitude: -96.7898 },
  { code: "58201", city: "Grand Forks", state: "North Dakota", stateCode: "ND", country: "US", latitude: 47.9253, longitude: -97.0329 },
  
  // Ohio
  { code: "43201", city: "Columbus", state: "Ohio", stateCode: "OH", country: "US", latitude: 39.9612, longitude: -82.9988 },
  { code: "44101", city: "Cleveland", state: "Ohio", stateCode: "OH", country: "US", latitude: 41.4993, longitude: -81.6944 },
  { code: "45201", city: "Cincinnati", state: "Ohio", stateCode: "OH", country: "US", latitude: 39.1031, longitude: -84.5120 },
  { code: "43601", city: "Toledo", state: "Ohio", stateCode: "OH", country: "US", latitude: 41.6528, longitude: -83.5379 },
  { code: "44301", city: "Akron", state: "Ohio", stateCode: "OH", country: "US", latitude: 41.0814, longitude: -81.5190 },
  { code: "45401", city: "Dayton", state: "Ohio", stateCode: "OH", country: "US", latitude: 39.7589, longitude: -84.1916 },
  
  // Oklahoma
  { code: "73101", city: "Oklahoma City", state: "Oklahoma", stateCode: "OK", country: "US", latitude: 35.4676, longitude: -97.5164 },
  { code: "74101", city: "Tulsa", state: "Oklahoma", stateCode: "OK", country: "US", latitude: 36.1540, longitude: -95.9928 },
  { code: "73401", city: "Ardmore", state: "Oklahoma", stateCode: "OK", country: "US", latitude: 34.1743, longitude: -97.1436 },
  
  // Oregon
  { code: "97201", city: "Portland", state: "Oregon", stateCode: "OR", country: "US", latitude: 45.5051, longitude: -122.6750 },
  { code: "97301", city: "Salem", state: "Oregon", stateCode: "OR", country: "US", latitude: 44.9429, longitude: -123.0351 },
  { code: "97401", city: "Eugene", state: "Oregon", stateCode: "OR", country: "US", latitude: 44.0521, longitude: -123.0868 },
  
  // Pennsylvania
  { code: "19101", city: "Philadelphia", state: "Pennsylvania", stateCode: "PA", country: "US", latitude: 39.9526, longitude: -75.1652 },
  { code: "15201", city: "Pittsburgh", state: "Pennsylvania", stateCode: "PA", country: "US", latitude: 40.4406, longitude: -79.9959 },
  { code: "17101", city: "Harrisburg", state: "Pennsylvania", stateCode: "PA", country: "US", latitude: 40.2732, longitude: -76.8867 },
  { code: "18501", city: "Scranton", state: "Pennsylvania", stateCode: "PA", country: "US", latitude: 41.4090, longitude: -75.6624 },
  { code: "16501", city: "Erie", state: "Pennsylvania", stateCode: "PA", country: "US", latitude: 42.1292, longitude: -80.0851 },
  
  // Rhode Island
  { code: "02901", city: "Providence", state: "Rhode Island", stateCode: "RI", country: "US", latitude: 41.8240, longitude: -71.4128 },
  { code: "02840", city: "Newport", state: "Rhode Island", stateCode: "RI", country: "US", latitude: 41.4901, longitude: -71.3128 },
  
  // South Carolina
  { code: "29201", city: "Columbia", state: "South Carolina", stateCode: "SC", country: "US", latitude: 34.0007, longitude: -81.0348 },
  { code: "29401", city: "Charleston", state: "South Carolina", stateCode: "SC", country: "US", latitude: 32.7765, longitude: -79.9311 },
  { code: "29601", city: "Greenville", state: "South Carolina", stateCode: "SC", country: "US", latitude: 34.8526, longitude: -82.3940 },
  { code: "29577", city: "Myrtle Beach", state: "South Carolina", stateCode: "SC", country: "US", latitude: 33.6891, longitude: -78.8867 },
  
  // South Dakota
  { code: "57501", city: "Pierre", state: "South Dakota", stateCode: "SD", country: "US", latitude: 44.3683, longitude: -100.3510 },
  { code: "57101", city: "Sioux Falls", state: "South Dakota", stateCode: "SD", country: "US", latitude: 43.5446, longitude: -96.7311 },
  { code: "57701", city: "Rapid City", state: "South Dakota", stateCode: "SD", country: "US", latitude: 44.0805, longitude: -103.2310 },
  
  // Tennessee
  { code: "37201", city: "Nashville", state: "Tennessee", stateCode: "TN", country: "US", latitude: 36.1627, longitude: -86.7816 },
  { code: "38101", city: "Memphis", state: "Tennessee", stateCode: "TN", country: "US", latitude: 35.1495, longitude: -90.0490 },
  { code: "37401", city: "Chattanooga", state: "Tennessee", stateCode: "TN", country: "US", latitude: 35.0456, longitude: -85.3097 },
  { code: "37901", city: "Knoxville", state: "Tennessee", stateCode: "TN", country: "US", latitude: 35.9606, longitude: -83.9207 },
  
  // Texas
  { code: "75201", city: "Dallas", state: "Texas", stateCode: "TX", country: "US", latitude: 32.7767, longitude: -96.7970 },
  { code: "77001", city: "Houston", state: "Texas", stateCode: "TX", country: "US", latitude: 29.7604, longitude: -95.3698 },
  { code: "78201", city: "San Antonio", state: "Texas", stateCode: "TX", country: "US", latitude: 29.4241, longitude: -98.4936 },
  { code: "73301", city: "Austin", state: "Texas", stateCode: "TX", country: "US", latitude: 30.2672, longitude: -97.7431 },
  { code: "76101", city: "Fort Worth", state: "Texas", stateCode: "TX", country: "US", latitude: 32.7555, longitude: -97.3308 },
  { code: "79901", city: "El Paso", state: "Texas", stateCode: "TX", country: "US", latitude: 31.7619, longitude: -106.4850 },
  { code: "78401", city: "Corpus Christi", state: "Texas", stateCode: "TX", country: "US", latitude: 27.8006, longitude: -97.3964 },
  { code: "79601", city: "Abilene", state: "Texas", stateCode: "TX", country: "US", latitude: 32.4487, longitude: -99.7331 },
  
  // Utah
  { code: "84101", city: "Salt Lake City", state: "Utah", stateCode: "UT", country: "US", latitude: 40.7608, longitude: -111.8910 },
  { code: "84601", city: "Provo", state: "Utah", stateCode: "UT", country: "US", latitude: 40.2338, longitude: -111.6585 },
  { code: "84401", city: "Ogden", state: "Utah", stateCode: "UT", country: "US", latitude: 41.2230, longitude: -111.9738 },
  { code: "84770", city: "St. George", state: "Utah", stateCode: "UT", country: "US", latitude: 37.0965, longitude: -113.5684 },
  
  // Vermont
  { code: "05401", city: "Burlington", state: "Vermont", stateCode: "VT", country: "US", latitude: 44.4759, longitude: -73.2121 },
  { code: "05601", city: "Montpelier", state: "Vermont", stateCode: "VT", country: "US", latitude: 44.2601, longitude: -72.5754 },
  
  // Virginia
  { code: "23219", city: "Richmond", state: "Virginia", stateCode: "VA", country: "US", latitude: 37.5407, longitude: -77.4360 },
  { code: "23501", city: "Norfolk", state: "Virginia", stateCode: "VA", country: "US", latitude: 36.8508, longitude: -76.2859 },
  { code: "22301", city: "Alexandria", state: "Virginia", stateCode: "VA", country: "US", latitude: 38.8048, longitude: -77.0469 },
  { code: "23601", city: "Newport News", state: "Virginia", stateCode: "VA", country: "US", latitude: 37.0871, longitude: -76.4730 },
  { code: "24011", city: "Roanoke", state: "Virginia", stateCode: "VA", country: "US", latitude: 37.2710, longitude: -79.9414 },
  { code: "23451", city: "Virginia Beach", state: "Virginia", stateCode: "VA", country: "US", latitude: 36.8529, longitude: -75.9780 },
  
  // Washington
  { code: "98101", city: "Seattle", state: "Washington", stateCode: "WA", country: "US", latitude: 47.6062, longitude: -122.3321 },
  { code: "99201", city: "Spokane", state: "Washington", stateCode: "WA", country: "US", latitude: 47.6588, longitude: -117.4260 },
  { code: "98401", city: "Tacoma", state: "Washington", stateCode: "WA", country: "US", latitude: 47.2529, longitude: -122.4443 },
  { code: "98501", city: "Olympia", state: "Washington", stateCode: "WA", country: "US", latitude: 47.0379, longitude: -122.9007 },
  { code: "98801", city: "Wenatchee", state: "Washington", stateCode: "WA", country: "US", latitude: 47.4235, longitude: -120.3103 },
  
  // West Virginia
  { code: "25301", city: "Charleston", state: "West Virginia", stateCode: "WV", country: "US", latitude: 38.3498, longitude: -81.6326 },
  { code: "26501", city: "Morgantown", state: "West Virginia", stateCode: "WV", country: "US", latitude: 39.6295, longitude: -79.9559 },
  { code: "25701", city: "Huntington", state: "West Virginia", stateCode: "WV", country: "US", latitude: 38.4192, longitude: -82.4452 },
  
  // Wisconsin
  { code: "53201", city: "Milwaukee", state: "Wisconsin", stateCode: "WI", country: "US", latitude: 43.0389, longitude: -87.9065 },
  { code: "53701", city: "Madison", state: "Wisconsin", stateCode: "WI", country: "US", latitude: 43.0731, longitude: -89.4012 },
  { code: "54301", city: "Green Bay", state: "Wisconsin", stateCode: "WI", country: "US", latitude: 44.5133, longitude: -88.0133 },
  { code: "54601", city: "La Crosse", state: "Wisconsin", stateCode: "WI", country: "US", latitude: 43.8014, longitude: -91.2396 },
  
  // Wyoming
  { code: "82001", city: "Cheyenne", state: "Wyoming", stateCode: "WY", country: "US", latitude: 41.1400, longitude: -104.8202 },
  { code: "82601", city: "Casper", state: "Wyoming", stateCode: "WY", country: "US", latitude: 42.8666, longitude: -106.3131 },
  { code: "82190", city: "Yellowstone National Park", state: "Wyoming", stateCode: "WY", country: "US", latitude: 44.4280, longitude: -110.5885 },
]

// Canadian Postal Code Prefixes (FSA - Forward Sortation Area)
export const CA_POSTAL_PREFIXES: Record<string, { province: string; provinceCode: string; region: string }> = {
  // Alberta
  "T0": { province: "Alberta", provinceCode: "AB", region: "Rural Alberta" },
  "T1": { province: "Alberta", provinceCode: "AB", region: "Southern Alberta" },
  "T2": { province: "Alberta", provinceCode: "AB", region: "Calgary" },
  "T3": { province: "Alberta", provinceCode: "AB", region: "Calgary" },
  "T4": { province: "Alberta", provinceCode: "AB", region: "Central Alberta" },
  "T5": { province: "Alberta", provinceCode: "AB", region: "Edmonton" },
  "T6": { province: "Alberta", provinceCode: "AB", region: "Edmonton" },
  "T7": { province: "Alberta", provinceCode: "AB", region: "Central Alberta" },
  "T8": { province: "Alberta", provinceCode: "AB", region: "Northern Alberta" },
  "T9": { province: "Alberta", provinceCode: "AB", region: "Northern Alberta" },
  
  // British Columbia
  "V0": { province: "British Columbia", provinceCode: "BC", region: "Rural BC" },
  "V1": { province: "British Columbia", provinceCode: "BC", region: "Interior BC" },
  "V2": { province: "British Columbia", provinceCode: "BC", region: "Fraser Valley" },
  "V3": { province: "British Columbia", provinceCode: "BC", region: "Greater Vancouver" },
  "V4": { province: "British Columbia", provinceCode: "BC", region: "Greater Vancouver" },
  "V5": { province: "British Columbia", provinceCode: "BC", region: "Vancouver" },
  "V6": { province: "British Columbia", provinceCode: "BC", region: "Vancouver" },
  "V7": { province: "British Columbia", provinceCode: "BC", region: "North Vancouver" },
  "V8": { province: "British Columbia", provinceCode: "BC", region: "Vancouver Island" },
  "V9": { province: "British Columbia", provinceCode: "BC", region: "Vancouver Island" },
  
  // Manitoba
  "R0": { province: "Manitoba", provinceCode: "MB", region: "Rural Manitoba" },
  "R1": { province: "Manitoba", provinceCode: "MB", region: "Southern Manitoba" },
  "R2": { province: "Manitoba", provinceCode: "MB", region: "Winnipeg" },
  "R3": { province: "Manitoba", provinceCode: "MB", region: "Winnipeg" },
  "R4": { province: "Manitoba", provinceCode: "MB", region: "Western Manitoba" },
  "R5": { province: "Manitoba", provinceCode: "MB", region: "Northern Manitoba" },
  "R6": { province: "Manitoba", provinceCode: "MB", region: "Northern Manitoba" },
  "R7": { province: "Manitoba", provinceCode: "MB", region: "Brandon Area" },
  "R8": { province: "Manitoba", provinceCode: "MB", region: "Northern Manitoba" },
  "R9": { province: "Manitoba", provinceCode: "MB", region: "Northern Manitoba" },
  
  // New Brunswick
  "E1": { province: "New Brunswick", provinceCode: "NB", region: "Moncton Area" },
  "E2": { province: "New Brunswick", provinceCode: "NB", region: "Saint John Area" },
  "E3": { province: "New Brunswick", provinceCode: "NB", region: "Fredericton Area" },
  "E4": { province: "New Brunswick", provinceCode: "NB", region: "Northern NB" },
  "E5": { province: "New Brunswick", provinceCode: "NB", region: "Northern NB" },
  "E6": { province: "New Brunswick", provinceCode: "NB", region: "Southern NB" },
  "E7": { province: "New Brunswick", provinceCode: "NB", region: "Western NB" },
  "E8": { province: "New Brunswick", provinceCode: "NB", region: "Northern NB" },
  "E9": { province: "New Brunswick", provinceCode: "NB", region: "Northern NB" },
  
  // Newfoundland and Labrador
  "A0": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Rural NL" },
  "A1": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "St. John's" },
  "A2": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Eastern NL" },
  "A3": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Avalon Peninsula" },
  "A4": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Central NL" },
  "A5": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Western NL" },
  "A6": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Western NL" },
  "A7": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Western NL" },
  "A8": { province: "Newfoundland and Labrador", provinceCode: "NL", region: "Labrador" },
  
  // Nova Scotia
  "B0": { province: "Nova Scotia", provinceCode: "NS", region: "Rural Nova Scotia" },
  "B1": { province: "Nova Scotia", provinceCode: "NS", region: "Cape Breton" },
  "B2": { province: "Nova Scotia", provinceCode: "NS", region: "Northern NS" },
  "B3": { province: "Nova Scotia", provinceCode: "NS", region: "Halifax" },
  "B4": { province: "Nova Scotia", provinceCode: "NS", region: "Halifax Area" },
  "B5": { province: "Nova Scotia", provinceCode: "NS", region: "Central NS" },
  "B6": { province: "Nova Scotia", provinceCode: "NS", region: "South Shore" },
  "B9": { province: "Nova Scotia", provinceCode: "NS", region: "Cape Breton" },
  
  // Ontario
  "K0": { province: "Ontario", provinceCode: "ON", region: "Eastern Ontario Rural" },
  "K1": { province: "Ontario", provinceCode: "ON", region: "Ottawa" },
  "K2": { province: "Ontario", provinceCode: "ON", region: "Ottawa" },
  "K4": { province: "Ontario", provinceCode: "ON", region: "Eastern Ontario" },
  "K6": { province: "Ontario", provinceCode: "ON", region: "Cornwall Area" },
  "K7": { province: "Ontario", provinceCode: "ON", region: "Kingston Area" },
  "K8": { province: "Ontario", provinceCode: "ON", region: "Belleville Area" },
  "K9": { province: "Ontario", provinceCode: "ON", region: "Peterborough Area" },
  "L0": { province: "Ontario", provinceCode: "ON", region: "Central Ontario Rural" },
  "L1": { province: "Ontario", provinceCode: "ON", region: "Oshawa Area" },
  "L2": { province: "Ontario", provinceCode: "ON", region: "St. Catharines/Niagara" },
  "L3": { province: "Ontario", provinceCode: "ON", region: "Oakville/Burlington" },
  "L4": { province: "Ontario", provinceCode: "ON", region: "Mississauga" },
  "L5": { province: "Ontario", provinceCode: "ON", region: "Mississauga" },
  "L6": { province: "Ontario", provinceCode: "ON", region: "Brampton" },
  "L7": { province: "Ontario", provinceCode: "ON", region: "Vaughan Area" },
  "L8": { province: "Ontario", provinceCode: "ON", region: "Hamilton" },
  "L9": { province: "Ontario", provinceCode: "ON", region: "Hamilton Area" },
  "M1": { province: "Ontario", provinceCode: "ON", region: "Toronto (Scarborough)" },
  "M2": { province: "Ontario", provinceCode: "ON", region: "Toronto (North York)" },
  "M3": { province: "Ontario", provinceCode: "ON", region: "Toronto (North York)" },
  "M4": { province: "Ontario", provinceCode: "ON", region: "Toronto (Central)" },
  "M5": { province: "Ontario", provinceCode: "ON", region: "Toronto (Downtown)" },
  "M6": { province: "Ontario", provinceCode: "ON", region: "Toronto (West)" },
  "M7": { province: "Ontario", provinceCode: "ON", region: "Toronto (York)" },
  "M8": { province: "Ontario", provinceCode: "ON", region: "Toronto (Etobicoke)" },
  "M9": { province: "Ontario", provinceCode: "ON", region: "Toronto (Etobicoke)" },
  "N0": { province: "Ontario", provinceCode: "ON", region: "Southwestern Ontario Rural" },
  "N1": { province: "Ontario", provinceCode: "ON", region: "Cambridge/Guelph" },
  "N2": { province: "Ontario", provinceCode: "ON", region: "Kitchener/Waterloo" },
  "N3": { province: "Ontario", provinceCode: "ON", region: "Brantford Area" },
  "N4": { province: "Ontario", provinceCode: "ON", region: "Woodstock Area" },
  "N5": { province: "Ontario", provinceCode: "ON", region: "London" },
  "N6": { province: "Ontario", provinceCode: "ON", region: "London" },
  "N7": { province: "Ontario", provinceCode: "ON", region: "Chatham-Kent" },
  "N8": { province: "Ontario", provinceCode: "ON", region: "Windsor" },
  "N9": { province: "Ontario", provinceCode: "ON", region: "Windsor Area" },
  "P0": { province: "Ontario", provinceCode: "ON", region: "Northern Ontario Rural" },
  "P1": { province: "Ontario", provinceCode: "ON", region: "North Bay" },
  "P2": { province: "Ontario", provinceCode: "ON", region: "Sudbury" },
  "P3": { province: "Ontario", provinceCode: "ON", region: "Sudbury" },
  "P4": { province: "Ontario", provinceCode: "ON", region: "Sault Ste. Marie" },
  "P5": { province: "Ontario", provinceCode: "ON", region: "Sault Ste. Marie Area" },
  "P6": { province: "Ontario", provinceCode: "ON", region: "Elliot Lake Area" },
  "P7": { province: "Ontario", provinceCode: "ON", region: "Thunder Bay" },
  "P8": { province: "Ontario", provinceCode: "ON", region: "Thunder Bay Area" },
  "P9": { province: "Ontario", provinceCode: "ON", region: "Kenora Area" },
  
  // Prince Edward Island
  "C0": { province: "Prince Edward Island", provinceCode: "PE", region: "Rural PEI" },
  "C1": { province: "Prince Edward Island", provinceCode: "PE", region: "Charlottetown" },
  
  // Quebec
  "G0": { province: "Quebec", provinceCode: "QC", region: "Eastern Quebec Rural" },
  "G1": { province: "Quebec", provinceCode: "QC", region: "Quebec City" },
  "G2": { province: "Quebec", provinceCode: "QC", region: "Quebec City" },
  "G3": { province: "Quebec", provinceCode: "QC", region: "Quebec City Area" },
  "G4": { province: "Quebec", provinceCode: "QC", region: "Bas-Saint-Laurent" },
  "G5": { province: "Quebec", provinceCode: "QC", region: "Gaspésie" },
  "G6": { province: "Quebec", provinceCode: "QC", region: "Beauce" },
  "G7": { province: "Quebec", provinceCode: "QC", region: "Saguenay" },
  "G8": { province: "Quebec", provinceCode: "QC", region: "Lac-Saint-Jean" },
  "G9": { province: "Quebec", provinceCode: "QC", region: "Trois-Rivières" },
  "H0": { province: "Quebec", provinceCode: "QC", region: "Montérégie Rural" },
  "H1": { province: "Quebec", provinceCode: "QC", region: "Montreal (East)" },
  "H2": { province: "Quebec", provinceCode: "QC", region: "Montreal (Central)" },
  "H3": { province: "Quebec", provinceCode: "QC", region: "Montreal (West)" },
  "H4": { province: "Quebec", provinceCode: "QC", region: "Montreal (Southwest)" },
  "H5": { province: "Quebec", provinceCode: "QC", region: "Montreal" },
  "H7": { province: "Quebec", provinceCode: "QC", region: "Laval" },
  "H8": { province: "Quebec", provinceCode: "QC", region: "Lachine Area" },
  "H9": { province: "Quebec", provinceCode: "QC", region: "West Island" },
  "J0": { province: "Quebec", provinceCode: "QC", region: "Laurentides Rural" },
  "J1": { province: "Quebec", provinceCode: "QC", region: "Estrie" },
  "J2": { province: "Quebec", provinceCode: "QC", region: "Sherbrooke" },
  "J3": { province: "Quebec", provinceCode: "QC", region: "Montérégie" },
  "J4": { province: "Quebec", provinceCode: "QC", region: "Longueuil" },
  "J5": { province: "Quebec", provinceCode: "QC", region: "Saint-Hyacinthe Area" },
  "J6": { province: "Quebec", provinceCode: "QC", region: "Saint-Jean-sur-Richelieu" },
  "J7": { province: "Quebec", provinceCode: "QC", region: "Laurentides" },
  "J8": { province: "Quebec", provinceCode: "QC", region: "Outaouais" },
  "J9": { province: "Quebec", provinceCode: "QC", region: "Abitibi-Témiscamingue" },
  
  // Saskatchewan
  "S0": { province: "Saskatchewan", provinceCode: "SK", region: "Rural Saskatchewan" },
  "S2": { province: "Saskatchewan", provinceCode: "SK", region: "Saskatoon Area" },
  "S3": { province: "Saskatchewan", provinceCode: "SK", region: "Central Saskatchewan" },
  "S4": { province: "Saskatchewan", provinceCode: "SK", region: "Regina" },
  "S6": { province: "Saskatchewan", provinceCode: "SK", region: "Northern Saskatchewan" },
  "S7": { province: "Saskatchewan", provinceCode: "SK", region: "Saskatoon" },
  "S9": { province: "Saskatchewan", provinceCode: "SK", region: "Prince Albert" },
  
  // Territories
  "X0": { province: "Northwest Territories", provinceCode: "NT", region: "NWT" },
  "X1": { province: "Northwest Territories", provinceCode: "NT", region: "Yellowknife" },
  "Y0": { province: "Yukon", provinceCode: "YT", region: "Rural Yukon" },
  "Y1": { province: "Yukon", provinceCode: "YT", region: "Whitehorse" },
  "X0A": { province: "Nunavut", provinceCode: "NU", region: "Nunavut" },
  "X0B": { province: "Nunavut", provinceCode: "NU", region: "Nunavut" },
  "X0C": { province: "Nunavut", provinceCode: "NU", region: "Nunavut" },
}

// Major Canadian Cities with Postal Codes
export const CA_MAJOR_CITIES: ZipCodeEntry[] = [
  // Alberta
  { code: "T2P", city: "Calgary (Downtown)", state: "Alberta", stateCode: "AB", country: "CA", latitude: 51.0447, longitude: -114.0719 },
  { code: "T2G", city: "Calgary (Southeast)", state: "Alberta", stateCode: "AB", country: "CA", latitude: 51.0276, longitude: -113.9928 },
  { code: "T3A", city: "Calgary (Northwest)", state: "Alberta", stateCode: "AB", country: "CA", latitude: 51.1014, longitude: -114.1609 },
  { code: "T5J", city: "Edmonton (Downtown)", state: "Alberta", stateCode: "AB", country: "CA", latitude: 53.5461, longitude: -113.4938 },
  { code: "T5K", city: "Edmonton (Central)", state: "Alberta", stateCode: "AB", country: "CA", latitude: 53.5558, longitude: -113.4924 },
  { code: "T6G", city: "Edmonton (University)", state: "Alberta", stateCode: "AB", country: "CA", latitude: 53.5232, longitude: -113.5263 },
  { code: "T4N", city: "Red Deer", state: "Alberta", stateCode: "AB", country: "CA", latitude: 52.2681, longitude: -113.8112 },
  { code: "T1J", city: "Lethbridge", state: "Alberta", stateCode: "AB", country: "CA", latitude: 49.6956, longitude: -112.8451 },
  
  // British Columbia
  { code: "V6B", city: "Vancouver (Downtown)", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.2827, longitude: -123.1207 },
  { code: "V6C", city: "Vancouver (Waterfront)", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.2867, longitude: -123.1110 },
  { code: "V6E", city: "Vancouver (West End)", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.2847, longitude: -123.1344 },
  { code: "V6Z", city: "Vancouver (Yaletown)", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.2760, longitude: -123.1198 },
  { code: "V5K", city: "Vancouver (Hastings)", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.2857, longitude: -123.0423 },
  { code: "V3L", city: "New Westminster", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.2068, longitude: -122.9110 },
  { code: "V3R", city: "Surrey", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.1044, longitude: -122.8012 },
  { code: "V5A", city: "Burnaby", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.2488, longitude: -122.9805 },
  { code: "V8W", city: "Victoria (Downtown)", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 48.4284, longitude: -123.3656 },
  { code: "V8T", city: "Victoria", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 48.4388, longitude: -123.3442 },
  { code: "V1Y", city: "Kelowna", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 49.8880, longitude: -119.4960 },
  { code: "V2C", city: "Kamloops", state: "British Columbia", stateCode: "BC", country: "CA", latitude: 50.6745, longitude: -120.3273 },
  
  // Manitoba
  { code: "R3C", city: "Winnipeg (Downtown)", state: "Manitoba", stateCode: "MB", country: "CA", latitude: 49.8951, longitude: -97.1384 },
  { code: "R3B", city: "Winnipeg (Exchange District)", state: "Manitoba", stateCode: "MB", country: "CA", latitude: 49.9000, longitude: -97.1374 },
  { code: "R2M", city: "Winnipeg (St. Vital)", state: "Manitoba", stateCode: "MB", country: "CA", latitude: 49.8473, longitude: -97.0984 },
  { code: "R7A", city: "Brandon", state: "Manitoba", stateCode: "MB", country: "CA", latitude: 49.8485, longitude: -99.9500 },
  
  // New Brunswick
  { code: "E1C", city: "Moncton", state: "New Brunswick", stateCode: "NB", country: "CA", latitude: 46.0878, longitude: -64.7782 },
  { code: "E2L", city: "Saint John", state: "New Brunswick", stateCode: "NB", country: "CA", latitude: 45.2733, longitude: -66.0633 },
  { code: "E3B", city: "Fredericton", state: "New Brunswick", stateCode: "NB", country: "CA", latitude: 45.9636, longitude: -66.6431 },
  
  // Newfoundland and Labrador
  { code: "A1C", city: "St. John's (Downtown)", state: "Newfoundland and Labrador", stateCode: "NL", country: "CA", latitude: 47.5615, longitude: -52.7126 },
  { code: "A1A", city: "St. John's", state: "Newfoundland and Labrador", stateCode: "NL", country: "CA", latitude: 47.5714, longitude: -52.6840 },
  { code: "A2H", city: "Corner Brook", state: "Newfoundland and Labrador", stateCode: "NL", country: "CA", latitude: 48.9500, longitude: -57.9500 },
  
  // Nova Scotia
  { code: "B3H", city: "Halifax (Downtown)", state: "Nova Scotia", stateCode: "NS", country: "CA", latitude: 44.6488, longitude: -63.5752 },
  { code: "B3K", city: "Halifax (North End)", state: "Nova Scotia", stateCode: "NS", country: "CA", latitude: 44.6604, longitude: -63.5963 },
  { code: "B3L", city: "Halifax (West End)", state: "Nova Scotia", stateCode: "NS", country: "CA", latitude: 44.6453, longitude: -63.5994 },
  { code: "B1P", city: "Sydney", state: "Nova Scotia", stateCode: "NS", country: "CA", latitude: 46.1368, longitude: -60.1942 },
  
  // Ontario
  { code: "M5H", city: "Toronto (Financial District)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.6510, longitude: -79.3824 },
  { code: "M5V", city: "Toronto (Entertainment District)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.6426, longitude: -79.3871 },
  { code: "M5G", city: "Toronto (Dundas/Yonge)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.6565, longitude: -79.3835 },
  { code: "M5J", city: "Toronto (Harbourfront)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.6400, longitude: -79.3791 },
  { code: "M4W", city: "Toronto (Rosedale)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.6780, longitude: -79.3752 },
  { code: "M6G", city: "Toronto (Little Italy)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.6692, longitude: -79.4241 },
  { code: "K1P", city: "Ottawa (Downtown)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 45.4215, longitude: -75.6972 },
  { code: "K1N", city: "Ottawa (Byward Market)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 45.4291, longitude: -75.6892 },
  { code: "K2P", city: "Ottawa (Centretown)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 45.4142, longitude: -75.6950 },
  { code: "L5B", city: "Mississauga (City Centre)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.5890, longitude: -79.6441 },
  { code: "L6Y", city: "Brampton", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.7315, longitude: -79.7624 },
  { code: "L8P", city: "Hamilton (Downtown)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.2557, longitude: -79.8711 },
  { code: "N6A", city: "London (Downtown)", state: "Ontario", stateCode: "ON", country: "CA", latitude: 42.9836, longitude: -81.2497 },
  { code: "N2L", city: "Waterloo", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.4643, longitude: -80.5204 },
  { code: "N2G", city: "Kitchener", state: "Ontario", stateCode: "ON", country: "CA", latitude: 43.4516, longitude: -80.4925 },
  { code: "N8W", city: "Windsor", state: "Ontario", stateCode: "ON", country: "CA", latitude: 42.3149, longitude: -83.0364 },
  { code: "K7L", city: "Kingston", state: "Ontario", stateCode: "ON", country: "CA", latitude: 44.2312, longitude: -76.4860 },
  
  // Prince Edward Island
  { code: "C1A", city: "Charlottetown", state: "Prince Edward Island", stateCode: "PE", country: "CA", latitude: 46.2382, longitude: -63.1311 },
  
  // Quebec
  { code: "H2X", city: "Montreal (Plateau)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.5169, longitude: -73.5693 },
  { code: "H2Y", city: "Montreal (Old Montreal)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.5048, longitude: -73.5538 },
  { code: "H2Z", city: "Montreal (Chinatown)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.5080, longitude: -73.5600 },
  { code: "H3A", city: "Montreal (McGill)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.5048, longitude: -73.5772 },
  { code: "H3B", city: "Montreal (Downtown)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.5017, longitude: -73.5673 },
  { code: "H3G", city: "Montreal (Golden Square Mile)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.4997, longitude: -73.5818 },
  { code: "H4A", city: "Montreal (NDG)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.4731, longitude: -73.6225 },
  { code: "G1R", city: "Quebec City (Old Quebec)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 46.8139, longitude: -71.2080 },
  { code: "G1K", city: "Quebec City (Saint-Roch)", state: "Quebec", stateCode: "QC", country: "CA", latitude: 46.8167, longitude: -71.2264 },
  { code: "J4H", city: "Longueuil", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.5312, longitude: -73.5185 },
  { code: "H7T", city: "Laval", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.5685, longitude: -73.7493 },
  { code: "J8X", city: "Gatineau", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.4765, longitude: -75.7013 },
  { code: "J1H", city: "Sherbrooke", state: "Quebec", stateCode: "QC", country: "CA", latitude: 45.4042, longitude: -71.8929 },
  
  // Saskatchewan
  { code: "S7K", city: "Saskatoon (Downtown)", state: "Saskatchewan", stateCode: "SK", country: "CA", latitude: 52.1332, longitude: -106.6700 },
  { code: "S7N", city: "Saskatoon (University)", state: "Saskatchewan", stateCode: "SK", country: "CA", latitude: 52.1317, longitude: -106.6335 },
  { code: "S4P", city: "Regina (Downtown)", state: "Saskatchewan", stateCode: "SK", country: "CA", latitude: 50.4452, longitude: -104.6189 },
  { code: "S4S", city: "Regina (South)", state: "Saskatchewan", stateCode: "SK", country: "CA", latitude: 50.4237, longitude: -104.5991 },
  { code: "S6V", city: "Prince Albert", state: "Saskatchewan", stateCode: "SK", country: "CA", latitude: 53.2033, longitude: -105.7531 },
  
  // Territories
  { code: "X1A", city: "Yellowknife", state: "Northwest Territories", stateCode: "NT", country: "CA", latitude: 62.4540, longitude: -114.3718 },
  { code: "Y1A", city: "Whitehorse", state: "Yukon", stateCode: "YT", country: "CA", latitude: 60.7212, longitude: -135.0568 },
  { code: "X0A", city: "Iqaluit", state: "Nunavut", stateCode: "NU", country: "CA", latitude: 63.7467, longitude: -68.5170 },
]

// Helper Functions

/**
 * Validate a US ZIP code format (5 digits or 5+4)
 */
export function isValidUSZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip)
}

/**
 * Validate a Canadian postal code format (A1A 1A1 or A1A1A1)
 */
export function isValidCAPostal(postal: string): boolean {
  return /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(postal)
}

/**
 * Determine if a code is US or Canadian
 */
export function getCountryFromCode(code: string): "US" | "CA" | null {
  if (isValidUSZip(code)) return "US"
  if (isValidCAPostal(code)) return "CA"
  return null
}

/**
 * Get state/province from US ZIP code
 */
export function getStateFromUSZip(zip: string): { state: string; stateCode: string } | null {
  const zipNum = zip.substring(0, 5)
  
  for (const [stateCode, ranges] of Object.entries(US_ZIP_RANGES)) {
    for (const range of ranges) {
      if (zipNum >= range.min && zipNum <= range.max) {
        return { state: range.state, stateCode }
      }
    }
  }
  return null
}

/**
 * Get province from Canadian postal code
 */
export function getProvinceFromCAPostal(postal: string): { province: string; provinceCode: string; region: string } | null {
  const clean = postal.toUpperCase().replace(/\s/g, "")
  const prefix2 = clean.substring(0, 2)
  const prefix3 = clean.substring(0, 3)
  
  // Check 3-char prefix first (for Nunavut)
  if (CA_POSTAL_PREFIXES[prefix3]) {
    return CA_POSTAL_PREFIXES[prefix3]
  }
  
  // Then check 2-char prefix
  if (CA_POSTAL_PREFIXES[prefix2]) {
    return CA_POSTAL_PREFIXES[prefix2]
  }
  
  return null
}

/**
 * Format Canadian postal code (A1A 1A1)
 */
export function formatCAPostal(postal: string): string {
  const clean = postal.toUpperCase().replace(/[^A-Z0-9]/g, "")
  if (clean.length === 6) {
    return `${clean.substring(0, 3)} ${clean.substring(3)}`
  }
  return postal
}

/**
 * Format US ZIP code
 */
export function formatUSZip(zip: string): string {
  const clean = zip.replace(/[^\d]/g, "")
  if (clean.length === 9) {
    return `${clean.substring(0, 5)}-${clean.substring(5)}`
  }
  return clean.substring(0, 5)
}

/**
 * Lookup a ZIP/postal code and return location info
 */
export function lookupCode(code: string): ZipCodeEntry | { code: string; state: string; stateCode: string; country: "US" | "CA"; region?: string } | null {
  const country = getCountryFromCode(code)
  
  if (country === "US") {
    // First check major cities
    const city = US_MAJOR_CITIES.find(c => c.code === code.substring(0, 5))
    if (city) return city
    
    // Fall back to state lookup
    const stateInfo = getStateFromUSZip(code)
    if (stateInfo) {
      return {
        code: formatUSZip(code),
        state: stateInfo.state,
        stateCode: stateInfo.stateCode,
        country: "US"
      }
    }
  }
  
  if (country === "CA") {
    const cleanPostal = code.toUpperCase().replace(/\s/g, "")
    
    // First check major cities
    const city = CA_MAJOR_CITIES.find(c => cleanPostal.startsWith(c.code))
    if (city) return city
    
    // Fall back to province lookup
    const provinceInfo = getProvinceFromCAPostal(code)
    if (provinceInfo) {
      return {
        code: formatCAPostal(code),
        state: provinceInfo.province,
        stateCode: provinceInfo.provinceCode,
        country: "CA",
        region: provinceInfo.region
      }
    }
  }
  
  return null
}

/**
 * Search for cities by name
 */
export function searchCities(query: string, country?: "US" | "CA"): ZipCodeEntry[] {
  const normalizedQuery = query.toLowerCase()
  const results: ZipCodeEntry[] = []
  
  if (!country || country === "US") {
    results.push(...US_MAJOR_CITIES.filter(c => 
      c.city.toLowerCase().includes(normalizedQuery) ||
      c.state.toLowerCase().includes(normalizedQuery)
    ))
  }
  
  if (!country || country === "CA") {
    results.push(...CA_MAJOR_CITIES.filter(c => 
      c.city.toLowerCase().includes(normalizedQuery) ||
      c.state.toLowerCase().includes(normalizedQuery)
    ))
  }
  
  return results.slice(0, 20)
}

/**
 * Get all cities in a state/province
 */
export function getCitiesByState(stateCode: string): ZipCodeEntry[] {
  const upper = stateCode.toUpperCase()
  return [
    ...US_MAJOR_CITIES.filter(c => c.stateCode === upper),
    ...CA_MAJOR_CITIES.filter(c => c.stateCode === upper)
  ]
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959 // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

/**
 * Find nearby cities within a radius
 */
export function findNearbyCities(lat: number, lon: number, radiusMiles: number, country?: "US" | "CA"): (ZipCodeEntry & { distance: number })[] {
  const allCities = [
    ...(!country || country === "US" ? US_MAJOR_CITIES : []),
    ...(!country || country === "CA" ? CA_MAJOR_CITIES : [])
  ]
  
  return allCities
    .filter(city => city.latitude && city.longitude)
    .map(city => ({
      ...city,
      distance: calculateDistance(lat, lon, city.latitude!, city.longitude!)
    }))
    .filter(city => city.distance <= radiusMiles)
    .sort((a, b) => a.distance - b.distance)
}

// Export all states and provinces for dropdowns
export const US_STATES = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "DC", name: "District of Columbia" },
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
  { code: "PR", name: "Puerto Rico" },
  { code: "VI", name: "Virgin Islands" },
  { code: "GU", name: "Guam" },
  { code: "AS", name: "American Samoa" },
  { code: "MP", name: "Northern Mariana Islands" },
]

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
