/**
 * Mock API service for FactRakshak
 * Simulates the /analyze endpoint with realistic delays and sample data.
 */

export interface AnalysisSource {
  title: string;
  link: string;
  publisher: string;
}

export interface TimelineEvent {
  date: string;
  event: string;
}

export interface AnalysisResult {
  status: "Verified" | "Fake" | "Misleading";
  confidence: number;
  summary: string;
  sources: AnalysisSource[];
  detectedDate: string;
  location: string;
  analysisSteps: string[];
  reasons: string[];
  timeline: TimelineEvent[];
}

// Pool of mock results for variety
const mockResults: AnalysisResult[] = [
  {
    status: "Misleading",
    confidence: 78,
    summary:
      "This image is from an older event reused in a different context. The original photograph dates back to January 2024 and was taken during a separate incident in a different location.",
    sources: [
      {
        title: "Reuters Fact Check: Image origin traced",
        link: "https://www.reuters.com/fact-check",
        publisher: "Reuters",
      },
      {
        title: "BBC Verification: Context analysis",
        link: "https://www.bbc.com/news/reality-check",
        publisher: "BBC News",
      },
      {
        title: "Alt News: Reverse image search results",
        link: "https://www.altnews.in",
        publisher: "Alt News",
      },
    ],
    detectedDate: "January 14, 2024",
    location: "New Delhi, India",
    analysisSteps: [
      "Reverse image search found 4 older instances",
      "EXIF metadata indicates a different capture date",
      "Geolocation mismatch detected with claimed location",
    ],
    reasons: [
      "Image reused from an earlier event in 2024",
      "Metadata indicates the image was altered",
      "Claimed location does not match the actual location of the original image"
    ],
    timeline: [
      { date: "Jan 14, 2024", event: "Original image published by news outlet" },
      { date: "Feb 02, 2024", event: "Image archived on stock photo site" },
      { date: "Apr 18, 2026", event: "Image reshared with misleading context" }
    ]
  },
  {
    status: "Fake",
    confidence: 92,
    summary:
      "This claim is fabricated. No credible news organization has reported this event. The quoted statement was never made by the attributed individual, as confirmed by their official communications.",
    sources: [
      {
        title: "AFP Fact Check: Statement attribution false",
        link: "https://factcheck.afp.com",
        publisher: "AFP",
      },
      {
        title: "India Today Fact Check: No corroborating evidence",
        link: "https://www.indiatoday.in/fact-check",
        publisher: "India Today",
      },
    ],
    detectedDate: "April 18, 2026",
    location: "Mumbai, Maharashtra",
    analysisSteps: [
      "No matching reports found in verified news databases",
      "Quoted source denied making the statement",
      "Timeline inconsistencies confirmed",
    ],
    reasons: [
      "No credible news coverage found",
      "The individual in question has publicly denied the statement",
      "The image has been digitally altered to add the fake quote"
    ],
    timeline: [
      { date: "Apr 15, 2026", event: "Fake quote first appears on anonymous forum" },
      { date: "Apr 17, 2026", event: "Quote goes viral on social media" },
      { date: "Apr 18, 2026", event: "Individual issues official denial" }
    ]
  },
  {
    status: "Verified",
    confidence: 95,
    summary:
      "This content has been verified as authentic. Multiple credible sources confirm the event described, and the timeline and location data are consistent with verified reports.",
    sources: [
      {
        title: "Press Trust of India: Original report",
        link: "https://www.ptinews.com",
        publisher: "PTI",
      },
      {
        title: "The Hindu: Corroborating coverage",
        link: "https://www.thehindu.com",
        publisher: "The Hindu",
      },
      {
        title: "NDTV: Independent verification",
        link: "https://www.ndtv.com",
        publisher: "NDTV",
      },
      {
        title: "Reuters: Wire service confirmation",
        link: "https://www.reuters.com",
        publisher: "Reuters",
      },
    ],
    detectedDate: "April 19, 2026",
    location: "Bengaluru, Karnataka",
    analysisSteps: [
      "Content matches 6 verified news reports",
      "Timeline confirmed across multiple sources",
      "Location data verified via geospatial analysis",
    ],
    reasons: [
      "Multiple trusted news outlets reported the same event",
      "Visual evidence matches known geographical landmarks",
      "Timeline of events aligns perfectly with official statements"
    ],
    timeline: [
      { date: "Apr 19, 2026", event: "Event occurs at specified location" },
      { date: "Apr 19, 2026", event: "First reported by local news" },
      { date: "Apr 19, 2026", event: "Confirmed by national news agencies" }
    ]
  },
];

/**
 * Simulates a call to the /analyze endpoint.
 * Returns a random mock result after a realistic delay.
 */
export async function analyzeContent(
  _input: string | File
): Promise<AnalysisResult> {
  // Simulate network + processing delay (3.5 - 5 seconds)
  const delay = 3500 + Math.random() * 1500;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Return a random result
  const randomIndex = Math.floor(Math.random() * mockResults.length);
  return mockResults[randomIndex];
}

/**
 * Returns the analysis steps for the loading animation.
 */
export function getAnalysisSteps() {
  return [
    { text: "Analyzing content", duration: 800 },
    { text: "Checking sources", duration: 1000 },
    { text: "Cross-referencing timeline", duration: 900 },
    { text: "Verifying authenticity", duration: 700 },
    { text: "Compiling results", duration: 600 },
  ];
}
