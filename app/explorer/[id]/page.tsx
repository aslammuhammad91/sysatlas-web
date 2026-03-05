"use client"

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getSystem } from "@/lib/api";
import { System, Feature } from "@/types/system";
import { useSearchParams, useRouter } from "next/navigation";
import ExplorerTree from "@/components/ExplorerTree";
import FeatureDetail from "@/components/FeatureDetail";

export default function ExplorerPage() {
    const params = useParams();
    const systemId = Number(params.id);
    const searchParams = useSearchParams();
    const router = useRouter();
    const featureIdFromUrl = Number(searchParams.get("feature"));

    const [system, setSystem] = useState<System | null>(null);
    const [openModules, setOpenModules] = useState<number[]>([]);
    const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

    useEffect(() => {
        if (systemId) {
            getSystem(systemId).then((data) => {
                setSystem(data);

                if (featureIdFromUrl) {
                    const foundFeature = data.modules
                    .flatMap((m) => m.features)
                    .find((f) => f.id === featureIdFromUrl);

                    if (foundFeature) {
                        setSelectedFeature(foundFeature);

                        const parentModule = data.modules.find((m) =>
                            m.features.some((f) => f.id === foundFeature.id)
                        );

                        if (parentModule) {
                            setOpenModules([parentModule.id]);
                        }
                    }
                }
            });
        }
    }, [systemId, featureIdFromUrl]);

    if (!system) return <div className="text-white p-6">Loading...</div>

    const toggleModule = (id: number) => {
        setOpenModules((prev) =>
            prev.includes(id)
                ? prev.filter((m) => m !== id)
                : [...prev, id]
        );
    };

    return (
        <div className="flex h-full">
            <ExplorerTree
                system={system}
                selectedFeature={selectedFeature}
                openModules={openModules}
                onToggleModule={toggleModule}
                onSelectFeature={(feature) => {
                    setSelectedFeature(feature);
                    router.push(`/explorer/${systemId}?feature=${feature.id}`);
                }}
            />

            <FeatureDetail feature={selectedFeature} />
        </div>
    );
}