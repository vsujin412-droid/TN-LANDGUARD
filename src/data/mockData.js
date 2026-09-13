/**
 * TN-LANDGUARD Mock Dataset
 * Tamil Nadu Land Acquisition Risk & Delay Prediction System
 * Smart India Hackathon 2026 Prototype
 */

export const TN_DISTRICTS = [
  { id: "chennai", name: "Chennai", code: "CHN", totalLands: 210, highRisk: 42, medRisk: 68, lowRisk: 100, avgScore: 56.4, avgDelay: "7.8 mo", lat: 13.0827, lng: 80.2707, headquarters: "Chennai", taluks: ["Ambattur", "Egmore", "Guindy", "Mylapore", "Velachery", "Tondiarpet"] },
  { id: "coimbatore", name: "Coimbatore", code: "CBE", totalLands: 185, highRisk: 28, medRisk: 55, lowRisk: 102, avgScore: 49.1, avgDelay: "5.6 mo", lat: 11.0168, lng: 76.9558, headquarters: "Coimbatore", taluks: ["Sulur", "Pollachi", "Mettupalayam", "Annur", "Perur"] },
  { id: "madurai", name: "Madurai", code: "MDU", totalLands: 160, highRisk: 25, medRisk: 50, lowRisk: 85, avgScore: 51.3, avgDelay: "6.2 mo", lat: 9.9252, lng: 78.1198, headquarters: "Madurai", taluks: ["Madurai South", "Madurai North", "Melur", "Thirumangalam", "Usilampatti"] },
  { id: "salem", name: "Salem", code: "SLM", totalLands: 140, highRisk: 18, medRisk: 42, lowRisk: 80, avgScore: 46.8, avgDelay: "4.9 mo", lat: 11.6643, lng: 78.1460, headquarters: "Salem", taluks: ["Omalur", "Attur", "Mettur", "Sankari", "Yercaud"] },
  { id: "tiruchirappalli", name: "Tiruchirappalli", code: "TRY", totalLands: 135, highRisk: 14, medRisk: 38, lowRisk: 83, avgScore: 44.2, avgDelay: "4.3 mo", lat: 10.7905, lng: 78.7047, headquarters: "Tiruchirappalli", taluks: ["Srirangam", "Lalgudi", "Manapparai", "Thuraiyur", "Musiri"] },
  { id: "tirunelveli", name: "Tirunelveli", code: "TNV", totalLands: 120, highRisk: 12, medRisk: 34, lowRisk: 74, avgScore: 43.5, avgDelay: "4.1 mo", lat: 8.7139, lng: 77.7567, headquarters: "Tirunelveli", taluks: ["Palayamkottai", "Ambasamudram", "Nanguneri", "Radhapuram"] },
  { id: "thanjavur", name: "Thanjavur", code: "TJ", totalLands: 110, highRisk: 9, medRisk: 30, lowRisk: 71, avgScore: 41.0, avgDelay: "3.8 mo", lat: 10.7870, lng: 79.1378, headquarters: "Thanjavur", taluks: ["Kumbakonam", "Papanasam", "Pattukkottai", "Orathanadu"] },
  { id: "vellore", name: "Vellore", code: "VEL", totalLands: 124, highRisk: 13, medRisk: 39, lowRisk: 72, avgScore: 45.3, avgDelay: "4.5 mo", lat: 12.9165, lng: 79.1325, headquarters: "Vellore", taluks: ["Anaicut", "Gudiyatham", "Katpadi", "Vellore"] },
  { id: "kanchipuram", name: "Kanchipuram", code: "KPM", totalLands: 98, highRisk: 15, medRisk: 25, lowRisk: 58, avgScore: 50.2, avgDelay: "5.4 mo", lat: 12.8342, lng: 79.7036, headquarters: "Kanchipuram", taluks: ["Sriperumbudur", "Kundrathur", "Walajabad", "Uthiramerur"] },
  { id: "tiruvallur", name: "Tiruvallur", code: "TLR", totalLands: 102, highRisk: 16, medRisk: 28, lowRisk: 58, avgScore: 52.0, avgDelay: "5.8 mo", lat: 13.1432, lng: 79.9082, headquarters: "Tiruvallur", taluks: ["Ponneri", "Gummidipoondi", "Avadi", "Poonamallee"] },
  { id: "erode", name: "Erode", code: "ERD", totalLands: 88, highRisk: 8, medRisk: 22, lowRisk: 58, avgScore: 40.5, avgDelay: "3.5 mo", lat: 11.3410, lng: 77.7172, headquarters: "Erode", taluks: ["Perundurai", "Bhavani", "Gobichettipalayam", "Sathyamangalam"] },
  { id: "dindigul", name: "Dindigul", code: "DGL", totalLands: 76, highRisk: 7, medRisk: 19, lowRisk: 50, avgScore: 39.8, avgDelay: "3.4 mo", lat: 10.3673, lng: 77.9803, headquarters: "Dindigul", taluks: ["Palani", "Oddanchatram", "Kodaikanal", "Natham"] }
];

export const PRIORITY_CASES = [
  {
    id: "CASE-01",
    surveyNumber: "123/4A",
    subDivision: "4A",
    district: "Chennai",
    taluk: "Ambattur",
    village: "Maduravoyal",
    area: "2.45 Acres",
    projectName: "Chennai-Salem Greenfield Corridor",
    department: "Highways & Minor Ports Department",
    riskScore: 82,
    riskLevel: "HIGH",
    mainRisk: "Compensation",
    predictedDelay: "8 Months",
    delayProbability: "78%",
    owners: 6,
    landType: "Agricultural",
    estimatedCompensation: "₹ 2.10 Cr",
    action: "Review"
  },
  {
    id: "CASE-02",
    surveyNumber: "87/2B",
    subDivision: "2B",
    district: "Madurai",
    taluk: "Madurai South",
    village: "Avaniyapuram",
    area: "4.20 Acres",
    projectName: "Madurai International Airport Expansion",
    department: "Industries, Investment & Commerce",
    riskScore: 76,
    riskLevel: "HIGH",
    mainRisk: "Legal",
    predictedDelay: "10 Months",
    delayProbability: "74%",
    owners: 8,
    landType: "Commercial",
    estimatedCompensation: "₹ 4.80 Cr",
    action: "Review"
  },
  {
    id: "CASE-03",
    surveyNumber: "45/6C",
    subDivision: "6C",
    district: "Coimbatore",
    taluk: "Sulur",
    village: "Irugur",
    area: "1.80 Acres",
    projectName: "Coimbatore Western Bypass Ring Road",
    department: "State Highways Department",
    riskScore: 71,
    riskLevel: "HIGH",
    mainRisk: "Ownership",
    predictedDelay: "6 Months",
    delayProbability: "68%",
    owners: 12,
    landType: "Agricultural",
    estimatedCompensation: "₹ 1.45 Cr",
    action: "Review"
  },
  {
    id: "CASE-04",
    surveyNumber: "112/3F",
    subDivision: "3F",
    district: "Salem",
    taluk: "Omalur",
    village: "Karuppur",
    area: "3.15 Acres",
    projectName: "Salem High-Tech Textile Park",
    department: "SIPCOT / MSME Department",
    riskScore: 68,
    riskLevel: "HIGH",
    mainRisk: "Land Record",
    predictedDelay: "6 Months",
    delayProbability: "65%",
    owners: 4,
    landType: "Industrial",
    estimatedCompensation: "₹ 1.95 Cr",
    action: "Review"
  },
  {
    id: "CASE-05",
    surveyNumber: "99/1B",
    subDivision: "1B",
    district: "Tiruchirappalli",
    taluk: "Srirangam",
    village: "Thiruvanaikoil",
    area: "0.95 Acres",
    projectName: "Cauvery Riverfront Link Expressway",
    department: "Water Resources Department",
    riskScore: 62,
    riskLevel: "MEDIUM",
    mainRisk: "Public Resistance",
    predictedDelay: "4 Months",
    delayProbability: "52%",
    owners: 5,
    landType: "Mixed Use",
    estimatedCompensation: "₹ 85 Lakhs",
    action: "Review"
  },
  {
    id: "CASE-06",
    surveyNumber: "54/2A",
    subDivision: "2A",
    district: "Thanjavur",
    taluk: "Pattukkottai",
    village: "Enathi",
    area: "5.60 Acres",
    projectName: "Delta Agro Logistics Hub",
    department: "Agriculture & Farmers Welfare",
    riskScore: 58,
    riskLevel: "MEDIUM",
    mainRisk: "Environmental",
    predictedDelay: "4 Months",
    delayProbability: "48%",
    owners: 3,
    landType: "Agricultural",
    estimatedCompensation: "₹ 1.15 Cr",
    action: "Review"
  },
  {
    id: "CASE-07",
    surveyNumber: "78/3D",
    subDivision: "3D",
    district: "Tirunelveli",
    taluk: "Palayamkottai",
    village: "Reddiarpatti",
    area: "2.10 Acres",
    projectName: "Southern Green Energy Solar Corridor",
    department: "Energy Department (TANGEDCO)",
    riskScore: 32,
    riskLevel: "LOW",
    mainRisk: "Infrastructure",
    predictedDelay: "2 Months",
    delayProbability: "18%",
    owners: 2,
    landType: "Government",
    estimatedCompensation: "₹ 45 Lakhs",
    action: "Review"
  },
  {
    id: "CASE-08",
    surveyNumber: "33/1E",
    subDivision: "1E",
    district: "Vellore",
    taluk: "Katpadi",
    village: "Brahmapuram",
    area: "1.25 Acres",
    projectName: "Vellore Smart City Smart Transit Terminus",
    department: "Municipal Administration & Water Supply",
    riskScore: 28,
    riskLevel: "LOW",
    mainRisk: "None",
    predictedDelay: "1 Month",
    delayProbability: "12%",
    owners: 1,
    landType: "Commercial",
    estimatedCompensation: "₹ 60 Lakhs",
    action: "Review"
  }
];

export const DETAILED_LAND_PROFILES = {
  "123/4A": {
    surveyNumber: "123/4A",
    subDivision: "4A",
    location: "Maduravoyal Village, Ambattur Taluk, Chennai District",
    area: "2.45 Acres (9,915 Sq.m)",
    landType: "Wet Agricultural (Nanjai)",
    district: "Chennai",
    taluk: "Ambattur",
    village: "Maduravoyal",
    pincode: "600095",
    guidelineValue: "₹ 4,200 per sq.ft",
    marketValueEstimate: "₹ 5,600 per sq.ft",
    pattaNumber: "TN-CHN-PATTA-2024-88910",
    fmbSketchRef: "FMB/AMB/MVL/123/2022",
    acquisitionGO: "G.O. (Ms) No. 142/HW/2025 dt 14.03.2025",
    acquiringAgency: "State Highways & NHAI Joint Project Division",
    projectName: "Chennai-Salem Greenfield Corridor (Pkg-1)",
    
    ownership: {
      ownerCount: 6,
      complexity: "High (Undivided ancestral Hindu Joint Family title)",
      verification: "Partially Verified (4 of 6 signatures submitted)",
      previousChanges: "3 mutation transfers in past 15 years (Inheritance dispute in 2018)",
      primaryClaimant: "S. Munusamy & 5 others",
      encumbranceCertificate: "EC No. 2026/0912 - Nil commercial mortgages, 1 family partition caveat",
      pattaType: "Joint Patta (Kootu Patta)"
    },
    
    legal: {
      pendingCases: 1,
      courtDisputes: "WP No. 18241/2025 pending before Hon'ble Madras High Court",
      legalNotices: "2 advocate notices received objecting to Section 15(2) notification",
      acquisitionObjections: "Formal objection lodged on adequacy of solatium under RFCTLARR Act 2013",
      injunctionStatus: "Interim status quo prayed; hearing posted for next bench"
    },
    
    compensation: {
      estimatedCompensation: "₹ 2.10 Crores (Basic Value ₹1.05 Cr + 100% Solatium + 12% Addl)",
      previousClaims: "Claimants demand compensation at commercial rate of ₹ 3.50 Crores",
      pendingClaims: "2 secondary title claims submitted by legal heirs under Section 64",
      disputes: "Active dispute regarding structure valuation on boundary",
      depositStatus: "₹ 50 Lakhs deposited in Revenue Escrow Account"
    },
    
    landRecord: {
      pattaStatus: "Active in Tamil Nilam digital portal (Classified as Wet Land)",
      recordConsistency: "Variance detected between manual Village 'A' Register and digital Chitta",
      documentCompleteness: "85% complete (Missing original 1982 registered partition deed copy)",
      recordMismatch: "0.15 Acre overlap flag with adjoining Survey No. 123/4B"
    },
    
    historical: {
      previousAttempts: "1 previous acquisition attempt in 2017 dropped due to alignment modification",
      previousDelayDuration: "11 Months delay recorded during 2017 preliminary notification",
      similarNearbyAcquisitions: "Survey 121/1 & 122/2 experienced average 9.5 months delay in compensation disbursement"
    },
    
    riskSummary: {
      score: 82,
      level: "HIGH",
      delayProbability: "78%",
      predictedDelay: "8 Months (Range: 6–12 Months)",
      primaryContributor: "Compensation & Multiple Legal Heirs"
    }
  },
  "87/2B": {
    surveyNumber: "87/2B",
    subDivision: "2B",
    location: "Avaniyapuram Village, Madurai South Taluk, Madurai District",
    area: "4.20 Acres",
    landType: "Commercial / Dry (Punjai)",
    district: "Madurai",
    taluk: "Madurai South",
    village: "Avaniyapuram",
    pincode: "625012",
    guidelineValue: "₹ 2,800 per sq.ft",
    marketValueEstimate: "₹ 3,900 per sq.ft",
    pattaNumber: "TN-MDU-PATTA-2023-44102",
    fmbSketchRef: "FMB/MDU/AVN/87/2021",
    acquisitionGO: "G.O. (Ms) No. 89/IND/2024 dt 11.08.2024",
    acquiringAgency: "Industries Department / AAI",
    projectName: "Madurai International Airport Runway Expansion",
    
    ownership: {
      ownerCount: 8,
      complexity: "Very High (Commercial leaseholders + Trust co-ownership)",
      verification: "Document audit underway",
      previousChanges: "Trust property transfer disputed",
      primaryClaimant: "Sri Meenakshi Traders Consortium & Heirs",
      encumbranceCertificate: "EC verified with 2 active lease caveats",
      pattaType: "Joint Commercial Patta"
    },
    
    legal: {
      pendingCases: 2,
      courtDisputes: "Sub-Court Madurai arbitration case under Section 3G",
      legalNotices: "3 legal challenge notices regarding commercial structure loss",
      acquisitionObjections: "Petition for enhanced rehabilitation multiplier",
      injunctionStatus: "Notice ordered without stay"
    },
    
    compensation: {
      estimatedCompensation: "₹ 4.80 Crores",
      previousClaims: "Claimants petition for ₹ 7.20 Crores",
      pendingClaims: "3 commercial tenant rehabilitation claims",
      disputes: "Commercial asset and godown valuation dispute",
      depositStatus: "Partial administrative sanction granted"
    },
    
    landRecord: {
      pattaStatus: "Online Tamil Nilam verified",
      recordConsistency: "Consistent with municipal masterplan",
      documentCompleteness: "90% complete",
      recordMismatch: "Boundary alignment clear"
    },
    
    historical: {
      previousAttempts: "Phase-1 acquisition completed in 2021 with 10 months delay",
      previousDelayDuration: "10 Months",
      similarNearbyAcquisitions: "Adjoining Survey 86 had 12 months delay due to arbitration"
    },
    
    riskSummary: {
      score: 76,
      level: "HIGH",
      delayProbability: "74%",
      predictedDelay: "10 Months",
      primaryContributor: "Legal Arbitration & Commercial Tenancies"
    }
  },
  "45/6C": {
    surveyNumber: "45/6C",
    subDivision: "6C",
    location: "Irugur Village, Sulur Taluk, Coimbatore District",
    area: "1.80 Acres",
    landType: "Agricultural",
    district: "Coimbatore",
    taluk: "Sulur",
    village: "Irugur",
    pincode: "641103",
    guidelineValue: "₹ 1,900 per sq.ft",
    marketValueEstimate: "₹ 2,400 per sq.ft",
    pattaNumber: "TN-CBE-PATTA-2024-11209",
    fmbSketchRef: "FMB/SLR/IRG/45/2023",
    acquisitionGO: "G.O. (Ms) No. 204/HW/2025 dt 02.05.2025",
    acquiringAgency: "State Highways Department",
    projectName: "Coimbatore Western Bypass Ring Road",
    
    ownership: {
      ownerCount: 12,
      complexity: "High (12 joint patta holders across 3 generations)",
      verification: "8 owners verified, 4 non-resident claimants",
      previousChanges: "Unregistered oral partition claimed",
      primaryClaimant: "R. Palanisamy & Co-owners",
      encumbranceCertificate: "Clear of bank mortgages",
      pattaType: "Joint Patta"
    },
    
    legal: {
      pendingCases: 0,
      courtDisputes: "No formal High Court writ; internal family partition notice",
      legalNotices: "1 representation to District Collector",
      acquisitionObjections: "Request for separate individual compensation checks",
      injunctionStatus: "None"
    },
    
    compensation: {
      estimatedCompensation: "₹ 1.45 Crores",
      previousClaims: "Demanding 15% bonus for fast handover",
      pendingClaims: "Partition apportionment claims pending DRO hearing",
      disputes: "Internal apportionment ratio dispute",
      depositStatus: "Awaiting final award enquiry"
    },
    
    landRecord: {
      pattaStatus: "Tamil Nilam updated",
      recordConsistency: "FMB matches field measurements",
      documentCompleteness: "75% (Family tree certification pending)",
      recordMismatch: "None"
    },
    
    historical: {
      previousAttempts: "None",
      previousDelayDuration: "N/A",
      similarNearbyAcquisitions: "Sulur ring road Phase-1 averaged 6.5 months delay"
    },
    
    riskSummary: {
      score: 71,
      level: "HIGH",
      delayProbability: "68%",
      predictedDelay: "6 Months",
      primaryContributor: "Ownership Genealogy & Multi-owner Apportionment"
    }
  }
};

export const SAMPLE_PRESETS = [
  {
    name: "Sample 1: High Risk (Chennai - Maduravoyal Expressway Parcel)",
    description: "Multi-owner joint wet agricultural land with compensation dispute and High Court writ.",
    data: {
      surveyNumber: "123/4A",
      subDivision: "4A",
      district: "Chennai",
      taluk: "Ambattur",
      village: "Maduravoyal",
      area: 2.45,
      unit: "Acres",
      landType: "Agricultural",
      projectName: "Chennai-Salem Greenfield Corridor (Pkg-1)",
      department: "Highways & Minor Ports Department",
      acquisitionPurpose: "Elevated Corridor Right-of-Way & Toll Interchange",
      expectedDate: "2026-12-31",
      owners: 6,
      estimatedCompensation: 210,
      projectPriority: "High (Cabinet Monitored)"
    }
  },
  {
    name: "Sample 2: High Risk (Madurai - Airport Runway Commercial Plot)",
    description: "Commercial plot with 8 co-owners, active Section 3G arbitration & high solatium demand.",
    data: {
      surveyNumber: "87/2B",
      subDivision: "2B",
      district: "Madurai",
      taluk: "Madurai South",
      village: "Avaniyapuram",
      area: 4.20,
      unit: "Acres",
      landType: "Commercial",
      projectName: "Madurai International Airport Expansion",
      department: "Industries, Investment & Commerce",
      acquisitionPurpose: "Runway Extension & CAT-III Instrument Lighting",
      expectedDate: "2027-03-31",
      owners: 8,
      estimatedCompensation: 480,
      projectPriority: "High (Cabinet Monitored)"
    }
  },
  {
    name: "Sample 3: Medium Risk (Coimbatore - Bypass Ring Road Parcel)",
    description: "Agricultural parcel with 12 joint heirs seeking individual apportionment awards.",
    data: {
      surveyNumber: "45/6C",
      subDivision: "6C",
      district: "Coimbatore",
      taluk: "Sulur",
      village: "Irugur",
      area: 1.80,
      unit: "Acres",
      landType: "Agricultural",
      projectName: "Coimbatore Western Bypass Ring Road",
      department: "Highways & Minor Ports Department",
      acquisitionPurpose: "4-Lane Divided Carriageway Construction",
      expectedDate: "2026-10-15",
      owners: 12,
      estimatedCompensation: 145,
      projectPriority: "Medium (Priority Infrastructure)"
    }
  },
  {
    name: "Sample 4: Low Risk (Salem - IT Park Institutional Parcel)",
    description: "Single-owner government-adjacent commercial dry land with clear digitized patta.",
    data: {
      surveyNumber: "98/1A",
      subDivision: "1A",
      district: "Salem",
      taluk: "Omalur",
      village: "Karuppur",
      area: 1.50,
      unit: "Acres",
      landType: "Industrial",
      projectName: "Salem IT Park Access Corridor",
      department: "SIPCOT / MSME Department",
      acquisitionPurpose: "SIPCOT Plug-and-Play Industrial Park Access Road",
      expectedDate: "2026-08-30",
      owners: 1,
      estimatedCompensation: 75,
      projectPriority: "Standard"
    }
  }
];

export const HISTORICAL_RECORDS = [
  { id: "HIS-101", surveyNumber: "123/4A", district: "Chennai", area: "2.45 Acres", status: "In Progress", delayDuration: "8 Months", riskFactor: "Compensation Issues", year: "2025", owners: 6, completionDate: "Expected Nov 2026", legalStatus: "Writ Pending", compStatus: "Under Dispute" },
  { id: "HIS-102", surveyNumber: "87/2B", district: "Madurai", area: "4.20 Acres", status: "Delayed", delayDuration: "10 Months", riskFactor: "Legal Disputes", year: "2024", owners: 8, completionDate: "Dec 2025", legalStatus: "Section 3G Court", compStatus: "Arbitration" },
  { id: "HIS-103", surveyNumber: "45/6C", district: "Coimbatore", area: "1.80 Acres", status: "In Progress", delayDuration: "6 Months", riskFactor: "Ownership Complexity", year: "2025", owners: 12, completionDate: "Expected Oct 2026", legalStatus: "Clear", compStatus: "Apportionment Pending" },
  { id: "HIS-104", surveyNumber: "112/3F", district: "Salem", area: "3.15 Acres", status: "Delayed", delayDuration: "6 Months", riskFactor: "Land Record Issues", year: "2024", owners: 4, completionDate: "Jan 2026", legalStatus: "Clear", compStatus: "Settled" },
  { id: "HIS-105", surveyNumber: "99/1B", district: "Tiruchirappalli", area: "0.95 Acres", status: "Completed", delayDuration: "4 Months", riskFactor: "Public Resistance", year: "2023", owners: 5, completionDate: "Nov 2023", legalStatus: "Resolved", compStatus: "Disbursed" },
  { id: "HIS-106", surveyNumber: "54/2A", district: "Thanjavur", area: "5.60 Acres", status: "Delayed", delayDuration: "4 Months", riskFactor: "Environmental Constraints", year: "2024", owners: 3, completionDate: "Mar 2025", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-107", surveyNumber: "78/3D", district: "Tirunelveli", area: "2.10 Acres", status: "Completed", delayDuration: "2 Months", riskFactor: "Infrastructure Conflicts", year: "2023", owners: 2, completionDate: "Sep 2023", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-108", surveyNumber: "33/1E", district: "Vellore", area: "1.25 Acres", status: "Completed", delayDuration: "1 Month", riskFactor: "None", year: "2022", owners: 1, completionDate: "Aug 2022", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-109", surveyNumber: "214/5A", district: "Kanchipuram", area: "3.80 Acres", status: "Delayed", delayDuration: "9 Months", riskFactor: "Compensation Issues", year: "2024", owners: 7, completionDate: "Feb 2025", legalStatus: "Notice Issued", compStatus: "Disputed" },
  { id: "HIS-110", surveyNumber: "167/2C", district: "Tiruvallur", area: "4.10 Acres", status: "Delayed", delayDuration: "7 Months", riskFactor: "Ownership Complexity", year: "2023", owners: 9, completionDate: "May 2024", legalStatus: "Resolved", compStatus: "Disbursed" },
  { id: "HIS-111", surveyNumber: "91/4D", district: "Erode", area: "2.05 Acres", status: "Completed", delayDuration: "3 Months", riskFactor: "Land Record Issues", year: "2022", owners: 2, completionDate: "Oct 2022", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-112", surveyNumber: "18/3A", district: "Dindigul", area: "1.65 Acres", status: "Completed", delayDuration: "2 Months", riskFactor: "None", year: "2021", owners: 1, completionDate: "Jul 2021", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-113", surveyNumber: "142/8B", district: "Chennai", area: "1.10 Acres", status: "Delayed", delayDuration: "11 Months", riskFactor: "Legal Disputes", year: "2023", owners: 5, completionDate: "Jun 2024", legalStatus: "HC Appeal", compStatus: "Escrow Deposit" },
  { id: "HIS-114", surveyNumber: "205/1F", district: "Coimbatore", area: "6.40 Acres", status: "Completed", delayDuration: "5 Months", riskFactor: "Compensation Issues", year: "2022", owners: 8, completionDate: "Dec 2022", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-115", surveyNumber: "63/9C", district: "Madurai", area: "2.90 Acres", status: "Completed", delayDuration: "4 Months", riskFactor: "Public Resistance", year: "2021", owners: 4, completionDate: "Sep 2021", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-116", surveyNumber: "310/2A", district: "Salem", area: "1.95 Acres", status: "Completed", delayDuration: "3 Months", riskFactor: "Infrastructure Conflicts", year: "2022", owners: 2, completionDate: "Aug 2022", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-117", surveyNumber: "88/5B", district: "Tiruchirappalli", area: "3.30 Acres", status: "Completed", delayDuration: "2 Months", riskFactor: "None", year: "2021", owners: 1, completionDate: "May 2021", legalStatus: "Clear", compStatus: "Disbursed" },
  { id: "HIS-118", surveyNumber: "155/3E", district: "Thanjavur", area: "4.75 Acres", status: "Delayed", delayDuration: "8 Months", riskFactor: "Land Record Issues", year: "2023", owners: 6, completionDate: "Nov 2023", legalStatus: "Resolved", compStatus: "Disbursed" }
];

export const SYSTEM_NOTIFICATIONS = [
  { id: "NOTIF-01", type: "critical", title: "High-Risk Delay Detected", message: "Survey 123/4A (Chennai) predicted delay probability increased to 78% with 8 months projected slippage.", timestamp: "10 mins ago", read: false },
  { id: "NOTIF-02", type: "warning", title: "New Critical Case Flagged", message: "3 new high-risk land parcels identified in Madurai Airport Expansion Corridor.", timestamp: "45 mins ago", read: false },
  { id: "NOTIF-03", type: "info", title: "Historical Dataset Ingested", message: "Batch upload 'tn_land_history_q3.csv' successfully validated (1,412 valid records, 0 fatal errors).", timestamp: "2 hours ago", read: false },
  { id: "NOTIF-04", type: "warning", title: "Record Discrepancy Found", message: "5 land parcels in Sulur Taluk contain digital FMB sketch boundary overlaps against Tamil Nilam.", timestamp: "4 hours ago", read: true },
  { id: "NOTIF-05", type: "success", title: "Early Intervention Dispatched", message: "Section 28 LPC Direct Purchase order generated for Survey 87/2B (Madurai).", timestamp: "1 day ago", read: true }
];
