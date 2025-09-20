// Call Google Cloud Vertex AI for assessments and skills analysis endpoints

export async function getAssessmentResult(payload) {
  const response = await fetch("/api/vertex/assessment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
  });
  return await response.json();
}

export async function getSkillsAnalysis() {
  const response = await fetch("/api/vertex/skills");
  return await response.json();
}
// Fetch career recommendations from Vertex AI
export async function getCareerRecommendations(payload) {
  const response = await fetch("/api/vertex/careerRecommendations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
  });
  return await response.json();
}
