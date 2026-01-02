
import { Link } from "react-router-dom";

export default function CampaignCard({ campaign }: any) {
  return (
    <Link to={`/campaign/${campaign.id}`}>
      <div className="bg-white p-4 rounded shadow hover:shadow-lg">
        <h2 className="font-semibold">{campaign.name}</h2>
        <p>Status: {campaign.status}</p>
        <p>Budget: ₹{campaign.budget}</p>
      </div>
    </Link>
  );
}
