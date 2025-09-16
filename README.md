# React GDPR Request Component

A TypeScript React component for handling GDPR data requests (deletion and export). This component provides a user-friendly interface for users to request deletion of their personal data or export their data, with customizable backend integration.

## Features

- GDPR compliant data request handling
- Email validation
- Customizable styling
- Loading states and error handling
- TypeScript support
- Lightweight with no external dependencies

## Installation

```bash
npm install react-gdpr-request
```

or

```bash
yarn add react-gdpr-request
```

## Usage

```tsx
import React from 'react';
import { GDPRRequest } from 'react-gdpr-request';

function App() {
  const handleSuccess = (requestType: 'delete' | 'export', email: string) => {
    console.log(`${requestType} request submitted for ${email}`);
  };

  const handleError = (error: Error, requestType: 'delete' | 'export', email: string) => {
    console.error(`Error submitting ${requestType} request for ${email}:`, error);
  };

  return (
    <div>
      <GDPRRequest
        apiUrl="https://your-api.com"
        apiKey="your-api-key"
        onSuccess={handleSuccess}
        onError={handleError}
        style={{ margin: '20px auto' }}
      />
    </div>
  );
}

export default App;
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `apiUrl` | `string` | ✅ | The base URL for your GDPR API endpoint |
| `apiKey` | `string` | ✅ | API key for authentication |
| `className` | `string` | ❌ | Custom CSS class name for styling |
| `style` | `React.CSSProperties` | ❌ | Custom styling object |
| `onSuccess` | `(requestType, email) => void` | ❌ | Callback called on successful request |
| `onError` | `(error, requestType, email) => void` | ❌ | Callback called on request error |

## API Integration

The component expects your backend API to have an endpoint at `${apiUrl}/gdpr-request` that accepts POST requests with the following structure:

### Request Format

```json
{
  "email": "user@example.com",
  "requestType": "delete" | "export",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Headers

```
Content-Type: application/json
Authorization: Bearer ${apiKey}
```

### Expected Response Format

```json
{
  "success": true,
  "message": "Request processed successfully",
  "requestId": "optional-request-id"
}
```

## Styling

The component comes with built-in styling but can be customized:

```tsx
<GDPRRequest
  apiUrl="https://your-api.com"
  apiKey="your-api-key"
  className="custom-gdpr-component"
  style={{
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#f8f9fa'
  }}
/>
```

You can also override styles using CSS:

```css
.gdpr-request-component {
  font-family: 'Your Custom Font', sans-serif;
}

.gdpr-request-component button {
  border-radius: 12px;
}
```

## Backend Implementation Example
- This GDPR library depends on a golang backend service written by me
    - Access to this backend service is not yet open to the public

## Security Considerations
- Implement proper authentication using the provided API key
- Consider implementing rate limiting to prevent abuse
- Log all GDPR requests for compliance tracking
- Verify user identity before processing requests when required

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/nicholaspark09/react-gdpr-request/issues) on GitHub.