# gFit

**Personal training, made personal.** gFit is a client-facing fitness coaching experience for personal training clients and their coach.

## Live preview

After enabling GitHub Pages, the site will be available at:

https://gfit-fitness.github.io/Gfit/

## Current release: public landing page

- Responsive public marketing landing page
- gFit brand system and fitness-focused design
- Signup / login preview modal (UI only)
- Mobile navigation
- GitHub Pages deployment workflow

## Planned product

1. Client registration and secure sign-in
2. Fitness onboarding: profile, height, weight, activity, goals and food preferences
3. BMI calculation and informational healthy-weight context
4. Client dashboard, daily workout calendar and completion tracking
5. Searchable trainer workout library and multi-exercise assignment
6. Monthly progress photos in private storage
7. Trainer/client messaging
8. Motivational quote library and WhatsApp Business notifications
9. Streaks, milestones and progress reporting

## Architecture

- **Frontend / hosting:** static HTML, CSS and JavaScript on GitHub Pages
- **Backend planned:** Supabase Auth, Postgres and private Storage
- **Messaging planned:** WhatsApp Business Platform via a secure server-side integration

GitHub Pages is static hosting. It cannot securely process passwords, store private client records, receive chat messages, or send WhatsApp messages by itself. Those features must be connected to a backend before real clients use them.

## Deploy on GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The included workflow deploys the site whenever changes are pushed to `main`.
4. Visit **https://gfit-fitness.github.io/Gfit/** after the workflow completes.

## Local preview

Open `index.html` in a browser, or run a simple static server from the repository root:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Privacy and safety

Do not commit client names, phone numbers, passwords, health details, or progress photos to this public repository. BMI is an informational screening measure, not a diagnosis or an individualized medical target. Store real client data in authenticated, access-controlled backend services.
