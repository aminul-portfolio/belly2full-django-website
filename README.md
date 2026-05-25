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
cd belly2full
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --no-input
python manage.py runserver
```

## Render deployment
1. Push project to GitHub.
2. Create a Render Web Service.
3. Connect the GitHub repository.
4. Render uses `render.yaml`.
5. Build command: `./build.sh`
6. Start command: `gunicorn config.wsgi:application`

## Final food images

All final `.jpg` food photography lives in `static/images/`. After adding or replacing images, run:

```bash
python manage.py collectstatic --no-input
```

## Evidence folder
Use `docs/evidence/` for screenshots: homepage, navigation, campaign, blog, shop, lead form, social links, analytics/performance, before/after optimisation.
