"use client"

import { Feature } from "@/types/system";

interface Props {
    feature: Feature | null;
}

export default function FeatureDetail({ feature }: Props) {
    if (!feature) {
        return (
            <div className="flex-1 p-10 bg-gray-950 text-gray-500 text-lg">
                Select a feature to view details
            </div>
        );
    }

    return (
        <div className="flex-1 p-10 bg-gray-950">
            <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold mb-2">
                    {feature.name}
                </h2>

                <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-6
                        ${
                            feature.status === "active"
                            ? "bg-green-600/20 text-green-400"
                            : feature.status === "draft"
                            ? "bg-yellow-600/20 text-yellow-400"
                            : "bg-red-600/20 text-red-400"
                        }`}
                >
                    {feature.status}
                </span>

                <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-lg mb-6">
                    {feature.description || "No description provided."}
                </div>

                <div className="text-sm text-gray-500 space-y-1">
                    <div>
                        Created: {new Date(feature.created_at).toLocaleString()}
                    </div>
                    <div>
                        Updated: {new Date(feature.updated_at).toLocaleString()}
                    </div>
                </div>
            </div>
        </div>
    )
}