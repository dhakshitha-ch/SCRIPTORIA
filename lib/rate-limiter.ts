/**
 * Rate Limiter Implementation
 * 
 * Implements both IP-based and user-based rate limiting to prevent abuse.
 * Uses in-memory storage with automatic cleanup of expired entries.
 * 
 * OWASP Best Practice: Rate limiting prevents brute force attacks and API abuse
 */

interface RateLimitEntry {
  count: number
  resetTime: number
}

interface RateLimitStore {
  [key: string]: RateLimitEntry
}

class RateLimiter {
  private store: RateLimitStore = {}
  private cleanupInterval: NodeJS.Timeout | null = null

  // Default: 10 requests per minute per IP/user
  private maxRequests: number
  private windowMs: number

  constructor(maxRequests = 10, windowMs = 60000) {
    this.maxRequests = maxRequests
    this.windowMs = windowMs

    // Cleanup expired entries every 5 minutes to prevent memory leaks
    this.cleanupInterval = setInterval(() => this.cleanup(), 5 * 60 * 1000)
  }

  /**
   * Check if a request should be allowed based on rate limits
   * @param identifier - Unique identifier (IP address or user ID)
   * @returns Object with allowed status and retry information
   */
  check(identifier: string): {
    allowed: boolean
    remaining: number
    resetTime: number
    retryAfter?: number
  } {
    const now = Date.now()
    const entry = this.store[identifier]

    // No previous requests or window expired - allow and create new entry
    if (!entry || now > entry.resetTime) {
      this.store[identifier] = {
        count: 1,
        resetTime: now + this.windowMs,
      }
      return {
        allowed: true,
        remaining: this.maxRequests - 1,
        resetTime: now + this.windowMs,
      }
    }

    // Within rate limit window
    if (entry.count < this.maxRequests) {
      entry.count++
      return {
        allowed: true,
        remaining: this.maxRequests - entry.count,
        resetTime: entry.resetTime,
      }
    }

    // Rate limit exceeded
    return {
      allowed: false,
      remaining: 0,
      resetTime: entry.resetTime,
      retryAfter: Math.ceil((entry.resetTime - now) / 1000), // seconds
    }
  }

  /**
   * Remove expired entries from the store
   * Prevents memory leaks in long-running applications
   */
  private cleanup(): void {
    const now = Date.now()
    Object.keys(this.store).forEach((key) => {
      if (this.store[key].resetTime < now) {
        delete this.store[key]
      }
    })
  }

  /**
   * Cleanup interval on shutdown
   */
  destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval)
      this.cleanupInterval = null
    }
  }
}

// Read configuration from environment variables with sensible defaults
const MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10)
const WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10)

// Singleton instance - shared across all API routes
export const rateLimiter = new RateLimiter(MAX_REQUESTS, WINDOW_MS)

/**
 * Extract client IP address from request headers
 * Handles various proxy configurations (Vercel, Cloudflare, etc.)
 * 
 * @param request - Next.js Request object
 * @returns IP address string
 */
export function getClientIp(request: Request): string {
  // Check common proxy headers in order of preference
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) {
    // x-forwarded-for can contain multiple IPs, take the first one
    return forwardedFor.split(',')[0].trim()
  }

  const realIp = request.headers.get('x-real-ip')
  if (realIp) {
    return realIp.trim()
  }

  // Cloudflare
  const cfConnectingIp = request.headers.get('cf-connecting-ip')
  if (cfConnectingIp) {
    return cfConnectingIp.trim()
  }

  // Fallback to a default (should rarely happen in production)
  return 'unknown'
}

/**
 * Apply rate limiting to a request
 * Returns a Response object if rate limit is exceeded, null if allowed
 * 
 * @param request - Next.js Request object
 * @param identifier - Optional custom identifier (defaults to IP)
 * @returns Response object if blocked, null if allowed
 */
export function applyRateLimit(
  request: Request,
  identifier?: string
): Response | null {
  const id = identifier || getClientIp(request)
  const result = rateLimiter.check(id)

  // Add rate limit headers to all responses for transparency
  const headers = {
    'X-RateLimit-Limit': MAX_REQUESTS.toString(),
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': new Date(result.resetTime).toISOString(),
  }

  if (!result.allowed) {
    // Rate limit exceeded - return 429 Too Many Requests
    return new Response(
      JSON.stringify({
        error: 'Rate limit exceeded',
        message: `Too many requests. Please try again in ${result.retryAfter} seconds.`,
        retryAfter: result.retryAfter,
      }),
      {
        status: 429,
        headers: {
          ...headers,
          'Content-Type': 'application/json',
          'Retry-After': result.retryAfter?.toString() || '60',
        },
      }
    )
  }

  return null
}
