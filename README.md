# Scriptoria AI Platform

An AI-powered film pre-production platform that transforms story ideas into production-ready assets.

## 🎬 Features

- **Screenplay Generation**: Professional formatted screenplays with proper scene headings and dialogue
- **Scene Breakdown**: Detailed scene-by-scene analysis with locations, characters, and props
- **Shot Lists**: Production-oriented shot lists with camera movements and crew notes
- **Storyboard Prompts**: Visual prompts for image generation tools

## 🔒 Security Features

This application implements comprehensive security hardening following OWASP Top 10 2021:

- ✅ **Rate Limiting**: IP-based (10 req/min default), graceful 429 responses
- ✅ **Input Validation**: Zod schema-based validation, XSS prevention, length limits
- ✅ **Secure API Keys**: Environment variables, no hardcoded secrets
- ✅ **Security Headers**: CSP, HSTS, X-Frame-Options, and more
- ✅ **CORS Protection**: Origin whitelisting
- ✅ **Request Size Limits**: DoS prevention (1MB max)

**See [SECURITY.md](./SECURITY.md) for complete security documentation.**

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/pnpm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone and install dependencies**:
   ```bash
   cd app
   npm install
   # or
   pnpm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```

3. **Add your OpenAI API key** to `.env.local`:
   ```env
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | - | Your OpenAI API key |
| `RATE_LIMIT_MAX_REQUESTS` | No | 10 | Max requests per window |
| `RATE_LIMIT_WINDOW_MS` | No | 60000 | Rate limit window (ms) |
| `ALLOWED_ORIGINS` | No | localhost:3000,3001 | CORS allowed origins |

### Rate Limiting

Adjust rate limits based on your needs:

```env
# Allow 20 requests per 2 minutes
RATE_LIMIT_MAX_REQUESTS=20
RATE_LIMIT_WINDOW_MS=120000
```

### CORS Configuration

For production deployment:

```env
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

## 📁 Project Structure

```
app/
├── app/
│   ├── api/generate/
│   │   └── route.ts          # Security-hardened API endpoint
│   ├── layout.tsx
│   └── page.tsx              # Main application
├── components/
│   ├── story-input.tsx       # Story input form
│   ├── content-selector.tsx  # Content type selection
│   └── output-viewer.tsx     # Generated content display
├── lib/
│   ├── rate-limiter.ts       # Rate limiting system
│   ├── validation.ts         # Input validation schemas
│   └── security.ts           # Security middleware
├── .env.example              # Environment template
├── .env.local                # Your secrets (gitignored)
├── SECURITY.md               # Security documentation
└── package.json
```

## 🛡️ Security Best Practices

### API Key Management

- ✅ Store keys in `.env.local` (gitignored)
- ✅ Use different keys for dev/production
- ✅ Rotate keys regularly
- ❌ Never commit keys to version control
- ❌ Never hardcode keys in source code

### Testing Security Features

**Test rate limiting**:
```bash
# Make 11 requests quickly - 11th should return 429
for i in {1..11}; do curl http://localhost:3000/api/generate; done
```

**Test input validation**:
```bash
# Send invalid data - should return 400
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"type":"invalid","story":"short"}'
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `OPENAI_API_KEY`
   - `ALLOWED_ORIGINS` (your production domain)
4. Deploy!

### Other Platforms

Works with any Next.js-compatible platform:
- Netlify
- AWS Amplify
- Railway
- Render

**Important**: Always set `OPENAI_API_KEY` in your platform's environment variables.

## 📊 Monitoring

In production, monitor these security events:
- `RATE_LIMIT_EXCEEDED`: Potential abuse
- `REQUEST_SIZE_EXCEEDED`: DoS attempts
- `API_KEY_NOT_CONFIGURED`: Configuration error

See [SECURITY.md](./SECURITY.md) for logging integration guide.

## 🐛 Troubleshooting

### "Service configuration error"
- **Cause**: Missing or invalid `OPENAI_API_KEY`
- **Fix**: Add valid API key to `.env.local`

### "Rate limit exceeded"
- **Cause**: Too many requests
- **Fix**: Wait 60 seconds or adjust limits

### CORS errors
- **Cause**: Frontend origin not whitelisted
- **Fix**: Add origin to `ALLOWED_ORIGINS`

See [SECURITY.md](./SECURITY.md) for more troubleshooting.

## 📚 Documentation

- [Security Documentation](./SECURITY.md) - Complete security guide
- [OWASP Top 10](https://owasp.org/Top10/) - Security best practices
- [Next.js Docs](https://nextjs.org/docs) - Framework documentation

## 🤝 Contributing

1. Follow existing code patterns
2. Validate all user inputs
3. Apply security best practices
4. Update documentation
5. Test security features

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- AI powered by [OpenAI](https://openai.com/)
- Security hardened following [OWASP](https://owasp.org/) guidelines

---

**Need help?** Check [SECURITY.md](./SECURITY.md) or open an issue.
