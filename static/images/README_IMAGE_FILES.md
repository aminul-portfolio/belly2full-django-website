# Belly 2 Full Final Food Images

All files are saved with the exact website-ready filenames.

- `hero-caribbean-platter.jpg` ← generated from `tropical_feast_on_a_wooden_table.png`
- `about-caribbean-dining.jpg` ← generated from `tropical_boho_dining_with_ocean_view.png`
- `menu-jerk-chicken.jpg` ← generated from `hearty_jerk_chicken_with_colourful_sides.png`
- `menu-curry-goat.jpg` ← generated from `rice_and_curry_on_rustic_plate.png`
- `menu-fried-plantain.jpg` ← generated from `golden_fried_plantains_with_fresh_herbs.png`
- `menu-beef-patty.jpg` ← generated from `golden_turnovers_with_savoury_filling.png`
- `menu-caribbean-soup.jpg` ← generated from `hearty_stew_on_rustic_table.png`
- `menu-crispy-calamari.jpg` ← generated from `golden_calamari_with_creamy_dip.png`
- `drink-fruit-punch.jpg` ← generated from `tropical_cocktail_with_pineapple_and_mint.png`
- `campaign-family-flavour-weekend.jpg` ← generated from `caribbean_feast_on_a_rustic_table.png`
- `blog-caribbean-soul-food.jpg` ← generated from `caribbean_inspired_feast_on_rustic_table.png`
- `shop-jerk-chicken-box.jpg` ← generated from `rustic_takeaway_meal_with_grilled_chicken.png`
- `shop-family-sharing-tray.jpg` ← generated from `caribbean_bbq_feast_on_rustic_tray.png`
- `shop-catering-pack.jpg` ← generated from `rustic_buffet_spread_with_warm_lighting.png`

## Django placement
Copy all `.jpg` files into:

```text
belly2full/static/images/
```

Then run:

```powershell
python manage.py collectstatic --no-input
python manage.py runserver
```