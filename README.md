https://edamam-nutitional-analysis.netlify.app/ - project link.
https://developer.edamam.com/edamam-docs-nutrition-api - API

User enters amount of food (1 lb brisket and fries; 1 cup rice 10 oz chickpeas; and the app provides and nutrition data). 
Currently the app can't display numbers for proteins and calories because the api requires premium subscription.

The user gets an alert if something was entered with a mistake or food was not found, also can see loader/spinner with that alert or when a response from an api is delayed.

The app is adapted for the mobile usage.

✔ Edamam returns:
Total calories
Total nutrients
Breakdown per ingredient (parsed array)

✔ The UI shows:
Individual ingredient nutrients
Total nutrients for entire recipe
Loader during fetch
Alert for invalid ingredient
