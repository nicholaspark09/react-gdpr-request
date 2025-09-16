export interface CreateRequest {
    partition_key: string;
    type: string;
    created_by: string;
    api_key: string;
}
export interface GDPRResponse {
    partition_key: string;
    range_key: string;
    type: string;
    status: string;
    created_by: string;
    created_at: string;
    updated_at: string;
}
export declare function createGDPRRequest(apiUrl: string, request: CreateRequest): Promise<GDPRResponse>;
//# sourceMappingURL=GDPRApi.d.ts.map