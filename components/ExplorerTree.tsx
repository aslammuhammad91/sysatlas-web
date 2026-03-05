"use client";

import { System, Feature } from "@/types/system"

interface Props {
    system: System;
    selectedFeature: Feature | null;
    openModules: number[];
    onToggleModule: (id: number) => void;
    onSelectFeature: (feature: Feature) => void;
}

export default function ExplorerTree({
    system,
    selectedFeature,
    openModules,
    onToggleModule,
    onSelectFeature
}: Props) {

    return (
        <div className="w-80 bg-gray-900 border-r border-gray-800 p-6 overflow-y-auto">
            <h1 className="text-xl font-bold mb-6">{system.name}</h1>

            {system.modules.map((module) => (
                <div key={module.id} className="mb-4">
                    <button
                    onClick={() => onToggleModule(module.id)}
                    className="text-lg font-semibold hover:text-blue-400"
                    >
                        {openModules.includes(module.id) ? "▼" : "▶"} {module.name}
                    </button>

                    {openModules.includes(module.id) && (
                        <div className="ml-4 mt-2 space-y-2">
                            {module.features.map((feature) => {
                                const isActive = selectedFeature?.id === feature.id;
                            
                            return (
                                <div
                                key={feature.id}
                                onClick={() => onSelectFeature(feature)}
                                className={`cursor-pointer px-3 py2 rounded-lg text-sm transition-all
                                    ${
                                        isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                    }`}
                                >
                                    {feature.name}
                                </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}