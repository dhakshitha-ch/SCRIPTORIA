/**
 * Security Middleware
 * 
 * Implements OWASP security best practices including:
 * - Security headers (CSP, HSTS, X-Frame-Options, etc.)
 * - CORS protection
 * - Request size limits
 * - Content type validation
 * 
 * OWASP Top 10 2021 Coverage:
 * - A01:2021 - Broken Access Control
 * - A03:2021 - Injection
 * - A05:2021 - Security Misconfiguration
 */

/**
 * Security headers to prevent common web vulnerabilities
 * 
 * OWASP Best Practices:
 * - Content-Security-Policy: Prevents XSS attacks
 * - X-Content-Type-Options: Prevents MIME sniffing
 * - X-Frame-Options: Prevents clickjacking
 * - X-XSS-Protection: Additional XSS protection for older browsers
 * - Referrer-Policy: Controls referrer information
 * - Permissions-Policy: Restricts browser features
 */
export const securityHeaders: Record<string, string> = {
    // Prevent XSS attacks by controlling resource loading
    'Content-Security-Policy': [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // Next.js requires unsafe-inline/eval
        "style-src 'self' 'unsafe-inline'", // Tailwind requires unsafe-inline
        "img-src 'self' data: blob: https:",
        "font-src 'self' data:",
        "connect-src 'self' https://api.openai.com",
        "frame-ancestors 'none'",
    ].join('; '),

    // Prevent MIME type sniffing
    'X-Content-Type-Options': 'nosniff',

    // Prevent clickjacking attacks
    'X-Frame-Options': 'DENY',

    // Enable XSS filter in older browsers
    'X-XSS-Protection': '1; mode=block',

    // Control referrer information
    'Referrer-Policy': 'strict-origin-when-cross-origin',

    // Restrict browser features
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

// Add HSTS header in production
if (process.env.NODE_ENV === 'production') {
    securityHeaders['Strict-Transport-Security'] =
        'max-age=31536000; includeSubDomains; preload'
}

/**
 * Apply security headers to a Response object
 * 
 * @param response - Response object to add headers to
 * @returns Response with security headers
 */
export function addSecurityHeaders(response: Response): Response {
    Object.entries(securityHeaders).forEach(([key, value]) => {
        response.headers.set(key, value)
    })
    return response
}

/**
 * Create a secure error response with proper headers
 * 
 * @param message - Error message
 * @param status - HTTP status code
 * @param details - Optional additional error details
 * @returns Response object with error and security headers
 */
export function createSecureErrorResponse(
    message: string,
    status: number,
    details?: unknown
): Response {
    const response = new Response(
        JSON.stringify({
            error: message,
            ...(details && { details }),
            timestamp: new Date().toISOString(),
        }),
        {
            status,
            headers: {
                'Content-Type': 'application/json',
            },
        }
    )

    return addSecurityHeaders(response)
}

/**
 * Validate request content type
 * Ensures only JSON requests are processed
 * 
 * @param request - Request object
 * @returns true if valid, false otherwise
 */
export function validateContentType(request: Request): boolean {
    const contentType = request.headers.get('content-type')
    return contentType?.includes('application/json') ?? false
}

/**
 * Check if request size is within limits
 * Prevents DoS attacks via large payloads
 * 
 * @param request - Request object
 * @param maxSizeBytes - Maximum allowed size in bytes (default: 1MB)
 * @returns true if within limit, false otherwise
 */
export function checkRequestSize(
    request: Request,
    maxSizeBytes: number = 1024 * 1024 // 1MB default
): boolean {
    const contentLength = request.headers.get('content-length')
    if (!contentLength) return true // Allow if no content-length header

    const size = parseInt(contentLength, 10)
    return !isNaN(size) && size <= maxSizeBytes
}

/**
 * CORS configuration
 * Restricts which origins can access the API
 */
export function getCorsHeaders(origin: string | null): Record<string, string> {
    // Get allowed origins from environment or use defaults
    const allowedOrigins = process.env.ALLOWED_ORIGINS
        ? process.env.ALLOWED_ORIGINS.split(',')
        : ['http://localhost:3000', 'http://localhost:3001']

    // Check if origin is allowed
    const isAllowed = origin && allowedOrigins.includes(origin)

    if (isAllowed) {
        return {
            'Access-Control-Allow-Origin': origin,
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400', // 24 hours
        }
    }

    return {}
}

/**
 * Handle CORS preflight requests
 * 
 * @param request - Request object
 * @returns Response for OPTIONS request or null
 */
export function handleCorsPreFlight(request: Request): Response | null {
    if (request.method === 'OPTIONS') {
        const origin = request.headers.get('origin')
        const corsHeaders = getCorsHeaders(origin)

        return new Response(null, {
            status: 204,
            headers: corsHeaders,
        })
    }

    return null
}

/**
 * Validate API key from environment
 * Ensures API key is configured before processing requests
 * 
 * @returns true if API key is configured, false otherwise
 */
export function validateApiKeyConfiguration(): boolean {
    const apiKey = process.env.GROQ_API_KEY

    if (!apiKey || apiKey.trim() === '' || apiKey === 'your_groq_api_key_here') {
        return false
    }

    return true
}

/**
 * Log security events (for monitoring and auditing)
 * In production, this should integrate with your logging service
 * 
 * @param event - Event type
 * @param details - Event details
 */
export function logSecurityEvent(event: string, details: Record<string, unknown>): void {
    // In production, send to logging service (e.g., Sentry, LogRocket, etc.)
    if (process.env.NODE_ENV === 'development') {
        console.warn('[SECURITY]', event, details)
    }
}
