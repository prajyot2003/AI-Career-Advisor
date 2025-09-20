import React, { useState } from "react";
import { getAnalyticsData } from "../googleai/bigQueryApi";

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);

  const fetchData = async () => {
    const data = await getAnalyticsData();
    setAnalytics(data);
  };

  return (
    <div>
      <h2>Analytics & Insights</h2>
      <button onClick={fetchData}>Load Analytics</button>
      {analytics ? (
        <pre>{JSON.stringify(analytics, null, 2)}</pre>
      ) : (
        <p>No analytics data loaded.</p>
      )}
    </div>
  );
}
