import { TFunction } from "i18next";
import { Activity, CheckCircle } from "lucide-react";

export default function HealthScoreCard({
  healthScore,
  recommendations,
  t
}: {
  healthScore: number;
  recommendations: string[];
  t:TFunction<"translation", undefined>;
}) {
  // Determine color based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100"; 
    if (score >= 50) return "text-yellow-600 bg-yellow-100"; 
    return "text-red-600 bg-red-100"; 
  };

  return (
    <div className="w-[31%] h-full border border-gray-200 rounded-xl p-2 shadow-lg bg-white flex flex-col">
      <div className="flex h-[10%] items-center gap-2 mb-1">
        <Activity strokeWidth={2} size={20} className="text-gray-900" />
        <span className="text-gray-900 font-medium text-medium">
          {t("DASHBOARD.HEALTH_RECOMMENDATIONS")}
        </span>
      </div>
      <div className={`flex items-center justify-center py-2 rounded-lg ${getScoreColor(healthScore)}`}>
        <span className="text-2xl font-semibold">{healthScore}</span>
        <span className="ml-2 text-sm font-medium opacity-75 z-0">/ 100</span>
      </div>
      <div className="mt-2 flex-grow flex flex-col">
        <h3 className="text-gray-700 font-semibold mb-2">How to Improve:</h3>
        <div className="overflow-y-auto pr-2" style={{ maxHeight: "100px" }}>
          <ul className="list-none space-y-2">
            {recommendations?.length > 0 ? (
              recommendations?.map((rec, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-gray-600 text-sm p-2 bg-gray-50 rounded-md shadow-sm"
                >
                  <CheckCircle size={16} className="text-blue-500" />
                  {rec}
                </li>
              ))
            ) : (
              <p className="text-gray-500 italic">No recommendations available.</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
