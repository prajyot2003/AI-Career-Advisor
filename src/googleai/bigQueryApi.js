export async function getAnalyticsData() {
  const response = await fetch("/api/bigquery/analytics");
  return await response.json();
}
