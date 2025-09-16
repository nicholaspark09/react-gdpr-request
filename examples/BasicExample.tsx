import React, { useState } from 'react';
import { GDPRRequest } from '../src/index';
import { GDPRResponse } from '../src/api/GDPRApi';

const BasicExample: React.FC = () => {
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (message: string) => {
        setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
    };

    const handleSuccess = (requestType: 'DELETE' | 'INFO', email: string, response?: GDPRResponse) => {
        addLog(`Success: ${requestType} request submitted for ${email}`);
    };

    const handleError = (error: Error, requestType: 'DELETE' | 'INFO', email: string) => {
        addLog(`Error: ${requestType} request failed for ${email} - ${error.message}`);
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1>GDPR Request Component Demo</h1>

            <div style={{ marginBottom: '40px' }}>
                <GDPRRequest
                    clientId='Blahblah'
                    apiUrl="https://api.example.com"
                    apiKey="demo-api-key-12345"
                    onSuccess={handleSuccess}
                    onError={handleError}
                />
            </div>

            {logs.length > 0 && (
                <div>
                    <h3>Request Log:</h3>
                    <div style={{
                        backgroundColor: '#f5f5f5',
                        padding: '15px',
                        borderRadius: '5px',
                        maxHeight: '200px',
                        overflowY: 'auto',
                        fontFamily: 'monospace',
                        fontSize: '14px'
                    }}>
                        {logs.map((log, index) => (
                            <div key={index} style={{ marginBottom: '5px' }}>
                                {log}
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={() => setLogs([])}
                        style={{
                            marginTop: '10px',
                            padding: '8px 16px',
                            backgroundColor: '#6b7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Clear Log
                    </button>
                </div>
            )}
        </div>
    );
};

export default BasicExample;