# gFit

**Personal training, made personal.** gFit is a fitness coaching web app for clients and trainers.

## Live app

- Public site: https://gfit-fitness.github.io/Gfit/
- Client dashboard: https://gfit-fitness.github.io/Gfit/client.html
- Trainer login: https://gfit-fitness.github.io/Gfit/trainer-login.html

## Current features

### Client experience
- Supabase email/password signup and login
- Fitness onboarding: profile, height, weight, activity, goals and food preferences
- Personalized client dashboard
- Today's assigned workout and exercise prescription
- Workout completion tracking, weekly activity and streak display
- Coach messaging and motivational quotes

### Trainer experience
- Dedicated trainer login with database role verification
- Trainer dashboard and client roster
- Connect an existing client by their signup email
- View linked client profile details and upcoming assignments
- Monthly workout calendar with date selection and scheduled-plan markers
- Create workout assignments directly from a selected calendar date
- Exercise prescriptions default to 3 sets × 15 reps and remain editable, including rest time
- Exercise library seeded with 30 common strength, cardio, bodyweight and mobility movements\n- Five starter workout templates: beginner full body, upper body, lower body, bodyweight conditioning and mobility/recovery
- Add custom exercises to the exercise library
- New client profiles are automatically linked to the primary trainer; existing client profiles were linked during setup

## Trainer account setup

Trainer access is intentionally **not self-service**. New accounts receive the default `client` role. A trusted project administrator must promote the trainer account in the Supabase SQL Editor.

1. Create the trainer's account from the normal gFit signup flow, or create it through Supabase Authentication.
2. Confirm the trainer's email if email confirmation is enabled.
3. In Supabase Dashboard → SQL Editor, run this query with the trainer's exact signup email:

```sql
update public.profiles
set role = 'trainer'
where id = (
  select id
  from auth.users
  where lower(email) = lower('trainer@example.com')
);
```

4. Verify exactly one row was updated. Replace `trainer@example.com` with the real email.
5. Sign in at https://gfit-fitness.github.io/Gfit/trainer-login.html.

Do not add a trainer-role selector to the public signup form. Never expose the Supabase service-role or secret key in frontend code.

## Connect a client

Clients who sign up are automatically added to the primary trainer's roster after their profile is created. Existing client accounts have also been linked. The **Add client** control remains available for manually connecting an existing account if needed.

## Architecture

- **Frontend / hosting:** static HTML, CSS and JavaScript on GitHub Pages
- **Backend:** Supabase Auth, Postgres, Row Level Security and private Storage
- **Client / trainer authorization:** database roles and RLS policies
- **Messaging:** in-app messages stored in Supabase

GitHub Pages is static hosting. It does not securely process passwords or host private records itself. Authentication and data access are handled by Supabase. WhatsApp Business notifications and additional automation are not yet implemented.

## Deploy on GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The included workflow deploys the site whenever changes are pushed to `main`.
4. Visit https://gfit-fitness.github.io/Gfit/ after the workflow completes.

## Local preview

Run a static server from the repository root:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Privacy and safety

Do not commit client names, phone numbers, passwords, health details, or progress photos to this public repository. Client data is stored in Supabase and protected by Row Level Security. BMI is an informational screening measure, not a diagnosis or an individualized medical target.
