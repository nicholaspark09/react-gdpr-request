import React from 'react';
import { GDPRResponse } from './api/GDPRApi';
export interface GDPRRequestProps {
    clientId: string;
    apiUrl: string;
    apiKey: string;
    className?: string;
    style?: React.CSSProperties;
    onSuccess?: (requestType: 'DELETE' | 'INFO', email: string, response?: GDPRResponse) => void;
    onError?: (error: Error, requestType: 'DELETE' | 'INFO', email: string) => void;
}
declare const GDPRRequest: React.FC<GDPRRequestProps>;
export default GDPRRequest;
//# sourceMappingURL=GDPRRequest.d.ts.map