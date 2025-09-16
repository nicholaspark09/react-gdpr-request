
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

export async function createGDPRRequest(
    apiUrl: string,
    request: CreateRequest
): Promise<GDPRResponse> {
    const response = await fetch(`${apiUrl}/gdpr?action=create`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
    });

    if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = `HTTP error! status: ${response.status}`;

        try {
            const errorData = JSON.parse(errorText);
            errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
            errorMessage = errorText || errorMessage;
        }

        throw new Error(errorMessage);
    }

    const data = await response.json();

    if (!data.partition_key || !data.range_key || !data.type) {
        throw new Error('Invalid response format from GDPR API');
    }

    return data as GDPRResponse;
}