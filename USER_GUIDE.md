# Shop by Shape - User Walkthrough & Styling Guide

Welcome to **Shop by Shape**, an AI-powered styling and fashion recommendation engine engineered to take the frustration and guesswork out of online shopping.

By analyzing your unique physical proportions (geometry) and melanin undertones (color science), Shop by Shape curates clothing pieces that naturally balance your body silhouette and enhance your skin complexion, complete with direct purchase links to verified fashion retailers.

---

## 🗺️ How the App Works: Step-by-Step Journey

```mermaid
flowchart TD
    Start["User Lands on Shop by Shape"] --> Step0["Choose Gender & Styling Mode<br/>👩 Women's Styling | 👨 Men's Styling"]
    
    Step0 --> Step1{"Choose Silhouette Assessment Path"}
    Step1 -- "Option A" --> FastQuiz["Quick Assessment (30s)<br/>2 Proportional Visual Questions"]
    Step1 -- "Option B" --> ExactTape["Exact Measurements<br/>Bust/Chest, Waist & Hip (inches)"]
    
    FastQuiz --> ShapeCalc["Backend Geometry Engine<br/>Determines Archetype"]
    ExactTape --> ShapeCalc
    
    ShapeCalc --> Step2["Sun Reaction Color Test<br/>Burns easily vs Tans easily"]
    
    Step2 --> ToneCalc["Melanin Undertone Engine<br/>Summer | Winter | Autumn | Spring"]
    
    ToneCalc --> RecEngine["Rules Engine & Groq AI Stylist<br/>Filters Verified Retail Catalog (Myntra)"]
    
    RecEngine --> ResultsDashboard["Personalized Results Dashboard"]
    
    subgraph Dashboard["What You Get on the Results Dashboard"]
        ResultsDashboard --> FeatureA["AI Stylist Notes & Proportions"]
        ResultsDashboard --> FeatureB["Shop by Cut Silhouettes<br/>(A-Line, Wrap, Fitted Blazers)"]
        ResultsDashboard --> FeatureC["Seasonal Color Palette Swatches<br/>(HEX Codes + Flattering Colors)"]
        ResultsDashboard --> FeatureD["Curated Garment Catalog<br/>(Verified Retailer, INR Pricing, Direct Buy)"]
    end
```

---

## 1. Silhouette Profiling (Geometry)

Styling rules depend on how fabric falls across your shoulders, chest, waist, and hips.

### 👩 Women's Silhouettes
1. **Hourglass**:
   - **Characteristics**: Bust and hips are balanced with a distinctly defined waist.
   - **Flattering Silhouettes**: Wrap dresses, belted coats, high-rise trousers, V-neck and sweetheart tops.
   - **Styles to Avoid**: Boxy, oversized shapeless shifts that drown the waistline.
2. **Pear (Triangle)**:
   - **Characteristics**: Hips and thighs are wider than shoulders and bust; well-defined waist.
   - **Flattering Silhouettes**: A-line skirts, boatneck and cowl necklines, structured shoulders, flared trousers.
   - **Styles to Avoid**: Clingy pencil skirts, low-rise skinny jeans, large hip pockets.
3. **Rectangle**:
   - **Characteristics**: Shoulders, waist, and hips are aligned with minimal waist indent.
   - **Flattering Silhouettes**: Fit-and-flare dresses, peplum tops, cinched belts, pleated skirts.
   - **Styles to Avoid**: Straight vertical column dresses without accessories or definition.
4. **Inverted Triangle**:
   - **Characteristics**: Broad shoulders and chest with narrower hips and waist.
   - **Flattering Silhouettes**: Deep V-necks, wide-leg palazzos, skater skirts, A-line hems.
   - **Styles to Avoid**: Puffed sleeves, broad boatnecks, heavy shoulder embellishments.

### 👨 Men's Silhouettes
1. **Trapezoid**:
   - **Characteristics**: Broad athletic shoulders tapering evenly to a proportionate waist and hips.
   - **Flattering Silhouettes**: Tailored slim suits, fitted polo shirts, straight-leg denim.
2. **Inverted Triangle (V-Taper)**:
   - **Characteristics**: Very broad shoulders and chest tapering sharply into a narrow waist.
   - **Flattering Silhouettes**: Slim stretch shirts, unstructured sports jackets, straight jeans.
3. **Rectangle**:
   - **Characteristics**: Shoulders, chest, and waist are uniform in width.
   - **Flattering Silhouettes**: Layered jackets, textured crewnecks, horizontal chest accents.
4. **Triangle**:
   - **Characteristics**: Narrower shoulders with broader hips and waist.
   - **Flattering Silhouettes**: Structured shoulder blazers, single-breasted coats, vertical stripes.
5. **Oval**:
   - **Characteristics**: Rounded midsection with narrower limbs.
   - **Flattering Silhouettes**: Dark solid shades, unbuttoned outer layers, vertical draping, straight trousers.

---

## 2. Seasonal Color Analysis (Undertone Harmony)

Skin undertones dictate whether warm (golden/earthy) or cool (blue/pink/jewel) pigments illuminate your complexion.

| Season | Undertone | Sun Exposure Behavior | Palette Highlights |
| :--- | :--- | :--- | :--- |
| **Summer** | Cool / Delicate | Always burns, rarely or never tans | Soft dusty blues, lavender, pastel pink, soft gold |
| **Winter** | Deep / Cool | Burns initially, contrasts sharply | High-contrast navy, crisp white, deep black, crimson, fuchsia |
| **Autumn** | Warm / Golden | Tans easily, rarely burns | Rust, mustard yellow, olive green, warm chocolate brown |
| **Spring** | Bright / Warm | Tans gradually with golden glow | Vibrant coral, turquoise, peach, bright warm yellow |

---

## 3. Results Dashboard & Smart Shopping Features

When you reach the results screen:

1. **Stylist Note (Groq AI)**:
   - Real-time advice generated specifically for your shape and color season, highlighting the fashion principles at play.
2. **Recommended Silhouettes ("Shop by Cut")**:
   - One-click silhouette buttons (e.g. *Wrap Dress*, *A-Line Skirt*, *Fitted Blazer*).
   - Clicking any button immediately triggers a curated shopping query tailored to that garment cut.
3. **Styles to Avoid**:
   - High-contrast warning badges pointing out cuts that disrupt your natural proportions.
4. **Color Palette Swatches**:
   - Visual color swatches with HEX codes to guide future shopping and personal wardrobe curation.
5. **Verified Product Cards**:
   - High-resolution garment imagery.
   - Retailer badge (e.g. **Myntra**).
   - Real-time verified pricing in INR (`₹`).
   - Why it matches: AI explanation on why this specific garment flatters your shape.
   - **"Buy on Retailer"** button: Opens direct product page for immediate checkout.
   - **Copy Link**: 1-click clipboard copy to share or save.

---

## 4. Built-in App Walkthrough Features

- **Quick Tour Modal**: Click the `"Quick Tour"` button in the navigation header at any time to open the 4-step interactive onboarding carousel.
- **First-Visit Auto-Prompt**: First-time visitors on the homepage are automatically greeted with a friendly intro tour.
- **Dedicated Guide (`/how-it-works`)**: Visit the in-app guide anytime to browse the complete silhouette encyclopedia and color theory notes.
- **Retake Assessment**: Easily re-run tests or change gender styling preferences with 1 click.

---

## 5. Anonymous Profiling Database & Dataset Pipeline

Shop by Shape features an embedded **SQLite + SQLAlchemy** analytics database designed for training future recommendation models, analyzing population sizing distributions, and conducting fashion research.

### Zero-PII Privacy Architecture
- **Zero Personal Identifiers**: Absolutely no names, email addresses, phone numbers, IP addresses, or device IDs are stored.
- **Session Decoupling**: Each evaluation uses a randomized UUID (`session_id`) generated in the browser session.
- **Derived Tailoring Ratios**: Automatically computes empirical Waist-to-Hip Ratio ($WHR = \frac{\text{waist}}{\text{hips}}$) and Chest-to-Waist Ratio ($CWR = \frac{\text{bust}}{\text{waist}}$) for data science use.

### Telemetry & Engagement Tracking
The database records anonymous user interactions to measure real-world style interest:
- `view_results`: Profile generated and items displayed.
- `click_buy`: User clicked direct purchase link to verified retailer (e.g. Myntra).
- `copy_link`: User copied a product link.
- `click_cut`: User explored a specific silhouette cut recommendation.

### Admin Dashboard & Dataset Exports
- **Admin Dashboard**: Visit `http://localhost:3000/admin/dataset` (or click the Database icon in the navigation bar).
- **Default Admin API Key**: `shop-by-shape-admin-secret-2026` (configurable via `ADMIN_API_KEY` in `backend/.env`).
- **Direct Dataset Download**:
  - **CSV Format**: `GET /api/admin/dataset/export?format=csv&admin_key=<KEY>`
  - **JSON Format**: `GET /api/admin/dataset/export?format=json&admin_key=<KEY>`
- **Live Stats**: `GET /api/admin/dataset/stats` (requires `X-Admin-Key` header).

