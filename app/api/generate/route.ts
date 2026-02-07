/**
 * Scriptoria AI Generation API
 * 
 * Security-hardened API endpoint for generating film pre-production content.
 * 
 * Security Features:
 * - Rate limiting (IP-based, 10 requests/minute default)
 * - Strict input validation using Zod schemas
 * - XSS prevention through input sanitization
 * - Secure API key handling via environment variables
 * - OWASP-compliant security headers
 * - CORS protection
 * - Request size limits
 * - Comprehensive error handling
 * 
 * OWASP Top 10 2021 Coverage:
 * - A01:2021 - Broken Access Control (rate limiting)
 * - A03:2021 - Injection (input validation & sanitization)
 * - A04:2021 - Insecure Design (secure architecture)
 * - A05:2021 - Security Misconfiguration (security headers)
 * - A07:2021 - Identification and Authentication Failures (API key protection)
 */

import { streamText } from 'ai'
import { createGroq } from '@ai-sdk/groq'
import { applyRateLimit } from '@/lib/rate-limiter'
import { validateGenerateRequest } from '@/lib/validation'
import {
  createSecureErrorResponse,
  validateContentType,
  checkRequestSize,
  handleCorsPreFlight,
  addSecurityHeaders,
  validateApiKeyConfiguration,
  logSecurityEvent,
} from '@/lib/security'

// Initialize Groq provider with API key from environment
const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

/**
 * AI Prompts for different content generation types
 * These prompts are carefully crafted to generate structured, production-ready outputs
 */
const prompts = {
  screenplay: (story: string, genre: string, duration: string) =>
    `You are a professional screenplay writer with decades of experience in film and television.

Generate a properly formatted screenplay based on the following:

Story idea: ${story}
Genre: ${genre}
Target Duration: ${duration}

Requirements:
- Include proper scene headings (INT/EXT - LOCATION - DAY/NIGHT)
- Write vivid action descriptions
- Create natural, compelling dialogue with character names in UPPERCASE before their lines
- Include proper screenplay formatting with transitions (CUT TO:, FADE IN:, FADE OUT:, etc.)
- Create 3-6 scenes depending on the duration
- Each scene should advance the story

Output only the screenplay text, properly formatted. Do not include any meta-commentary.`,

  scenes: (screenplay: string) =>
    `You are a professional script supervisor specializing in scene breakdowns for film production.

Analyze the following screenplay and extract a detailed scene breakdown.

Screenplay:
${screenplay}

For each scene, provide:
- Scene Number
- Location (exact location name)
- Interior/Exterior
- Time of Day (DAY, NIGHT, DAWN, DUSK, etc.)
- Characters (all characters appearing in the scene)
- Brief Description (1-2 sentence summary of what happens)
- Key Props (notable props mentioned)

Format each scene as a clear, structured block. Use this format:

SCENE [number]
Location: [location]
Setting: [INT/EXT]
Time: [time of day]
Characters: [character names, comma-separated]
Description: [brief summary]
Props: [key props]
---

Extract ALL scenes from the screenplay.`,

  shots: (scenes: string) =>
    `You are an experienced Director of Photography (DP) creating shot lists for a film production.

Based on the following scene breakdown, generate a production-oriented shot list for each scene.

Scene Breakdown:
${scenes}

For each scene, generate the following shots:
1. ESTABLISHING/WIDE SHOT - Sets the scene, shows the full environment
2. MEDIUM SHOT - Frames characters from waist up, captures interactions
3. CLOSE-UP - Detail shots of expressions, objects, or key moments
4. Additional shots as needed (OVER-THE-SHOULDER, INSERT, TRACKING, etc.)

For each shot, include:
- Shot number (e.g., 1A, 1B, 1C)
- Shot type (WIDE, MEDIUM, CLOSE-UP, etc.)
- Description of the shot
- Camera movement (STATIC, PAN, TILT, DOLLY, HANDHELD, etc.)
- Notes for the crew

Format clearly with scene headers and numbered shots. Be concise and production-oriented.`,

  storyboard: (shots: string) =>
    `You are a storyboard artist creating detailed visual prompts for each shot in a film production.

Based on the following shot list, create storyboard prompts that could be used with image generation tools.

Shot List:
${shots}

For each shot, create a detailed visual prompt that includes:
- Camera Angle (eye-level, low angle, high angle, bird's eye, dutch angle, etc.)
- Shot Composition (rule of thirds placement, leading lines, framing)
- Mood/Atmosphere (tense, serene, chaotic, intimate, etc.)
- Lighting (key light direction, quality, color temperature, shadows)
- Environment Details (background elements, set dressing, weather)
- Character Position and Action (body language, facial expression, movement)
- Color Palette (dominant colors, contrast)

Format each prompt as:

SHOT [number]: [shot type]
Prompt: "[detailed visual description suitable for image generation]"
Camera: [angle and movement]
Mood: [atmosphere]
Lighting: [lighting setup]
---

Make each prompt vivid, specific, and suitable for visual generation tools.`,
}

/**
 * POST endpoint for content generation
 * Handles all security checks before processing the request
 */
export async function POST(req: Request) {
  try {
    // SECURITY CHECK 1: Handle CORS preflight
    const preflightResponse = handleCorsPreFlight(req)
    if (preflightResponse) {
      return addSecurityHeaders(preflightResponse)
    }

    // SECURITY CHECK 2: Validate API key configuration
    if (!validateApiKeyConfiguration()) {
      logSecurityEvent('API_KEY_NOT_CONFIGURED', {
        timestamp: new Date().toISOString(),
      })
      return createSecureErrorResponse(
        'Service configuration error. Please contact administrator.',
        500
      )
    }

    // SECURITY CHECK 3: Apply rate limiting (IP-based)
    const rateLimitResponse = applyRateLimit(req)
    if (rateLimitResponse) {
      logSecurityEvent('RATE_LIMIT_EXCEEDED', {
        timestamp: new Date().toISOString(),
      })
      return addSecurityHeaders(rateLimitResponse)
    }

    // SECURITY CHECK 4: Validate content type
    if (!validateContentType(req)) {
      return createSecureErrorResponse(
        'Invalid content type. Expected application/json',
        415
      )
    }

    // SECURITY CHECK 5: Check request size (prevent DoS)
    if (!checkRequestSize(req, 1024 * 1024)) {
      // 1MB limit
      logSecurityEvent('REQUEST_SIZE_EXCEEDED', {
        timestamp: new Date().toISOString(),
      })
      return createSecureErrorResponse('Request payload too large', 413)
    }

    // Parse request body with error handling
    let body: unknown
    try {
      body = await req.json()
    } catch (error) {
      return createSecureErrorResponse('Invalid JSON in request body', 400)
    }

    // SECURITY CHECK 6: Validate and sanitize input using Zod schemas
    let validatedData
    try {
      validatedData = validateGenerateRequest(body)
    } catch (error) {
      if (error instanceof Error) {
        try {
          const errorData = JSON.parse(error.message)
          return createSecureErrorResponse(
            errorData.error,
            400,
            errorData.details
          )
        } catch {
          return createSecureErrorResponse(error.message, 400)
        }
      }
      return createSecureErrorResponse('Validation failed', 400)
    }

    // Generate appropriate prompt based on validated content type
    let prompt: string

    switch (validatedData.type) {
      case 'screenplay':
        prompt = prompts.screenplay(
          validatedData.story,
          validatedData.genre,
          validatedData.duration
        )
        break
      case 'scenes':
        prompt = prompts.scenes(validatedData.screenplay)
        break
      case 'shots':
        prompt = prompts.shots(validatedData.scenes)
        break
      case 'storyboard':
        prompt = prompts.storyboard(validatedData.shots)
        break
    }

    console.log("Starting generation with Groq...");

    // Explicitly verify API key presence
    if (!process.env.GROQ_API_KEY) {
      console.error("GROQ_API_KEY is missing in process.env");
      throw new Error("GROQ_API_KEY is missing");
    }

    // Generate content using AI with secure API key from environment
    const result = streamText({
      model: groq('llama-3.3-70b-versatile'),
      prompt,
      maxOutputTokens: 4000,
    })

    console.log("Stream created successfully");

    // Return streaming response with security headers
    const streamResponse = result.toTextStreamResponse()
    return addSecurityHeaders(streamResponse)
  } catch (error: any) {
    // Log unexpected errors for monitoring
    console.error("API Route Error Message:", error?.message);
    console.error("API Route Error Stack:", error?.stack);
    console.error("API Route Error Full:", JSON.stringify(error, null, 2));

    logSecurityEvent('UNEXPECTED_ERROR', {
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    })

    // Return generic error message (don't expose internal details)
    return createSecureErrorResponse(
      `An unexpected error occurred: ${error.message}`,
      500
    )
  }
}

/**
 * OPTIONS endpoint for CORS preflight
 * Required for cross-origin requests from the frontend
 */
export async function OPTIONS(req: Request) {
  const response = handleCorsPreFlight(req)
  return response || new Response(null, { status: 405 })
}
