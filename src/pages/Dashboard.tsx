
import { useEffect, useState } from "react";
import { getCampaigns, getAllInsights } from "../api/api";
import CampaignCard from "../components/CampaignCard";

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [insights, setInsights] = useState<any>(null);

  useEffect(() => {
    getCampaigns().then((r) => setCampaigns(r.campaigns));
    getAllInsights().then((r) => setInsights(r.insights));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Campaign Dashboard</h1>

      {insights && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>Total Campaigns: {insights.total_campaigns}</div>
          <div>Total Clicks: {insights.total_clicks}</div>
          <div>Total Impressions: {insights.total_impressions}</div>
          <div>Total Spend: ₹{insights.total_spend}</div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {campaigns.map((c) => (
          <CampaignCard key={c.id} campaign={c} />
        ))}
      </div>
    </div>
  );
}
