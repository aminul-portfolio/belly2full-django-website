from django.contrib import messages
from django.shortcuts import redirect, render
from .forms import INTEREST_CHOICES, LeadCaptureForm

SHOP_ITEMS = [
    {"name": "Jerk Chicken Meal Box", "category": "Meal box", "description": "Jerk chicken, rice and peas, plantain, and salad. Mock ecommerce item for assessment evidence.", "price": "£12.50", "badge": "Popular", "image": "images/shop-jerk-chicken-box.jpg"},
    {"name": "Family Sharing Tray", "category": "Family meal", "description": "A generous mock order option for family meals or small gatherings.", "price": "£38.00", "badge": "Family", "image": "images/shop-family-sharing-tray.jpg"},
    {"name": "Event Catering Starter Pack", "category": "Catering", "description": "A sample catering package for campaign and ecommerce evidence.", "price": "From £95.00", "badge": "Catering", "image": "images/shop-catering-pack.jpg"},
]

BLOG_POSTS = [
    {"title": "How Caribbean Soul Food Creates a Memorable Dining Experience", "summary": "A campaign-supporting article explaining flavour, culture, customer experience, and why Belly 2 Full stands out.", "date": "May 2026", "tag": "Brand story", "image": "images/blog-caribbean-soul-food.jpg"},
    {"title": "Planning Food for a Family Event: What to Consider", "summary": "A practical content piece supporting the catering customer journey from awareness to enquiry.", "date": "May 2026", "tag": "Catering guide", "image": "images/campaign-family-flavour-weekend.jpg"},
]

def common_context():
    return {"shop_items": SHOP_ITEMS, "blog_posts": BLOG_POSTS}

def home(request): return render(request, "pages/home.html", common_context())
def about(request): return render(request, "pages/about.html", common_context())
def menu(request): return render(request, "pages/menu.html", common_context())
def drinks(request): return render(request, "pages/drinks.html", common_context())
def services(request): return render(request, "pages/services.html", common_context())
def testimonials(request): return render(request, "pages/testimonials.html", common_context())
def blog(request): return render(request, "pages/blog.html", common_context())
def campaign(request):
    context = common_context()
    context["form"] = LeadCaptureForm(initial={"interest": "campaign"})
    return render(request, "pages/campaign.html", context)
def shop(request): return render(request, "pages/shop.html", common_context())

def contact(request):
    if request.method == "POST":
        form = LeadCaptureForm(request.POST)
        if form.is_valid():
            messages.success(request, "Thank you - your enquiry has been received. We will be in touch shortly.")
            return redirect("core:contact")
    else:
        initial = {}
        interest = request.GET.get("interest")
        valid_interests = {choice[0] for choice in INTEREST_CHOICES}
        if interest in valid_interests:
            initial["interest"] = interest
        form = LeadCaptureForm(initial=initial)
    context = common_context()
    context["form"] = form
    return render(request, "pages/contact.html", context)

def privacy(request): return render(request, "pages/privacy.html", common_context())
