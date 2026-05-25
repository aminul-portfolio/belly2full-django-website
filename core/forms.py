from django import forms

INTEREST_CHOICES = [
    ("general", "General enquiry"),
    ("menu", "Menu / food order"),
    ("catering", "Event catering"),
    ("campaign", "Campaign offer"),
    ("shop", "Shop / mock checkout"),
    ("newsletter", "Newsletter signup"),
]

class LeadCaptureForm(forms.Form):
    name = forms.CharField(max_length=80, widget=forms.TextInput(attrs={
        "placeholder": "Your name", "autocomplete": "name",
    }))
    email = forms.EmailField(widget=forms.EmailInput(attrs={
        "placeholder": "you@example.com", "autocomplete": "email",
    }))
    phone = forms.CharField(max_length=30, required=False, widget=forms.TextInput(attrs={
        "placeholder": "Phone number (optional)", "autocomplete": "tel",
    }))
    interest = forms.ChoiceField(choices=INTEREST_CHOICES, widget=forms.Select())
    message = forms.CharField(widget=forms.Textarea(attrs={
        "placeholder": "Tell us what you need", "rows": 6,
    }))
    consent = forms.BooleanField(required=True, label="I agree to be contacted about this enquiry.")
