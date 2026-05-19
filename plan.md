# Romantic Interactive Website: "Ray ❤️ Hawi"

A premium, emotional, and personal interactive website designed for Ray to ask Hawi to be his girlfriend. The site features a cinematic flow, heartfelt messages, a photo gallery, and a playful interactive proposal.

## Scope & Features
- **Cinematic Landing Page**: High-impact "Ray ❤️ Hawi" introduction.
- **Emotional Appreciation**: Narrative sections about how Hawi brings peace and happiness.
- **Story Section**: Mentioning the May 3rd milestone.
- **Why I Appreciate Hawi**: Heartfelt reasons and memories.
- **Love Letter**: Animated text-based sincere message.
- **Photo Gallery**: Placeholder gallery for future uploads.
- **Timeline/Countdown**: Key relationship milestones.
- **Interactive Proposal**: "Will You Be My Girlfriend?" with "Yes" (celebration) and "No" (playful evasion) buttons.
- **Aesthetic**: Modern, soft colors (pinks, creams, golds), floating hearts, glowing effects, and smooth Framer Motion animations.

## Technical Assumptions
- **Framework**: React + Vite + Tailwind CSS.
- **Animations**: Framer Motion for smooth transitions and effects.
- **Effects**: Canvas-confetti for the "Yes" celebration.
- **Data**: All content (text, dates, image paths) will be stored in a local `config.ts` or similar for easy editing.
- **Persistence**: None required (frontend-only).

## Affected Areas
- `src/App.tsx`: Main application structure and scroll management.
- `src/components/`: New components for sections (Hero, Appreciation, Story, Gallery, Proposal).
- `src/constants/content.ts`: Central file for Ray to edit text and dates easily.
- `src/index.css`: Custom animations (floating hearts, glowing effects).

## Implementation Phases

### Phase 1: Foundation & Styling (frontend_engineer)
- Set up theme variables in `index.css` (romantic color palette, elegant serif/sans fonts).
- Create a `content.ts` configuration file for all text, dates (May 3rd), and image placeholders.
- Implement the "Floating Hearts" background effect globally.

### Phase 2: Narrative Sections (frontend_engineer)
- **Hero**: Cinematic landing with fade-in effects.
- **Appreciation & Why**: Sections with scrolling animations using Framer Motion.
- **Story & Timeline**: A clean, elegant layout for the May 3rd mention and relationship milestones.
- **Love Letter**: Text-reveal/typewriter animation for the sincere message.

### Phase 3: Interactive Proposal (frontend_engineer)
- Build the proposal section with the main question.
- **"No" Button Logic**: Implement "evasive" behavior (moves on hover, shrinks, or cycles through playful messages).
- **"Yes" Button Logic**: Trigger celebration scene (confetti, heart explosion, romantic message).

### Phase 4: Gallery & Media (frontend_engineer)
- Implement a responsive, elegant photo gallery with lightbox support.
- Add an optional background music toggle (requires user interaction to start due to browser policies).

### Phase 5: Refinement & Mobile Optimization (quick_fix_engineer)
- Fine-tune animations for performance.
- Ensure the "evasive" button works intuitively on touch screens.
- Final polish on typography and spacing.

## Open Questions
- Does Ray have specific photos to include now, or should I use high-quality romantic placeholders? (Will use placeholders).
- Is there a specific music track Ray wants? (Will use a generic romantic instrumental placeholder).
