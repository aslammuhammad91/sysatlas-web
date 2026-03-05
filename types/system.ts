export interface Feature {
    id: number;
    name: string;
    description?: string;
    status: string;
    created_at: string;
    updated_at: string;
}

export interface Module {
    id: number;
    name: string;
    description?: string;
    system_id: number;
    created_at: string;
    features: Feature[];
}

export interface System {
    id: number;
    name: string;
    description?: string;
    created_at: string;
    modules: Module[];
}