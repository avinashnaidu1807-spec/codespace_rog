# CodeSpace

CodeSpace is a learning platform UI for teaching coding languages with a visual AI tutor, a built-in playground, and practice experiences that provide instant scores.

## MVP highlights

- Landing experience with feature overview
- Catalog of language tracks
- Visual AI tutor chat + video placeholder
- Coding practice with basic scoring
- MCQ practice with scoring
- OAuth sign-in (NextAuth) + admin placeholder

## Run locally

```bash
npm run dev
```

## Environment setup

Copy `.env.local.example` to `.env.local` and fill in values for OAuth and the
AI tutor.

- `NEXTAUTH_URL`, `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`
- `TUTOR_PROVIDER` (use `gemini`, `openai`, or `stub`)
- `GEMINI_API_KEY` (optional `GEMINI_MODEL`)
- `OPENAI_API_KEY` (optional `OPENAI_MODEL`)
- `TUTOR_MODE` (set to `stub` for offline tutor replies)

## Routes

- / - Landing page
- /catalog - Language catalog
- /practice - Coding challenges + playground
- /mcq - MCQ practice + scoring
- /tutor - Visual AI tutor with live chat
- /auth - OAuth sign-in
- /admin - Admin studio placeholder
