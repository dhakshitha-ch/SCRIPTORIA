# 🔒 Scriptoria Security Hardening - Implementation Guide

## Overview

This document outlines the comprehensive security hardening implemented for the Scriptoria AI platform, following OWASP Top 10 2021 best practices.

---

## 🛡️ Security Features Implemented

### 1. **Rate Limiting** ✅
- **IP-based rate limiting**: 10 requests per minute per IP address (configurable)
- **Graceful 429 responses**: Clear error messages with retry-after headers
- **Automatic cleanup**: Prevents memory leaks in long-running applications
- **Transparent headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

**Configuration** (optional):
```env
RATE_LIMIT_MAX_REQUESTS=10
RATE_LIMIT_WINDOW_MS=60000
```

**OWASP Coverage**: A01:2021 - Broken Access Control

---

### 2. **Input Validation & Sanitization** ✅
- **Schema-based validation**: Using Zod for type-safe validation
- **Strict type checking**: Rejects unexpected fields
- **Length limits**: Prevents DoS attacks
  - Story: 50-5000 characters
  - Generated content: 1-50,000 characters
  - Request payload: Max 1MB
- **XSS prevention**: Sanitizes all user inputs
  - Removes HTML tags
  - Strips JavaScript patterns
  - Normalizes whitespace
- **Enum validation**: Only allows predefined genres, durations, and content types

**OWASP Coverage**: A03:2021 - Injection

---

### 3. **Secure API Key Handling** ✅
- **Environment variables**: API keys stored in `.env.local` (gitignored)
- **No hardcoded keys**: All sensitive data externalized
- **Configuration validation**: Checks API key before processing requests
- **Client-side protection**: API keys never exposed to frontend

**OWASP Coverage**: A07:2021 - Identification and Authentication Failures

---

### 4. **Security Headers** ✅
Implements comprehensive OWASP-compliant security headers:

| Header | Purpose | Value |
|--------|---------|-------|
| `Content-Security-Policy` | Prevents XSS attacks | Restricts resource loading |
| `X-Content-Type-Options` | Prevents MIME sniffing | `nosniff` |
| `X-Frame-Options` | Prevents clickjacking | `DENY` |
| `X-XSS-Protection` | XSS filter for older browsers | `1; mode=block` |
| `Referrer-Policy` | Controls referrer info | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Restricts browser features | Blocks camera, mic, geolocation |
| `Strict-Transport-Security` | Forces HTTPS (production) | `max-age=31536000` |

**OWASP Coverage**: A05:2021 - Security Misconfiguration

---

### 5. **CORS Protection** ✅
- **Origin validation**: Only allows whitelisted origins
- **Configurable origins**: Set via `ALLOWED_ORIGINS` environment variable
- **Preflight handling**: Proper OPTIONS request handling
- **Default whitelist**: `localhost:3000`, `localhost:3001`

**Configuration**:
```env
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
```

---

### 6. **Additional Security Measures** ✅
- **Request size limits**: Max 1MB payload to prevent DoS
- **Content-type validation**: Only accepts `application/json`
- **Error handling**: Generic error messages (no internal details exposed)
- **Security event logging**: Monitors suspicious activity
- **Comprehensive error responses**: Structured JSON with timestamps

---

## 📋 Setup Instructions

### Step 1: Install Dependencies

The security implementation uses existing dependencies already in `package.json`:
- `zod` (v3.24.1) - Schema validation
- `ai` (v6.0.73) - AI SDK with built-in API key handling

No additional dependencies required! ✅

### Step 2: Configure Environment Variables

1. **Copy the example environment file**:
   ```bash
   cp .env.example .env.local
   ```

2. **Add your OpenAI API key**:
   ```env
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

3. **Optional configurations**:
   ```env
   # Rate limiting (defaults shown)
   RATE_LIMIT_MAX_REQUESTS=10
   RATE_LIMIT_WINDOW_MS=60000

   # CORS (defaults to localhost)
   ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
   ```

### Step 3: Verify Security

Run the application and test security features:

```bash
npm run dev
```

**Test rate limiting**:
- Make more than 10 requests within 60 seconds
- Should receive 429 response with retry-after header

**Test input validation**:
- Try submitting a story with < 50 characters
- Try submitting invalid genre/duration
- Should receive 400 response with validation details

**Test API key protection**:
- Remove `OPENAI_API_KEY` from `.env.local`
- Should receive 500 response (service configuration error)

---

## 🔐 Security Best Practices

### API Key Management

✅ **DO**:
- Store API keys in `.env.local` (gitignored)
- Use different keys for development and production
- Rotate keys regularly
- Use environment-specific keys

❌ **DON'T**:
- Hardcode API keys in source code
- Commit `.env.local` to version control
- Share API keys in chat/email
- Use production keys in development

### Rate Limiting

✅ **DO**:
- Monitor rate limit logs for abuse patterns
- Adjust limits based on your usage patterns
- Implement user-based rate limiting for authenticated users

❌ **DON'T**:
- Set limits too high (enables abuse)
- Set limits too low (frustrates legitimate users)
- Disable rate limiting in production

### Input Validation

✅ **DO**:
- Validate all user inputs
- Sanitize before processing
- Use schema-based validation
- Reject unexpected fields

❌ **DON'T**:
- Trust client-side validation alone
- Skip validation for "trusted" inputs
- Allow unlimited input lengths

---

## 📊 Security Monitoring

### What to Monitor

1. **Rate Limit Events**:
   - `RATE_LIMIT_EXCEEDED`: Track IPs hitting limits
   - Pattern: Repeated violations may indicate abuse

2. **Validation Failures**:
   - Frequent validation errors from same IP
   - May indicate automated attack attempts

3. **API Key Issues**:
   - `API_KEY_NOT_CONFIGURED`: Deployment issue
   - Should never occur in production

4. **Request Size Violations**:
   - `REQUEST_SIZE_EXCEEDED`: Potential DoS attempt
   - Monitor for patterns

### Logging Integration

In production, integrate with logging services:
- **Sentry**: Error tracking and monitoring
- **LogRocket**: Session replay and debugging
- **Datadog**: Infrastructure monitoring
- **CloudWatch**: AWS-specific logging

Update `lib/security.ts` `logSecurityEvent()` function to send to your logging service.

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Set `OPENAI_API_KEY` in production environment
- [ ] Configure `ALLOWED_ORIGINS` for your production domain
- [ ] Verify `NODE_ENV=production` (enables HSTS)
- [ ] Test all security features in staging
- [ ] Set up security monitoring/logging
- [ ] Review rate limits for production traffic
- [ ] Enable HTTPS (required for HSTS)
- [ ] Test CORS with production frontend
- [ ] Verify error messages don't leak sensitive info
- [ ] Document incident response procedures

---

## 📁 File Structure

```
app/
├── lib/
│   ├── rate-limiter.ts      # Rate limiting implementation
│   ├── validation.ts         # Input validation schemas
│   └── security.ts           # Security headers & middleware
├── app/api/generate/
│   └── route.ts              # Hardened API endpoint
├── .env.example              # Environment template
├── .env.local                # Your secrets (gitignored)
└── SECURITY.md               # This file
```

---

## 🐛 Troubleshooting

### "Service configuration error"
- **Cause**: `OPENAI_API_KEY` not set or invalid
- **Fix**: Add valid API key to `.env.local`

### "Rate limit exceeded"
- **Cause**: Too many requests from your IP
- **Fix**: Wait 60 seconds or adjust `RATE_LIMIT_MAX_REQUESTS`

### "Validation failed"
- **Cause**: Input doesn't match schema requirements
- **Fix**: Check error details in response, adjust input

### CORS errors in browser
- **Cause**: Frontend origin not in `ALLOWED_ORIGINS`
- **Fix**: Add your frontend URL to `ALLOWED_ORIGINS`

---

## 📚 References

- [OWASP Top 10 2021](https://owasp.org/Top10/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [Next.js Security Best Practices](https://nextjs.org/docs/app/building-your-application/configuring/security)
- [Zod Documentation](https://zod.dev/)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

---

## 🤝 Contributing

When adding new features:
1. Validate all user inputs using Zod schemas
2. Apply rate limiting to new endpoints
3. Add security headers to all responses
4. Never hardcode sensitive data
5. Log security-relevant events
6. Update this documentation

---

## 📞 Security Contact

If you discover a security vulnerability:
1. **DO NOT** create a public issue
2. Email security contact (add your email here)
3. Include detailed reproduction steps
4. Allow reasonable time for fix before disclosure

---

**Last Updated**: February 2026  
**Security Review**: Recommended quarterly  
**Next Review**: May 2026
