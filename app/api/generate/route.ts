import { NextResponse } from "next/server";
import type { CareerReportPayload } from "@/types/report";

const MOCK_REPORT: CareerReportPayload = {
  snapshot: {
    name: "Ankit Sharma",
    email: "ankit.sharma@example.com",
    phone: "+91-9XXXX-XXXX",
    currentRole: "SDE-II at Fintech Corp",
    yearsOfExperience: "7+ years",
    currentSalary: "₹14–16 LPA",
    targetRoles: "AI Backend Architect, ML Platform Engineer",
  },
  marketRoles: [
    "AI Backend Engineer — 45% YoY growth, heavy demand in product companies.",
    "ML Product Engineer — bridges data science and production systems.",
    "AI Platform Engineer — owns LLM infra, vector stores and observability.",
    "Cloud + AI Architect — designs end-to-end AI-native systems on cloud.",
  ],
  skills: [
    "System Design for AI-era backends",
    "LLM APIs & orchestration",
    "Distributed systems & event-driven architectures",
    "Cloud-native deployment (Kubernetes / containers)",
    "Production-grade AI projects and experimentation",
  ],
  roi: {
    projectedSalary: "₹18–22 LPA",
    expectedHike: "100–120% hike expected for strong transitions",
    paybackTimeline: "4–6 months to recoup typical Scaler investment",
    note: "Indicative ranges based on outcomes of professionals with similar experience moving into AI-native backend roles.",
  },
  alumni: [
    {
      name: "Rohan",
      previousRole: "SDE-1, service-based company",
      currentRole: "SDE-2 @ Flipkart",
      hike: "110% hike",
      payback: "5 months",
      quote:
        "The structured system design and backend depth helped me finally crack product-company interviews.",
    },
    {
      name: "Ananya",
      previousRole: "Full-stack engineer, mid-size services firm",
      currentRole: "Backend Engineer @ product startup",
      hike: "95% hike",
      payback: "6 months",
      quote:
        "Moving from services to product felt realistic once I had real projects and focused mentorship.",
    },
  ],
};

export async function POST() {
  // For now we ignore the request body and always return a stable mock.
  // This makes the UI deterministic while keeping the shape ready for Gemini.
  try {
    return NextResponse.json(MOCK_REPORT satisfies CareerReportPayload, {
      status: 200,
    });
  } catch (error) {
    console.error("Unexpected error in /api/generate mock route:", error);
    // Extremely defensive: even if something goes wrong, return a minimal safe payload.
    return NextResponse.json(
      {
        snapshot: {
          name: "Scaler Learner",
          email: "",
          phone: "",
          currentRole: "Your current role",
          yearsOfExperience: "",
          currentSalary: "",
          targetRoles: "",
        },
        marketRoles: [],
        skills: [],
        roi: {
          projectedSalary: "—",
          expectedHike: "—",
          paybackTimeline: "—",
          note: "We could not load the full report right now. Please try again.",
        },
        alumni: [],
      } satisfies CareerReportPayload,
      { status: 200 },
    );
  }
}

