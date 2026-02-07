/**
 * Input Validation Schemas
 * 
 * Implements strict schema-based validation using Zod for all user inputs.
 * Prevents injection attacks, ensures data integrity, and provides type safety.
 * 
 * OWASP Best Practices:
 * - Input validation (A03:2021 - Injection)
 * - Length limits to prevent DoS
 * - Type checking and sanitization
 * - Reject unexpected fields
 */

import { z } from 'zod'

/**
 * Sanitize string input to prevent XSS attacks
 * Removes potentially dangerous characters and HTML tags
 */
export function sanitizeString(input: string): string {
    return input
        .trim()
        // Remove HTML tags
        .replace(/<[^>]*>/g, '')
        // Remove script-like patterns
        .replace(/javascript:/gi, '')
        .replace(/on\w+\s*=/gi, '')
        // Normalize whitespace
        .replace(/\s+/g, ' ')
}

/**
 * Content type validation
 * Only allows specific predefined content types
 */
export const contentTypeSchema = z.enum(['screenplay', 'scenes', 'shots', 'storyboard'], {
    errorMap: () => ({
        message: 'Invalid content type. Must be one of: screenplay, scenes, shots, storyboard',
    }),
})

/**
 * Genre validation
 * Restricts to predefined list of valid genres
 */
export const genreSchema = z.enum(
    [
        'Drama',
        'Comedy',
        'Thriller',
        'Sci-Fi',
        'Horror',
        'Romance',
        'Action',
        'Documentary',
        'Fantasy',
        'Mystery',
    ],
    {
        errorMap: () => ({
            message: 'Invalid genre selected',
        }),
    }
)

/**
 * Duration validation
 * Restricts to predefined duration options
 */
export const durationSchema = z.enum(
    [
        'Short (1-5 min)',
        'Medium (5-15 min)',
        'Standard (15-30 min)',
        'Feature (30-60 min)',
        'Full Feature (60+ min)',
    ],
    {
        errorMap: () => ({
            message: 'Invalid duration selected',
        }),
    }
)

/**
 * Story input validation
 * Enforces minimum/maximum length and sanitizes content
 */
export const storySchema = z
    .string({
        required_error: 'Story is required',
        invalid_type_error: 'Story must be a string',
    })
    .min(50, 'Story must be at least 50 characters long')
    .max(5000, 'Story must not exceed 5000 characters')
    .transform(sanitizeString)

/**
 * Generated content validation
 * Used for validating screenplay, scenes, shots when passed between steps
 */
export const generatedContentSchema = z
    .string({
        required_error: 'Content is required',
        invalid_type_error: 'Content must be a string',
    })
    .min(1, 'Content cannot be empty')
    .max(50000, 'Content exceeds maximum allowed length')
    .transform(sanitizeString)

/**
 * Screenplay generation request schema
 */
export const screenplayRequestSchema = z
    .object({
        type: z.literal('screenplay'),
        story: storySchema,
        genre: genreSchema,
        duration: durationSchema,
    })
    .strict() // Reject any additional fields not defined in schema

/**
 * Scene breakdown request schema
 */
export const scenesRequestSchema = z
    .object({
        type: z.literal('scenes'),
        screenplay: generatedContentSchema,
    })
    .strict()

/**
 * Shot list generation request schema
 */
export const shotsRequestSchema = z
    .object({
        type: z.literal('shots'),
        scenes: generatedContentSchema,
    })
    .strict()

/**
 * Storyboard generation request schema
 */
export const storyboardRequestSchema = z
    .object({
        type: z.literal('storyboard'),
        shots: generatedContentSchema,
    })
    .strict()

/**
 * Union schema for all request types
 * Automatically validates based on the 'type' discriminator
 */
export const generateRequestSchema = z.discriminatedUnion('type', [
    screenplayRequestSchema,
    scenesRequestSchema,
    shotsRequestSchema,
    storyboardRequestSchema,
])

/**
 * Type exports for TypeScript type safety
 */
export type ContentType = z.infer<typeof contentTypeSchema>
export type Genre = z.infer<typeof genreSchema>
export type Duration = z.infer<typeof durationSchema>
export type ScreenplayRequest = z.infer<typeof screenplayRequestSchema>
export type ScenesRequest = z.infer<typeof scenesRequestSchema>
export type ShotsRequest = z.infer<typeof shotsRequestSchema>
export type StoryboardRequest = z.infer<typeof storyboardRequestSchema>
export type GenerateRequest = z.infer<typeof generateRequestSchema>

/**
 * Validate and parse request body
 * Returns parsed data or throws detailed validation errors
 * 
 * @param body - Raw request body
 * @returns Validated and sanitized request data
 * @throws ZodError with detailed validation messages
 */
export function validateGenerateRequest(body: unknown): GenerateRequest {
    try {
        return generateRequestSchema.parse(body)
    } catch (error) {
        if (error instanceof z.ZodError) {
            // Format validation errors for better user experience
            const formattedErrors = error.errors.map((err) => ({
                field: err.path.join('.'),
                message: err.message,
            }))

            throw new Error(
                JSON.stringify({
                    error: 'Validation failed',
                    details: formattedErrors,
                })
            )
        }
        throw error
    }
}

/**
 * Safe JSON parsing with error handling
 * Prevents crashes from malformed JSON
 * 
 * @param text - JSON string to parse
 * @returns Parsed object or null if invalid
 */
export function safeJsonParse(text: string): unknown {
    try {
        return JSON.parse(text)
    } catch {
        return null
    }
}
