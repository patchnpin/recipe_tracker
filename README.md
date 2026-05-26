# 🍴 My Recipe Collection

A personal recipe website — searchable, filterable, and easy to update. No coding required to add new recipes.

---

## Getting Started (One-time setup)

### 1. Create a GitHub account (if you don't have one)
Go to [github.com](https://github.com) and sign up for free.

### 2. Create a new repository
- Click the **+** button in the top right → **New repository**
- Name it something like `my-recipes`
- Make it **Public** (required for free GitHub Pages hosting)
- Click **Create repository**

### 3. Install Node.js (one-time)
Node.js runs the build script that keeps your recipe index up to date.

**Mac:** Open Terminal and run `node --version`. If you see a version number, you're set. If not:
```
brew install node
```
(No `brew`? Install it first at [brew.sh](https://brew.sh) — one paste into Terminal.)

**Windows:** Download the installer from [nodejs.org](https://nodejs.org) and run it.

### 4. Install GitHub Desktop (one-time)
[GitHub Desktop](https://desktop.github.com) lets you sync files without using the terminal for git commands.

- Download and install it, then sign into your GitHub account
- Click **Clone a repository**, choose your recipe repo, and pick a folder on your computer

### 5. Upload your files
Open GitHub Desktop → your repo → click **Show in Finder** (Mac) or **Show in Explorer** (Windows). Copy all the files from this project into that folder.

Then in GitHub Desktop, write a commit message like "Initial upload" and click **Commit to main** → **Push origin**.

Your site will be live at:
`https://YOUR-USERNAME.github.io/my-recipes/`

(It takes 1–2 minutes the first time. Enable Pages under repo Settings → Pages → deploy from main branch if it doesn't appear.)

---

## Adding a New Recipe

### Step 1: Create your recipe file
Open your local recipe folder. Copy `recipes/_TEMPLATE.json`, rename it (e.g. `banana-bread.json`), and fill in your recipe details.

**File naming rules:** lowercase, hyphens instead of spaces, ends in `.json`
Examples: `banana-bread.json`, `grandmas-apple-pie.json`, `spicy-chicken-soup.json`

### Step 2: Run the build script
Open Terminal, navigate to your project folder, and run:
```
cd ~/Documents/my-recipes    ← adjust path to wherever you cloned the repo
node build.js
```

You'll see something like:
```
✅ index.json updated — 5 recipes:
   • banana-bread.json
   • chicken-tikka-masala.json
   • chocolate-chip-cookies.json
   • cinnamon-coffee-cake.json
   • roasted-garlic-mashed-potatoes.json
```

If a recipe file has broken JSON, it'll tell you exactly which file and what's wrong — fix it and run again.

> **Tip:** Add as many recipe files as you want before running `node build.js` — it picks up everything at once.

### Step 3: Push to GitHub
Open GitHub Desktop. You'll see your new recipe file and the updated `index.json` listed as changes. Write a short commit message (e.g. "Add banana bread") and click **Commit to main** → **Push origin**.

Your site updates in about 60 seconds. 🎉

---

## Editing an Existing Recipe

1. Open the recipe file in your local folder
2. Make your changes and save
3. Open GitHub Desktop → commit → push
*(No need to run `build.js` — you're not adding or removing files, just editing one)*

---

## Recipe File Reference

### Fields explained

| Field | Required | Notes |
|-------|----------|-------|
| `slug` | ✅ | Must match filename (without .json) |
| `title` | ✅ | Full recipe name |
| `description` | Recommended | 1–2 sentence description |
| `emoji` | Optional | Shows on cards without a photo |
| `tags` | Recommended | Array of tag strings — see list below |
| `prepTime` | Optional | Minutes |
| `cookTime` | Optional | Minutes |
| `totalTime` | Optional | Minutes |
| `servings` | Recommended | Number of servings |
| `difficulty` | Optional | "Easy", "Medium", or "Challenging" |
| `source` | Optional | Where the recipe came from |
| `ingredients` | ✅ | Flat list or sectioned — see below |
| `steps` | ✅ | Array of step objects |
| `notes` | Optional | Tips, substitutions, storage |
| `image` | Optional | Path to photo, e.g. `images/my-dish.jpg` |

### Ingredient formats

**Simple flat list** (most recipes):
```json
"ingredients": [
  { "amount": 2, "unit": "cups", "name": "flour" },
  { "amount": 3, "name": "eggs" },
  { "name": "salt to taste" }
]
```

**Sectioned** (for recipes with multiple components — a cake + topping, a dish + sauce, etc.):
```json
"ingredients": [
  {
    "section": "For the topping",
    "items": [
      { "amount": 0.5, "unit": "cup", "name": "brown sugar" },
      { "amount": 1, "unit": "tsp", "name": "cinnamon" }
    ]
  },
  {
    "section": "For the cake",
    "items": [
      { "amount": 2, "unit": "cups", "name": "flour" },
      { "amount": 2, "name": "eggs" }
    ]
  }
]
```

The site automatically detects which format you're using.

### Step format
```json
{
  "title": "Optional step title",
  "text": "The full instruction."
}
```

### Common units
`cup` `tbsp` `tsp` `oz` `lb` `g` `kg` `ml` `pinch` `can` `clove` `sprig`

### Common fraction amounts
Use decimals: `0.25` = ¼, `0.33` = ⅓, `0.5` = ½, `0.75` = ¾

---

## Tag Ideas

| Category | Tags |
|----------|------|
| Protein | `chicken` `beef` `pork` `seafood` `vegetarian` `vegan` |
| Effort | `quick-and-easy` `weeknight` `weekend-project` `make-ahead` |
| Course | `appetizer` `main` `side-dish` `soup` `salad` `dessert` |
| Occasion | `holiday` `thanksgiving` `christmas` `bbq` `potluck` `crowd-pleaser` |
| Diet | `gluten-free` `dairy-free` `low-carb` |
| Other | `baking` `comfort-food` `spicy` `breakfast` |

New tags appear automatically — just type any tag in a recipe and it shows up on the site.

---

## Adding Photos

1. Create an `images/` folder in your project (just put a photo in it)
2. Add the photo there
3. In the recipe JSON: `"image": "images/your-photo.jpg"`

Photos look best at a 4:3 ratio (landscape).

---

## Troubleshooting

**Recipe not showing up after pushing?**
Make sure you ran `node build.js` and pushed the updated `index.json` along with your new recipe file.

**Site shows old content?**
Try a hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac).

**`node build.js` reports a JSON error?**
JSON is strict about formatting. Common mistakes: missing comma between items, trailing comma after the last item, unmatched `{` or `[`. Paste your file into [jsonlint.com](https://jsonlint.com) to find the exact problem.

**`node: command not found`?**
Node isn't installed yet — see the setup steps above.
