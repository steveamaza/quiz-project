# Coffee Personality Quiz - Requirements

## Project Overview
A personality-driven coffee discovery quiz for Basecamp Coffee. Customers answer questions to discover their coffee personality and receive personalized recommendations.

---

## Personality-to-Coffee Pairings

The quiz has 4 personality types, each paired with a Basecamp Coffee offering:

1. **Bold Adventurer** → Double Espresso
   - Tagline: "You live for intensity"
   - Image: `espresso.jpg`

2. **Sweet Enthusiast** → Caramel Latte
   - Tagline: "Life's too short for bitter"
   - Image: `caramel-latte.jpg`

3. **Zen Minimalist** → Black Coffee, Single Origin
   - Tagline: "Simple. Clean. Perfect."
   - Image: `black-coffee.jpg`

4. **Artisan Snob** → Pour-Over, Single Origin
   - Tagline: "You know what you like"
   - Image: `pour-over.jpg`

---

## Result Display Style

**Hybrid approach:** Show both percentages AND a primary recommendation.

Example result:
```
Your Coffee Match:
- Bold Adventurer 50%
- Sweet Enthusiast 33%
- Zen Minimalist 17%
- Artisan Snob 0%

Try first: Double Espresso (Bold Adventurer)
```

---

## Visual Design

**Color Palette:** Warm earth tones (from Style 4)
- Primary: Browns, tans, creams
- Accents: Warm coffee-inspired colors
- Matches Basecamp Coffee aesthetic

**Layout:** Clean and minimal (from Style 2)
- Lots of whitespace
- Simple typography
- Uncluttered, sophisticated

**Images:** Yes - realistic, close-up coffee photography
- Each result displays its corresponding coffee image

**Icons:** No - clean, text-only look for answers

**Progress Indicator:** Visual progress bar showing quiz progress

---

## Quiz Questions & Answer Mappings

Each question has 4 answer options that map to the personality types.

### Question 1: What appeals to you most right now?
- Push myself to try something completely new → **Bold Adventurer**
- Enjoy simple pleasures and comfort → **Sweet Enthusiast**
- Find clarity in less → **Zen Minimalist**
- Master the details of what I love → **Artisan Snob**

### Question 2: Your ideal weekend involves...
- New experiences, spontaneous adventures → **Bold Adventurer**
- Cozy time at home with familiar favorites → **Sweet Enthusiast**
- Quiet reflection and peace → **Zen Minimalist**
- Learning about something you're passionate about → **Artisan Snob**

### Question 3: When faced with a problem, you typically...
- Jump in and tackle it head-on → **Bold Adventurer**
- Look for the easiest, most comfortable solution → **Sweet Enthusiast**
- Step back and think deeply → **Zen Minimalist**
- Research and find the perfect approach → **Artisan Snob**

### Question 4: What kind of person do others see you as?
- The adventurous one, always up for a challenge → **Bold Adventurer**
- The warm, approachable one everyone likes → **Sweet Enthusiast**
- The thoughtful, calm presence → **Zen Minimalist**
- The one who really knows their stuff → **Artisan Snob**

### Question 5: Your coffee order says something about you. What's true?
- I like intense flavors that wake me up → **Bold Adventurer**
- I appreciate something sweet and indulgent → **Sweet Enthusiast**
- I prefer simple, pure, no-nonsense coffee → **Zen Minimalist**
- I care about the origin, method, and quality → **Artisan Snob**

### Question 6: If you had an extra hour today, you'd...
- Do something you've never done before → **Bold Adventurer**
- Relax and enjoy something small you love → **Sweet Enthusiast**
- Spend it in quiet or meditation → **Zen Minimalist**
- Deep dive into a hobby or interest → **Artisan Snob**

---

## Quiz Flow

1. **Intro Screen** - Welcome message and "Start Quiz" button
2. **Questions 1-6** - One question per screen with 4 answer options
3. **Results Screen** - Show personality breakdown with percentages and primary recommendation, with coffee image

---

## Technical Specs

- **Technology:** Next.js + React
- **Responsive:** Mobile-first, works on all devices
- **Images:** Stored in `/public` folder
- **Scoring Logic:** Track which personality is selected most frequently, calculate percentages

---

## Success Metrics

- Quiz completion rate
- Time to complete
- User engagement with results
- Social sharing rate (if enabled later)
