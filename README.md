# Ridgehawk Paragliding Co.

A portfolio piece — a marketing website for a fictional Charlotte, NC based paragliding school.

Static HTML/CSS/JS. No build step. Drop on any static host.

## The fictional client

**Ridgehawk Paragliding Co.** — Charlotte, NC. Founded 2017 by Maren Holcombe (USHPA P5 / T-3 Advanced Instructor / Tandem-2). Two senior instructors (Diego Salvatierra, Wes Calderón) plus an apprentice and a chase driver. USHPA member school. Tagline: *"Charlotte's home in the sky."*

Field operations partner with the Tennessee Tree Toppers at Henson Gap (~3.5 hr from Charlotte), seasonal clinics at Tater Hill near Boone (~2 hr), and twice-yearly site intros at Lookout Mountain Flight Park in Rising Fawn, GA. Home training hill ("Tilman Ridge") on a private property west of Hickory.

## Audience split

Site speaks to both:

- **Beginners / first-timers** — Tandems page, the FAQ, the "what's it actually like" prose
- **Experienced pilots** — Advanced page (SIV, XC, comp prep, expedition), Sites page (launch directions, wind windows, ratings), Gear page (EN classes, brand-by-brand shortlist)

The vocabulary is correct throughout (USHPA P-ratings, EN-A/B/C/D/CCC, ridge orientation, convergence, SIV, IGC tracks, Tandem-2, T-1/T-2/T-3 instructor ratings, etc.).

## Structure

```
paragliding-site/
├── index.html              # Home — hero, 3 pillars, sites teaser, CTA
├── tandems.html            # First-time tandem flights, day-of itinerary, gift certs
├── lessons.html            # USHPA P1→P5 ladder, course catalog, training day
├── advanced.html           # SIV, thermal, XC, comp prep, expedition
├── sites.html              # Real flying sites: Tater Hill, Henson Gap, Whitwell, Lookout, more
├── gear.html               # Wing/harness/reserve/helmet/vario + brand shortlist
├── about.html              # Founder bio, team, credentials, mission
├── book.html               # Booking form placeholder + FAQ
├── index.preview.html      # Self-contained preview (CSS + JS inlined)
├── assets/
│   ├── css/site.css
│   └── js/site.js
└── images/                 # Drop real photos here
```

## Design

- **Palette:** Sun-flare orange (`#ee6a1f`) + sky blue (`#2693d6`) + mountain green (`#2c5f4a`) on a layered cream paper (`#f7f3e8`) with a slightly-deeper `#efe9da` outside the body column.
- **Type:** Space Grotesk (display, 500/600/700) + DM Sans (body, 400/500/700) + JetBrains Mono. Deliberately distinct from `charlotte-site` (which is Fraunces serif + Inter).
- **Layout:** 1080px column max-width; 30px gutter floor; on wide screens the body column reads against a slightly darker page background.

### Structural lessons from `charlotte-site` that are honored here

1. **Narrow body column** — `--col-max: 1080px`. Body shows a margin on either side on wide displays via a centered `linear-gradient` on `<body>` with sharp stops at `50% ± 540px`.
2. **Padding-shorthand trap avoided** — every container (`.section`, `.hero`, `.page-hero`, `.hero-banner`, `.section--tight`) uses `padding-block` only. No `padding: <vertical> 0` shorthand on any rule that contains a `.wrap`. The 14 `padding: <v> 0` patterns in the CSS are all on interior elements (nav links, table cells, pill badges, FAQ rows) where horizontal-zero is intentional.
3. **Hard gutter floor ≥ 30px** — `--gutter: clamp(30px, 5vw, 4.5rem)`.
4. **One canonical button language** — all `.btn` variants resolve to the same solid sun-orange fill with white text. Only one ghost variant exists, scoped to dark surfaces.
5. **Self-contained preview** — `index.preview.html` has CSS and JS inlined. Verified bytewise against the source.

## Replacing the SVG plate illustrations with real photos

Every `.plate` element is built so a real photo automatically takes over when added:

```html
<div class="plate plate--ridge plate--4x5" data-mark="HENSON GAP">
  <img src="images/henson-launch.jpg" alt="Paraglider launching from Henson Gap">
</div>
```

The `.plate:has(> img)` rule hides the SVG, label, sub-label, and data-mark badge; `object-fit: cover` fills the frame.

## Real-world research grounding

Everything pilot-facing is grounded in real sources:

- **Tater Hill** — actual site near Boone, NC. 5,000′ ASL, west-facing flatslope launch, wind window 230°–340°. Home of the Tater Hill Open.
- **Henson Gap** — actual Tennessee Tree Toppers site. Burnside paragliding launch (grass) + radial ramp for hang gliders.
- **Whitwell** — actual JUSTFLY-SVS flight park in the Sequatchie Valley. Tandems prohibited, P3+ only, SW cross conditions noted.
- **Lookout Mountain Flight Park** — Rising Fawn, GA. NW-facing, 20-mile ridge, concrete radial ramp.
- **USHPA system** — P1/P2/P3/P4/P5 progression accurately described, P2 training duration (10–14 days, $1,750–2,500) matches industry norms (WNC Paragliding's published range).
- **Tandem rules** — age, weight, dress, weather windows match what real schools publish.
- **EN classification + brands** — Ozone Moxie/Alta, Advance Alpha 7, Gin Bolero 7, Niviuk Koyot, Nova Mentor 7 are all real beginner-class wings.
- **SIV** — over-water reserve-toss-optional clinic model matches how schools like Northwest Paragliding, Let Fly Paragliding, and Alpine Cross run them.

## Deploying to GitHub Pages

After pushing to GitHub:

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **`main`**, folder: **`/ (root)`**
4. Save.

The site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Credits

USHPA rating descriptions distilled from [ushpa.org](https://www.ushpa.org/page/ratings-and-skills-introduction). Site data cross-referenced against the Tennessee Tree Toppers ([tennesseetreetoppers.org](https://tennesseetreetoppers.org/)), Lookout Mountain Flight Park ([flylookout.com](https://flylookout.com/)), Fly Tater Hill ([flytaterhill.cloud](https://www.flytaterhill.cloud/)), JUSTFLY-SVS, and WNC Paragliding ([wncparagliding.com](https://wncparagliding.com/)).
