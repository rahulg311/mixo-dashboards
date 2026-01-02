
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCampaignById, getCampaignInsights } from "../api/api";
import { useSSE } from "../hooks/useSSE";
import { MetricCard } from "../components/MetricCard";

export default function CampaignDetails() {
  const { id } = useParams();
  const [campaign, setCampaign] = useState<any>(null);
  const [insights, setInsights] = useState<any>(null);

  const live = useSSE(
    `https://mixo-fe-backend-task.vercel.app/campaigns/${id}/insights/stream`
  );

  useEffect(() => {
    getCampaignById(id!).then((r) => setCampaign(r.campaign));
    getCampaignInsights(id!).then((r) => setInsights(r.insights));
  }, [id]);

  return (
    <div className="p-6 space-y-4">
      {campaign && <h1 className="text-xl font-bold">{campaign.name}</h1>}

      {/* {insights && (
        <pre className="bg-white p-4 rounded shadow">
          {JSON.stringify(insights, null, 2)}
        </pre>
      )} */}


      {insights && (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
    <MetricCard title="Impressions" value={insights.impressions} />
    <MetricCard title="Clicks" value={insights.clicks} />
    <MetricCard title="Conversions" value={insights.conversions} />
    <MetricCard title="Spend ($)" value={insights.spend} />
    <MetricCard title="CTR (%)" value={insights.ctr} />
    <MetricCard title="CPC ($)" value={insights.cpc} />
    <MetricCard title="Conversion Rate (%)" value={insights.conversion_rate} />
  </div>
)}


      {/* {live && (
        <pre className="bg-green-100 p-4 rounded">
          {JSON.stringify(live, null, 2)}
        </pre>
      )} */}


      {live && (
  <div className="mt-8">
    <h3 className="text-lg font-semibold mb-3 text-green-700">
      Live Campaign Metrics
    </h3>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <MetricCard title="Impressions" value={live.impressions} />
      <MetricCard title="Clicks" value={live.clicks} />
      <MetricCard title="Conversions" value={live.conversions} />
      <MetricCard title="Spend ($)" value={live.spend} />
    </div>
  </div>
)}

    </div>
  );
}
