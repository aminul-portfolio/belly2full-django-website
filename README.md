# Belly 2 Full - Django Digital Business Platform

Premium Django website for **Belly 2 Full**, aligned with the Digital Business and eMarketing website brief.

## Included pages
- Home `/`
- About `/about/`
- Menu `/menu/`
- Drinks `/drinks/`
- Services `/services/`
- Testimonials `/testimonials/`
- Blog / Content `/blog/`
- Campaign Landing Page `/campaign/`
- Shop / Mock Ecommerce `/shop/`
- Contact / Sign Up `/contact/`
- Privacy Policy `/privacy/`

## Local setup
```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --no-input
python manage.py runserver
```

## GitHub repository
https://github.com/aminul-portfolio/belly2full-django-website

## Render deployment
1. Sign in to [Render](https://render.com).
2. Click **New +** → **Blueprint**.
3. Connect the GitHub repo: `aminul-portfolio/belly2full-django-website`.
4. Render reads `render.yaml` from the repo root.
5. Confirm and apply the blueprint.

**Build command:** `bash build.sh`  
**Start command:** `gunicorn config.wsgi:application`

Render sets `DEBUG=False`, generates `SECRET_KEY`, and provides `RENDER_EXTERNAL_HOSTNAME` automatically.

After deploy, open your `*.onrender.com` URL and verify home, menu, drinks, contact, and static images load.

## Final food images

All final `.jpg` food photography lives in `static/images/`. After adding or replacing images, run:

```bash
python manage.py collectstatic --no-input
```

## Evidence folder
Use `docs/evidence/` for screenshots: homepage, navigation, campaign, blog, shop, lead form, social links, analytics/performance, before/after optimisation.
