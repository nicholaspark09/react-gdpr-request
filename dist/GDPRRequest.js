var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { createGDPRRequest } from './api/GDPRApi';
var GDPRRequest = function (_a) {
    var clientId = _a.clientId, apiUrl = _a.apiUrl, apiKey = _a.apiKey, _b = _a.className, className = _b === void 0 ? '' : _b, _c = _a.style, style = _c === void 0 ? {} : _c, onSuccess = _a.onSuccess, onError = _a.onError;
    var _d = useState(''), email = _d[0], setEmail = _d[1];
    var _e = useState(false), isLoading = _e[0], setIsLoading = _e[1];
    var _f = useState(null), message = _f[0], setMessage = _f[1];
    var _g = useState(''), emailError = _g[0], setEmailError = _g[1];
    var _h = useState(false), showDeleteConfirmation = _h[0], setShowDeleteConfirmation = _h[1];
    var validateEmail = function (email) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    var handleEmailChange = function (e) {
        var value = e.target.value;
        setEmail(value);
        setEmailError('');
        setMessage(null);
    };
    var handleDeleteClick = function () {
        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            return;
        }
        setShowDeleteConfirmation(true);
    };
    var handleConfirmDelete = function () {
        setShowDeleteConfirmation(false);
        submitRequest('DELETE');
    };
    var handleCancelDelete = function () {
        setShowDeleteConfirmation(false);
    };
    var submitRequest = function (requestType) { return __awaiter(void 0, void 0, void 0, function () {
        var createRequest, gdprResponse, successMessage, error_1, errorMessage;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!validateEmail(email)) {
                        setEmailError('Please enter a valid email address');
                        return [2 /*return*/];
                    }
                    setIsLoading(true);
                    setMessage(null);
                    setEmailError('');
                    createRequest = {
                        partition_key: clientId,
                        type: requestType,
                        created_by: email,
                        api_key: apiKey
                    };
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, createGDPRRequest(apiUrl, createRequest)];
                case 2:
                    gdprResponse = _a.sent();
                    successMessage = requestType === 'DELETE'
                        ? 'Your data deletion request has been submitted successfully. Your data will be deleted within 90 days.'
                        : 'Your data export request has been submitted successfully. You will receive your data via email within 90 days.';
                    setMessage({ type: 'success', text: successMessage });
                    setEmail('');
                    onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(requestType, email, gdprResponse);
                    return [3 /*break*/, 5];
                case 3:
                    error_1 = _a.sent();
                    errorMessage = error_1 instanceof Error ? error_1.message : 'An unexpected error occurred';
                    setMessage({ type: 'error', text: errorMessage });
                    onError === null || onError === void 0 ? void 0 : onError(error_1 instanceof Error ? error_1 : new Error(errorMessage), requestType, email);
                    return [3 /*break*/, 5];
                case 4:
                    setIsLoading(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    var containerStyle = __assign({ fontFamily: 'system-ui, -apple-system, sans-serif', maxWidth: '500px', padding: '24px', border: '1px solid #e5e5e5', borderRadius: '8px', backgroundColor: '#ffffff' }, style);
    var inputStyle = {
        width: '100%',
        padding: '12px',
        fontSize: '16px',
        border: "1px solid ".concat(emailError ? '#dc2626' : '#d1d5db'),
        borderRadius: '6px',
        outline: 'none',
        marginBottom: '8px',
        boxSizing: 'border-box'
    };
    var buttonStyle = {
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
    var deleteButtonStyle = __assign(__assign({}, buttonStyle), { backgroundColor: '#dc2626', color: 'white' });
    var exportButtonStyle = __assign(__assign({}, buttonStyle), { backgroundColor: '#2563eb', color: 'white' });
    var messageStyle = {
        padding: '12px',
        borderRadius: '6px',
        marginTop: '16px',
        fontSize: '14px',
        fontWeight: '500',
        backgroundColor: (message === null || message === void 0 ? void 0 : message.type) === 'success' ? '#dcfce7' : '#fef2f2',
        color: (message === null || message === void 0 ? void 0 : message.type) === 'success' ? '#166534' : '#dc2626',
        border: "1px solid ".concat((message === null || message === void 0 ? void 0 : message.type) === 'success' ? '#bbf7d0' : '#fecaca'),
    };
    var overlayStyle = {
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
    var dialogStyle = {
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        maxWidth: '400px',
        width: '90%',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
    };
    var dialogButtonStyle = {
        padding: '10px 20px',
        fontSize: '14px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        marginLeft: '12px',
    };
    var confirmButtonStyle = __assign(__assign({}, dialogButtonStyle), { backgroundColor: '#dc2626', color: 'white' });
    var cancelButtonStyle = __assign(__assign({}, dialogButtonStyle), { backgroundColor: '#6b7280', color: 'white' });
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "gdpr-request-component ".concat(className), style: containerStyle, children: [_jsx("h3", { style: { marginTop: 0, marginBottom: '16px', color: '#374151', fontSize: '20px' }, children: "GDPR Data Request" }), _jsx("p", { style: { marginBottom: '20px', color: '#6b7280', fontSize: '14px', lineHeight: '1.5' }, children: "Submit a request to delete your personal data or receive a copy of your information. Please note that processing may take up to 90 days." }), _jsxs("div", { style: { marginBottom: '20px' }, children: [_jsx("label", { htmlFor: "gdpr-email", style: { display: 'block', marginBottom: '8px', color: '#374151', fontSize: '14px', fontWeight: '500' }, children: "Email Address *" }), _jsx("input", { id: "gdpr-email", type: "email", value: email, onChange: handleEmailChange, placeholder: "Enter your email address", style: inputStyle, disabled: isLoading }), emailError && (_jsx("p", { style: { color: '#dc2626', fontSize: '12px', margin: '4px 0 0 0' }, children: emailError }))] }), _jsxs("div", { style: { marginBottom: '16px' }, children: [_jsx("button", { onClick: handleDeleteClick, disabled: isLoading || !email, style: deleteButtonStyle, onMouseOver: function (e) {
                                    if (!isLoading && email) {
                                        e.currentTarget.style.backgroundColor = '#b91c1c';
                                    }
                                }, onMouseOut: function (e) {
                                    e.currentTarget.style.backgroundColor = '#dc2626';
                                }, children: isLoading ? 'Submitting...' : 'Delete My Data' }), _jsx("button", { onClick: function () { return submitRequest('INFO'); }, disabled: isLoading || !email, style: exportButtonStyle, onMouseOver: function (e) {
                                    if (!isLoading && email) {
                                        e.currentTarget.style.backgroundColor = '#1d4ed8';
                                    }
                                }, onMouseOut: function (e) {
                                    e.currentTarget.style.backgroundColor = '#2563eb';
                                }, children: isLoading ? 'Submitting...' : 'Export My Data' })] }), message && (_jsx("div", { style: messageStyle, children: message.text })), _jsx("p", { style: { fontSize: '12px', color: '#9ca3af', margin: '16px 0 0 0', lineHeight: '1.4' }, children: "By submitting this request, you acknowledge that we may need to verify your identity before processing your request in accordance with GDPR requirements." })] }), showDeleteConfirmation && (_jsx("div", { style: overlayStyle, onClick: handleCancelDelete, children: _jsxs("div", { style: dialogStyle, onClick: function (e) { return e.stopPropagation(); }, children: [_jsx("h3", { style: { marginTop: 0, marginBottom: '16px', color: '#dc2626', fontSize: '18px' }, children: "\u26A0\uFE0F Confirm Data Deletion" }), _jsx("p", { style: { marginBottom: '20px', color: '#374151', fontSize: '14px', lineHeight: '1.5' }, children: "Are you sure you want to delete all your personal data? This action cannot be undone and will permanently remove:" }), _jsxs("ul", { style: { marginBottom: '20px', paddingLeft: '20px', color: '#6b7280', fontSize: '13px' }, children: [_jsx("li", { children: "Your account information" }), _jsx("li", { children: "All associated data and records" }), _jsx("li", { children: "Any preferences or settings" }), _jsx("li", { children: "Transaction and activity history" })] }), _jsx("p", { style: { marginBottom: '24px', color: '#dc2626', fontSize: '13px', fontWeight: '600' }, children: "This process will take up to 90 days to complete and cannot be reversed." }), _jsxs("div", { style: { textAlign: 'right' }, children: [_jsx("button", { onClick: handleCancelDelete, style: cancelButtonStyle, onMouseOver: function (e) {
                                        e.currentTarget.style.backgroundColor = '#4b5563';
                                    }, onMouseOut: function (e) {
                                        e.currentTarget.style.backgroundColor = '#6b7280';
                                    }, children: "Cancel" }), _jsx("button", { onClick: handleConfirmDelete, style: confirmButtonStyle, onMouseOver: function (e) {
                                        e.currentTarget.style.backgroundColor = '#b91c1c';
                                    }, onMouseOut: function (e) {
                                        e.currentTarget.style.backgroundColor = '#dc2626';
                                    }, children: "Yes, Delete My Data" })] })] }) }))] }));
};
export default GDPRRequest;
