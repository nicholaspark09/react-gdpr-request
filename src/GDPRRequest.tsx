import React, { useState } from 'react';
import { createGDPRRequest, CreateRequest, GDPRResponse } from './api/GDPRApi';

export interface GDPRRequestProps {
    clientId: string;
    apiUrl: string;
    apiKey: string;
    className?: string;
    style?: React.CSSProperties;
    onSuccess?: (requestType: 'DELETE' | 'INFO', email: string, response?: GDPRResponse) => void;
    onError?: (error: Error, requestType: 'DELETE' | 'INFO', email: string) => void;
}


const GDPRRequest: React.FC<GDPRRequestProps> = ({
    clientId,
    apiUrl,
    apiKey,
    className = '',
    style = {},
    onSuccess,
    onError
}) => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const [emailError, setEmailError] = useState('');
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        setEmailError('');
        setMessage(null);
    };

    const handleDeleteClick = () => {
        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            return;
        }
        setShowDeleteConfirmation(true);
    };

    const handleConfirmDelete = () => {
        setShowDeleteConfirmation(false);
        submitRequest('DELETE');
    };

    const handleCancelDelete = () => {
        setShowDeleteConfirmation(false);
    };

    const submitRequest = async (requestType: 'DELETE' | 'INFO') => {
        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            return;
        }

        setIsLoading(true);
        setMessage(null);
        setEmailError('');

        const createRequest: CreateRequest = {
            partition_key: clientId,
            type: requestType,
            created_by: email,
            api_key: apiKey
        };

        try {
            const gdprResponse = await createGDPRRequest(apiUrl, createRequest);

            const successMessage = requestType === 'DELETE'
                ? 'Your data deletion request has been submitted successfully. Your data will be deleted within 90 days.'
                : 'Your data export request has been submitted successfully. You will receive your data via email within 90 days.';

            setMessage({ type: 'success', text: successMessage });
            setEmail('');
            onSuccess?.(requestType, email, gdprResponse);

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
            setMessage({ type: 'error', text: errorMessage });
            onError?.(error instanceof Error ? error : new Error(errorMessage), requestType, email);
        } finally {
            setIsLoading(false);
        }
    };

    const containerStyle: React.CSSProperties = {
        fontFamily: 'system-ui, -apple-system, sans-serif',
        maxWidth: '500px',
        padding: '24px',
        border: '1px solid #e5e5e5',
        borderRadius: '8px',
        backgroundColor: '#ffffff',
        ...style
    };

    const inputStyle: React.CSSProperties = {
        width: '100%',
        padding: '12px',
        fontSize: '16px',
        border: `1px solid ${emailError ? '#dc2626' : '#d1d5db'}`,
        borderRadius: '6px',
        outline: 'none',
        marginBottom: '8px',
        boxSizing: 'border-box'
    };

    const buttonStyle: React.CSSProperties = {
        padding: '12px 24px',
        fontSize: '14px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        marginRight: '12px',
        marginBottom: '12px',
        transition: 'all 0.2s ease',
        opacity: isLoading ? 0.6 : 1,
        pointerEvents: isLoading ? 'none' : 'auto'
    };

    const deleteButtonStyle: React.CSSProperties = {
        ...buttonStyle,
        backgroundColor: '#dc2626',
        color: 'white',
    };

    const exportButtonStyle: React.CSSProperties = {
        ...buttonStyle,
        backgroundColor: '#2563eb',
        color: 'white',
    };

    const messageStyle: React.CSSProperties = {
        padding: '12px',
        borderRadius: '6px',
        marginTop: '16px',
        fontSize: '14px',
        fontWeight: '500',
        backgroundColor: message?.type === 'success' ? '#dcfce7' : '#fef2f2',
        color: message?.type === 'success' ? '#166534' : '#dc2626',
        border: `1px solid ${message?.type === 'success' ? '#bbf7d0' : '#fecaca'}`,
    };

    const overlayStyle: React.CSSProperties = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    };

    const dialogStyle: React.CSSProperties = {
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        maxWidth: '400px',
        width: '90%',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
    };

    const dialogButtonStyle: React.CSSProperties = {
        padding: '10px 20px',
        fontSize: '14px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        marginLeft: '12px',
    };

    const confirmButtonStyle: React.CSSProperties = {
        ...dialogButtonStyle,
        backgroundColor: '#dc2626',
        color: 'white',
    };

    const cancelButtonStyle: React.CSSProperties = {
        ...dialogButtonStyle,
        backgroundColor: '#6b7280',
        color: 'white',
    };

    return (
        <>
            <div className={`gdpr-request-component ${className}`} style={containerStyle}>
                <h3 style={{ marginTop: 0, marginBottom: '16px', color: '#374151', fontSize: '20px' }}>
                    GDPR Data Request
                </h3>

                <p style={{ marginBottom: '20px', color: '#6b7280', fontSize: '14px', lineHeight: '1.5' }}>
                    Submit a request to delete your personal data or receive a copy of your information.
                    Please note that processing may take up to 90 days.
                </p>

                <div style={{ marginBottom: '20px' }}>
                    <label htmlFor="gdpr-email" style={{ display: 'block', marginBottom: '8px', color: '#374151', fontSize: '14px', fontWeight: '500' }}>
                        Email Address *
                    </label>
                    <input
                        id="gdpr-email"
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="Enter your email address"
                        style={inputStyle}
                        disabled={isLoading}
                    />
                    {emailError && (
                        <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0 0' }}>
                            {emailError}
                        </p>
                    )}
                </div>

                <div style={{ marginBottom: '16px' }}>
                    <button
                        onClick={handleDeleteClick}
                        disabled={isLoading || !email}
                        style={deleteButtonStyle}
                        onMouseOver={(e) => {
                            if (!isLoading && email) {
                                e.currentTarget.style.backgroundColor = '#b91c1c';
                            }
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = '#dc2626';
                        }}
                    >
                        {isLoading ? 'Submitting...' : 'Delete My Data'}
                    </button>

                    <button
                        onClick={() => submitRequest('INFO')}
                        disabled={isLoading || !email}
                        style={exportButtonStyle}
                        onMouseOver={(e) => {
                            if (!isLoading && email) {
                                e.currentTarget.style.backgroundColor = '#1d4ed8';
                            }
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = '#2563eb';
                        }}
                    >
                        {isLoading ? 'Submitting...' : 'Export My Data'}
                    </button>
                </div>

                {message && (
                    <div style={messageStyle}>
                        {message.text}
                    </div>
                )}

                <p style={{ fontSize: '12px', color: '#9ca3af', margin: '16px 0 0 0', lineHeight: '1.4' }}>
                    By submitting this request, you acknowledge that we may need to verify your identity
                    before processing your request in accordance with GDPR requirements.
                </p>
            </div>

            {/* Delete Confirmation Dialog */}
            {showDeleteConfirmation && (
                <div style={overlayStyle} onClick={handleCancelDelete}>
                    <div style={dialogStyle} onClick={(e) => e.stopPropagation()}>
                        <h3 style={{ marginTop: 0, marginBottom: '16px', color: '#dc2626', fontSize: '18px' }}>
                            ⚠️ Confirm Data Deletion
                        </h3>
                        <p style={{ marginBottom: '20px', color: '#374151', fontSize: '14px', lineHeight: '1.5' }}>
                            Are you sure you want to delete all your personal data? This action cannot be undone and will permanently remove:
                        </p>
                        <ul style={{ marginBottom: '20px', paddingLeft: '20px', color: '#6b7280', fontSize: '13px' }}>
                            <li>Your account information</li>
                            <li>All associated data and records</li>
                            <li>Any preferences or settings</li>
                            <li>Transaction and activity history</li>
                        </ul>
                        <p style={{ marginBottom: '24px', color: '#dc2626', fontSize: '13px', fontWeight: '600' }}>
                            This process will take up to 90 days to complete and cannot be reversed.
                        </p>
                        <div style={{ textAlign: 'right' }}>
                            <button
                                onClick={handleCancelDelete}
                                style={cancelButtonStyle}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.backgroundColor = '#4b5563';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.backgroundColor = '#6b7280';
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirmDelete}
                                style={confirmButtonStyle}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.backgroundColor = '#b91c1c';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.backgroundColor = '#dc2626';
                                }}
                            >
                                Yes, Delete My Data
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default GDPRRequest;