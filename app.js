/* ==========================================================================
   Solo Desk Kit — storefront app (vanilla JS, no dependencies)

   - Reads products.json and links.json when served over http(s), so the owner
     can edit either file without touching code.
   - Falls back to copies embedded below (between the fallback markers) when
     the page is opened straight from disk via file://, where browsers block
     fetch(). Run "node build-embed.mjs" after editing the JSON while using
     file://, or use verify.mjs to check that the copies still match.
   - Checkout: links.json holds { links: { "<slug>": { "checkoutUrl": "" } } }.
     An empty checkoutUrl never renders a Buy button. Instead the detail view
     shows a "Checkout link not configured yet" state (see checkoutStateFor).
   ========================================================================== */
(function () {
  'use strict';

  /* fallback:start — generated from products.json + links.json by build-embed.mjs */
  const FALLBACK_PRODUCTS = {
    "store": {
      "name": "Planner Shelf",
      "tagline": "Printable planners for home, money and everyday life",
      "currency": "USD",
      "currencySymbol": "$",
      "priceNote": "One-time payment · USD"
    },
    "categories": [
      {
        "id": "printables",
        "label": "Printables"
      }
    ],
    "products": [
      {
        "slug": "travel-planner-pack",
        "title": "Travel Planner Printable Pack",
        "subtitle": "An 8-page printable kit to plan the trip, pack the bag and keep the memories.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 8 pages, US Letter (8.5 × 11 in)",
        "bytes": 156839,
        "cover": "covers/travel-planner-pack.svg",
        "coverAlt": "Travel Planner Printable Pack cover — 8-page printable PDF, $7",
        "accent": "#0369a1",
        "accentSoft": "#e1f1fb",
        "facts": [
          "8 pages",
          "US Letter",
          "56-item packing list",
          "Print at home"
        ],
        "description": [
          "This is the trip-planning kit you print once and fill in by hand: a trip-at-a-glance summary, a seven-day itinerary grid, a 56-item packing list grouped into eight panels, a travel budget, a pre-flight checklist with 30 tasks across five stages, a journal page and an emergency contacts sheet.",
          "Every page is set as a form with room to write, laid out for US Letter paper with fonts embedded so it prints the same on any printer. Print the whole pack for each trip, or just the pages you need — the packing list and budget earn their place on every long weekend."
        ],
        "bestFor": "Anyone who plans trips by hand and wants a tidy, printable record of the details — especially useful for multi-stop holidays and family travel.",
        "includes": [
          "Page 1 — Cover with contents and a how-to-use strip",
          "Page 2 — Trip at a Glance",
          "Page 3 — 7-Day Itinerary",
          "Page 4 — Packing List: 56 items in 8 panels",
          "Page 5 — Travel Budget",
          "Page 6 — Pre-Flight Checklist: 30 tasks in 5 stages",
          "Page 7 — Travel Journal",
          "Page 8 — Emergency Contacts"
        ],
        "deliverables": [
          "../catalog/travel-planner-pack.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Contents at a glance and a short how-to strip."
          },
          {
            "name": "2 · Trip at a Glance",
            "detail": "The essentials of your trip collected on one page."
          },
          {
            "name": "3 · 7-Day Itinerary",
            "detail": "A day-by-day grid for a week of plans."
          },
          {
            "name": "4 · Packing List",
            "detail": "56 items in 8 panels, so nothing gets left on the bed."
          },
          {
            "name": "5 · Travel Budget",
            "detail": "Plan and total what the trip will cost."
          },
          {
            "name": "6 · Pre-Flight Checklist",
            "detail": "30 tasks across 5 stages, from booking to boarding."
          },
          {
            "name": "7 · Travel Journal",
            "detail": "A page for the moments worth remembering."
          },
          {
            "name": "8 · Emergency Contacts",
            "detail": "Key numbers and contacts, all on one sheet."
          }
        ],
        "fileSize": "153 KB"
      },
      {
        "slug": "budget-debt-payoff-pack",
        "title": "Budget & Debt Payoff Planner",
        "subtitle": "An 8-page printable planner for a zero-based budget, a debt payoff plan and a month of spending you can see.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 8 pages, US Letter (8.5 × 11 in)",
        "bytes": 148311,
        "cover": "covers/budget-debt-payoff-pack.svg",
        "coverAlt": "Budget & Debt Payoff Planner cover — 8-page printable PDF, $7",
        "accent": "#166534",
        "accentSoft": "#e2f2e7",
        "facts": [
          "8 pages",
          "US Letter",
          "30-day challenge",
          "Print at home"
        ],
        "description": [
          "A budget only works if you can see it. This 8-page printable pack works one month at a time: give every dollar a job on the zero-based Monthly Budget, list your debts and watch the payoff tally shrink on the Debt Payoff Tracker, then keep the plan visible with a bill calendar and a weekly spending log.",
          "Alongside the core pages you get a 30-Day No-Spend Challenge, a Savings Goals sheet and a Monthly Progress Review to close the loop. Print a fresh set each month, keep it in a binder and let the paper do the reminding."
        ],
        "bestFor": "Anyone paying down debt or building a first real budget who would rather write it down than juggle another app.",
        "includes": [
          "Page 1 — Cover with contents and a four-step start-here strip",
          "Page 2 — Monthly Budget with a zero-based check",
          "Page 3 — Debt Payoff Tracker with a payoff tally",
          "Page 4 — Bill Calendar",
          "Page 5 — Savings Goals",
          "Page 6 — 30-Day No-Spend Challenge",
          "Page 7 — Weekly Spending Log",
          "Page 8 — Monthly Progress Review"
        ],
        "deliverables": [
          "../catalog/budget-debt-payoff-pack.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Contents at a glance and a four-step start-here strip."
          },
          {
            "name": "2 · Monthly Budget",
            "detail": "Plan the month's income and spending, with a zero-based check that every dollar has a job."
          },
          {
            "name": "3 · Debt Payoff Tracker",
            "detail": "List each debt and follow the payoff tally as payments land."
          },
          {
            "name": "4 · Bill Calendar",
            "detail": "Every bill on one calendar, so due dates stop surprising you."
          },
          {
            "name": "5 · Savings Goals",
            "detail": "Name your goals, set targets and track what you have put aside."
          },
          {
            "name": "6 · 30-Day No-Spend Challenge",
            "detail": "A month of small no-spend days to reset your habits."
          },
          {
            "name": "7 · Weekly Spending Log",
            "detail": "Record what you actually spent, week by week."
          },
          {
            "name": "8 · Monthly Progress Review",
            "detail": "Look back at the month, note what worked and set up the next one."
          }
        ],
        "fileSize": "145 KB"
      },
      {
        "slug": "adhd-home-cleaning-pack",
        "title": "ADHD-Friendly Home & Cleaning Hub",
        "subtitle": "A 14-page US Letter printable reset planner — 10-minute resets, room-by-room cards, gentle energy plans and simple trackers, fill in by hand or annotate on a tablet.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 14 pages, US Letter",
        "bytes": 176218,
        "cover": "covers/adhd-home-cleaning-pack.svg",
        "coverAlt": "ADHD-Friendly Home & Cleaning Hub cover — printable PDF, 14 pages, $9",
        "accent": "#4f7a5f",
        "accentSoft": "#e2efe3",
        "facts": [
          "14 pages",
          "US Letter",
          "10-minute resets",
          "Print or annotate"
        ],
        "description": [
          "A calm, practical set of printable tools for days when the house feels loud and starting feels impossible. Each page lowers the bar enough to begin: a 10-minute reset, one room card with an \"if you only do one thing\" fallback, a 5-item declutter rule, or a low-energy plan that still counts.",
          "It is written in short, clear prompts with generous space to write — a daily reset, a weekly reset by room, a 12-week schedule with a streak grid that treats restarts as normal, laundry and dishes rescue pages, and a brain-dump page that ends in one next tiny step. It is not medical advice, diagnosis or therapy."
        ],
        "bestFor": "Adults with ADHD or executive-function challenges, anyone overwhelmed by housework after burnout, illness or a busy season, and coaches, organisers or support workers who want a low-pressure printable tool.",
        "includes": [
          "How to use: the 2-minute reset, body doubling and the timer method",
          "Daily 10-minute reset checklist and weekly reset by room",
          "Monthly deep-clean rotation for all 12 months",
          "12-week rotating cleaning schedule with a monthly habit and streak grid",
          "Six room reset cards: kitchen and bathroom, bedroom and living room, laundry and entryway",
          "Laundry system (three-basket rule, weekly load board) and dishes rescue with 2, 10 and 20-minute options",
          "Declutter page with the 5-item rule, low- vs high-energy day plans, and a brain dump page"
        ],
        "deliverables": [
          "../products-v2/adhd-home-cleaning-pack/ADHD-Friendly-Home-Cleaning-Hub.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Title page in a muted sage, cream and charcoal palette."
          },
          {
            "name": "2 · How to use this pack",
            "detail": "The 2-minute reset, body doubling and the timer method."
          },
          {
            "name": "3 · Daily 10-minute reset",
            "detail": "A short checklist of 10 small tasks."
          },
          {
            "name": "4 · Weekly reset by room",
            "detail": "A gentle weekly pass through each room."
          },
          {
            "name": "5 · Monthly deep-clean rotation",
            "detail": "One focus area for each of the 12 months."
          },
          {
            "name": "6 · 12-week cleaning schedule",
            "detail": "Rotating weekly schedule with a monthly habit and streak grid."
          },
          {
            "name": "7 · Room reset cards: Kitchen & Bathroom",
            "detail": "Each card includes an \"if you only do one thing\" fallback."
          },
          {
            "name": "8 · Room reset cards: Bedroom & Living room",
            "detail": "Two more room cards with the same low-bar format."
          },
          {
            "name": "9 · Room reset cards: Laundry & Entryway",
            "detail": "Two more room cards for the busiest drop zones."
          },
          {
            "name": "10 · Laundry system",
            "detail": "The three-basket rule and a weekly load board."
          },
          {
            "name": "11 · Dishes & kitchen rescue",
            "detail": "2, 10 and 20-minute options for the sink and counters."
          },
          {
            "name": "12 · Declutter page",
            "detail": "The 5-item rule, one small area at a time."
          },
          {
            "name": "13 · Energy day plans",
            "detail": "Low-energy day plan vs high-energy day plan."
          },
          {
            "name": "14 · Brain dump",
            "detail": "Empty your head, then choose one next tiny step."
          }
        ],
        "fileSize": "172 KB"
      },
      {
        "slug": "moving-planner-workbook",
        "title": "Moving Planner Workbook",
        "subtitle": "A 14-page US Letter printable moving binder — 8-week timeline, budget tracker, box log, room-by-room checklists, utilities tracker and first-week plan.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 14 pages, US Letter",
        "bytes": 216573,
        "cover": "covers/moving-planner-workbook.svg",
        "coverAlt": "Moving Planner Workbook cover — printable PDF, 14 pages, $9",
        "accent": "#26385c",
        "accentSoft": "#e1e7f3",
        "facts": [
          "14 pages",
          "US Letter",
          "8-week timeline",
          "Undated"
        ],
        "description": [
          "A move is dozens of small decisions wearing one big label. This workbook turns that list into a clear route: what to do eight weeks out, what to pack this weekend, what to confirm the night before, and how to make the new place feel manageable in the first seven days.",
          "It is a clean, modern printable binder with structured fields, checkboxes and comparison grids: an 8-week timeline with four tasks per week, a budget table with estimate and actual columns, a 20-row box log, eight room packing cards, utilities and address changes, a three-home comparison sheet, rental and landlord tracker, move-day schedule and a day-by-day first-week checklist. It is undated and filled in by hand or with tablet annotation."
        ],
        "bestFor": "Renters, first-time movers and homeowners planning a local or long-distance move — and families, couples, roommates or professional organisers who want one shared place for boxes, costs and tasks.",
        "includes": [
          "8-week moving timeline checklist, working from week 8 down to week 1",
          "Moving budget tracker with estimate, actual, paid and notes columns",
          "Box inventory and labelling log: 20 numbered rows plus a label template",
          "Room-by-room packing checklist with eight room cards",
          "Utilities and address change tracker: 17 rows in three groups",
          "House-hunting comparison sheet for three homes (40-point scoring) and a rental application / landlord tracker",
          "Move-day schedule with bag and final walk-through checklists, plus a first-week in the new home plan"
        ],
        "deliverables": [
          "../products-v2/moving-planner-workbook/Moving-Planner-Workbook.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Title page in deep navy, warm grey and coral."
          },
          {
            "name": "2 · 8-week timeline",
            "detail": "Four clear tasks for each week from week 8 to week 1."
          },
          {
            "name": "3 · Moving budget tracker",
            "detail": "Estimate, actual, paid and notes columns with space for contingency."
          },
          {
            "name": "4 · Box inventory log",
            "detail": "20 numbered rows for number, room, contents, fragile and unpack-first priority, plus a label template."
          },
          {
            "name": "5 · Room-by-room packing",
            "detail": "Eight focused room checklists."
          },
          {
            "name": "6 · Utilities & address changes",
            "detail": "17 rows in three groups for utilities, mail forwarding and address updates."
          },
          {
            "name": "7 · House-hunting comparison",
            "detail": "Compare three homes on the same 40-point scoring sheet."
          },
          {
            "name": "8 · Rental applications & landlords",
            "detail": "Log applications, landlord contacts and questions to ask before you apply."
          },
          {
            "name": "9 · Move-day schedule",
            "detail": "Hour-by-hour plan with a move-day bag and final walk-through checklist."
          },
          {
            "name": "10 · First week in the new home",
            "detail": "Days 1–7 checklist plus a first-night box list."
          },
          {
            "name": "11 · Maintenance & service providers",
            "detail": "Log providers, home essentials and seasonal reminders."
          },
          {
            "name": "12 · Donation & sale log",
            "detail": "Track what leaves the house and what it raised."
          },
          {
            "name": "13 · Contacts & important numbers",
            "detail": "Four groups of contacts plus a new-address strip."
          },
          {
            "name": "14 · Notes & next steps",
            "detail": "Dot-grid page with a \"remember three things\" strip."
          }
        ],
        "fileSize": "211 KB"
      },
      {
        "slug": "meal-planner-grocery-pack",
        "title": "Weekly Meal Planner & Grocery List Pack",
        "subtitle": "An 18-page printable meal planner and grocery list binder — weekly grids, aisle and by-store shopping lists, pantry, freezer and spice checklists, recipe cards, a budget grocery log, lunchbox planner and holiday menu.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 18 pages, US Letter (8.5 × 11 in)",
        "bytes": 210844,
        "cover": "covers/meal-planner-grocery-pack.svg",
        "coverAlt": "Weekly Meal Planner & Grocery List Pack cover — printable PDF, 18 pages, $7",
        "accent": "#5b6b3a",
        "accentSoft": "#eaf0d2",
        "facts": [
          "18 pages",
          "US Letter",
          "7-day plan grids",
          "8 aisle sections"
        ],
        "description": [
          "Deciding what to cook is easier when the week is on paper and the shopping list is already written. The Weekly Meal Planner & Grocery List Pack is an 18-page printable binder that takes you from the weekly plan to the shop to the shelf, with a few pages for the things that quietly drain the food budget — takeaway, wasted leftovers and the “nothing in the cupboard” nights.",
          "Start with the seven-day meal plan, or use the second weekly grid when the week needs prep notes and a make-ahead plan. Write the shopping list by aisle (eight sections) or by store when you shop in more than one place. Pantry, freezer and spice checklists tell you what you already own before you buy it again, four cut-out recipe cards hold the household favourites, and the budget log, takeaway tracker, lunchbox planner, meal-prep day plan and holiday menu cover the rest of the month. One olive accent on a soft off-white background; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Anyone who cooks for a household and is tired of the 5pm “what's for dinner?” question — busy families, couples and shared houses, batch-cookers and meal-preppers, budget-conscious shoppers, and anyone who wants a paper plan on the fridge rather than another app.",
        "includes": [
          "Two weekly meal plan grids — a clean 7-day breakfast, lunch, dinner and snack grid, and a second version with prep notes and a prep-ahead plan",
          "Grocery lists by aisle (eight aisle sections) and by store (two store lists with subtotals, coupons and a before-you-check-out list)",
          "Pantry, freezer and spice-and-staples checklists so you restock only what is running low",
          "Four recipe cards (two per page) with ingredients, method and serves / prep / cook / temp fields",
          "Budget grocery log, monthly meal rotation, takeaway and eating-out tracker",
          "Kids' lunchbox planner, meal-prep day plan and holiday or guest meal plan"
        ],
        "deliverables": [
          "../products-v2/meal-planner-grocery-pack/meal-planner-grocery-pack.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step guide, a “fill these in first” checklist, short how-to notes and the full contents."
          },
          {
            "name": "Weekly meal plan",
            "detail": "7-day breakfast, lunch, dinner and snack grid with notes, meals to repeat, recipes to try and leftovers to use first."
          },
          {
            "name": "Weekly plan with prep notes",
            "detail": "The same 7-day grid plus a prep-notes column, a prep-ahead plan and a “use it up this week” list."
          },
          {
            "name": "Grocery list by aisle",
            "detail": "Eight aisle sections with common items to tick, dotted lines for extras, and an estimated vs actual spend strip."
          },
          {
            "name": "Grocery list by store",
            "detail": "Two store lists with subtotals, coupons and offers, a price memory table and a before-you-check-out checklist."
          },
          {
            "name": "Pantry, freezer & spice checklists",
            "detail": "19-row pantry table, 15-row freezer table with a use-first basket, and tick lists for spices, baking staples and condiments."
          },
          {
            "name": "Recipe cards 01–04",
            "detail": "Four cut-out cards (two per page) with ingredients, method steps 1–8 and a notes / swaps line."
          },
          {
            "name": "What's in my fridge?",
            "detail": "Use-it-up table, shelf check, leftover lunch ideas and a match-it-to-a-meal prompt."
          },
          {
            "name": "Budget, rotation & takeaway",
            "detail": "Monthly grocery budget log, 21-slot meal pool, five-week theme plan and a 12-row takeaway and eating-out tracker."
          },
          {
            "name": "Lunchbox, meal-prep & holiday",
            "detail": "7-day lunchbox grid and idea banks, prep-day timeline with fridge / freezer / lunchbox cards, and a guest menu by course."
          }
        ],
        "fileSize": "206 KB"
      },
      {
        "slug": "home-inventory-records",
        "title": "Home Inventory & Warranty Records Pack",
        "subtitle": "An 18-page printable home inventory binder — reusable room-by-room sheets, a worked example, electronics and valuables, warranties, maintenance, receipts, moving boxes, emergency kit, insurer checklist and annual review.",
        "price": 8,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 18 pages, US Letter (8.5 × 11 in)",
        "bytes": 206204,
        "cover": "covers/home-inventory-records.svg",
        "coverAlt": "Home Inventory & Warranty Records Pack cover — printable PDF, 18 pages, $8",
        "accent": "#3d5a73",
        "accentSoft": "#dbe7f0",
        "facts": [
          "18 pages",
          "US Letter",
          "2 reusable room sheets",
          "Worked example"
        ],
        "description": [
          "Most of us could not say off the top of our heads what model the TV is, when the washing machine was bought, or which folder holds the sofa receipt. The Home Inventory & Warranty Records Pack is an 18-page printable binder that keeps those answers in one calm place — for insurance, for moving, and for the day something breaks while it is still under warranty.",
          "Walk one room at a time with the reusable 16-row room sheet (pages 03 and 04 are identical, so print one per room); a filled-in fictional example on page 05 shows the level of detail to aim for. Then log electronics and valuables, appliances with warranty end dates, maintenance by season, receipts and documents, moving boxes, the emergency kit and the records an insurer usually asks for. The pack deliberately leaves out passwords, PINs and alarm codes — those belong in a password manager or with your insurer, not in a household binder. One slate blue accent on a soft off-white background; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Homeowners and renters who want a clear record of what they own and what is still under warranty — people preparing for (or recovering from) an insurance claim, anyone about to move house, new homeowners setting up a home folder, and anyone who has ever stood in a kitchen at 8am with a broken fridge and no idea where the receipt went.",
        "includes": [
          "Two reusable room-by-room inventory sheets (16 rows, eight columns) plus a filled-in worked example",
          "Electronics and valuables list, and an appliances and warranties log with a “before you claim” checklist",
          "Seasonal home maintenance schedule, receipts and documents folder log, and a 16-row moving box log",
          "Emergency kit checklist, safety equipment register and family escape plan",
          "Records to share with your insurer, annual home review, floor-plan sketch grid, room index and photo log",
          "Warranty claim and repair tracker, service providers and contacts, and a lined notes page"
        ],
        "deliverables": [
          "../products-v2/home-inventory-records/home-inventory-records.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step guide, a “fill these in first” checklist, short how-to notes and the full contents."
          },
          {
            "name": "Room-by-room inventory (×2 sheets)",
            "detail": "Two identical 16-row sheets (item, brand/model, serial no., purchase date, retailer, price, warranty ends, photo/note) — print one per room."
          },
          {
            "name": "Worked example",
            "detail": "A fictional living-room sheet filled in with eight sample rows, plus notes on being specific and photographing the proof."
          },
          {
            "name": "Electronics & valuables",
            "detail": "15-row device table (make and model, serial no., bought/gifted, price, warranty ends, proof, photo synced) with a photo checklist."
          },
          {
            "name": "Appliances & warranties",
            "detail": "12-row appliance table with a “before you claim — have these ready” checklist and service history lines."
          },
          {
            "name": "Home maintenance schedule",
            "detail": "Spring, summer, autumn and winter checklists (eight jobs each, with done/date lines) plus twelve monthly or as-needed jobs."
          },
          {
            "name": "Receipts, moving boxes & room index",
            "detail": "12-row folder log, 16-row moving box log with packing key, and a 13-row room index and photo log with file-naming examples."
          },
          {
            "name": "Emergency kit & safety equipment",
            "detail": "12-row equipment register, family escape plan, 22-item emergency kit checklist and a water, food and battery rotation table."
          },
          {
            "name": "Insurer records, annual review & floor plan",
            "detail": "Policy at a glance, “in the first hour” list, claim checklist in five groups, annual home review and a 12 × 10 floor-plan grid with an 18-slot room key."
          },
          {
            "name": "Warranty claims, contacts & notes",
            "detail": "13-row fault log with status key, 15 service-provider roles plus utilities, a next-steps checklist and a lined notes page."
          }
        ],
        "fileSize": "201 KB"
      },
      {
        "slug": "garden-planner-journal",
        "title": "Garden Planner & Planting Journal",
        "subtitle": "A 16-page printable garden planner and journal — garden overview, a 12 × 8 layout grid, a blank 12-month planting calendar for seven crop groups, and logs for seeds, sowing, watering, pests, harvests, preserving, seasonal tasks, budget, seed saving and next season.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 16 pages, US Letter (8.5 × 11 in)",
        "bytes": 154183,
        "cover": "covers/garden-planner-journal.svg",
        "coverAlt": "Garden Planner & Planting Journal cover — printable PDF, 16 pages, $7",
        "accent": "#3f6b3a",
        "accentSoft": "#e2efe0",
        "facts": [
          "16 pages",
          "US Letter",
          "12-month planting calendar",
          "12 × 8 layout grid",
          "32 seasonal tasks"
        ],
        "description": [
          "The Garden Planner & Planting Journal is a 16-page printable pack for planning a growing season and keeping a useful record of what actually happened in the garden. It opens with the big picture — your space, beds, sun, water and frost dates — then gives each part of the season its own page: seeds, sowing, watering, pests and weather, harvests, preserving, seasonal jobs, spending, seed saving, a season review and next season’s plan.",
          "The planting calendar is a blank 12-month grid for seven common crop groups — salad leaves, radish and beets, carrots, peas and beans, tomatoes, peppers and chillies and herbs — each with sowing, transplanting and harvesting rows to shade for your own climate and frost dates. A 12 × 8 layout grid sketches beds, paths, pots and doors, and the reusable log pages cover a 16-row seed inventory, a 15-row sowing log, a weekly watering tracker, a pest and weather log, a 16-row harvest log, a preserving log, 32 seasonal tasks, a budget and receipts log, a seed-saving log and a wish list. One deep green accent with Georgia headings on warm off-white pages; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Home gardeners, allotment and community gardeners, and anyone growing in raised beds or containers who wants a calm paper record instead of scattered notes and seed packets — first-season growers who want a clear structure to follow, and experienced gardeners who like to compare varieties, timing and harvests from one year to the next. The planting calendar is blank and anchored to your own frost dates, so the journal is not tied to a particular country, hardiness zone or growing region.",
        "includes": [
          "16 pages covering the full growing season, from first plan to final notes",
          "Blank 12-month planting calendar for seven crop groups, built around your own frost dates",
          "12 × 8 layout grid for sketching beds, paths, pots and doors, with a key and sun, shade and water notes",
          "16-row seed inventory, 15-row sowing log, 12-row weekly watering tracker and pest, disease and weather log",
          "16-row harvest log, 14-row preserving and storage log, 14-row budget and receipts log, seed-saving log and wish list",
          "32 seasonal tasks across spring, summer, autumn and winter cards, plus a season review and next-season rotation plan",
          "Reusable log pages — print extra copies of any sheet whenever you need more rows"
        ],
        "deliverables": [
          "../products-v2/garden-planner-journal/garden-planner-journal.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step getting-started guide, a “fill these in first” checklist, four short notes on using the journal and the full contents."
          },
          {
            "name": "Garden overview & layout grid",
            "detail": "Hardiness zone or climate, average last and first frost dates, seven bed and zone lines, season goals and a before-you-plant checklist, plus a 12 × 8 grid for sketching beds, paths, pots and doors with a key."
          },
          {
            "name": "Planting calendar",
            "detail": "A blank 12-month grid for seven crop groups (salad leaves, radish & beets, carrots, peas & beans, tomatoes, peppers & chillies, herbs) with sowing, transplanting and harvesting rows."
          },
          {
            "name": "Seed & plant inventory",
            "detail": "A 16-row table for variety, type, source, year, sow-by date, quantity, germination and notes, with seed storage reminders."
          },
          {
            "name": "Sowing & transplant log",
            "detail": "A 15-row log for date, variety, bed, rows or pots, germination date and percentage, moved-out date and notes."
          },
          {
            "name": "Watering & feeding tracker",
            "detail": "A 12-row weekly log with day cells, feed and notes columns, a six-code watering key and next-week prompts."
          },
          {
            "name": "Pest, disease & weather log",
            "detail": "A 12-row log for date, crop or plant, problem or weather, signs seen, action taken and follow-up, with watch-for notes and a weather-events section."
          },
          {
            "name": "Harvest & preserving logs",
            "detail": "A 16-row harvest table with a season tally, and a 14-row preserving and storage log with a method key and storage reminders."
          },
          {
            "name": "Seasonal tasks, budget & seed saving",
            "detail": "32 seasonal jobs across four cards plus four of your own, a 14-row spending and receipts log with a budget check, and a nine-row seed-saving log with a ten-row wish list."
          },
          {
            "name": "Season review & next-season plan",
            "detail": "What worked, what to change, top three lessons, a four-bed rotation plan, top five crops for next season, a seed-order reminder and dates to remember."
          }
        ],
        "fileSize": "151 KB"
      },
      {
        "slug": "reading-journal-book-tracker",
        "title": "Reading Journal & Book Tracker",
        "subtitle": "A 14-page printable reading journal and book tracker — reading goals, a 17-row books read log, currently reading and to-be-read list, reusable review pages, quotes keeper, series and author tracker, genre BINGO, library loans, recommendations, book club notes and next reads.",
        "price": 5,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 14 pages, US Letter (8.5 × 11 in)",
        "bytes": 182000,
        "cover": "covers/reading-journal-book-tracker.svg",
        "coverAlt": "Reading Journal & Book Tracker cover — printable PDF, 14 pages, $5",
        "accent": "#1f6a73",
        "accentSoft": "#dff1f2",
        "facts": [
          "14 pages",
          "US Letter",
          "2 reusable review pages",
          "25-square genre BINGO",
          "17-row books log"
        ],
        "description": [
          "Most of what you read slips away within a month. The Reading Journal & Book Tracker is a 14-page printable journal for keeping the parts you want to stay: what you read, what you thought of it, the lines worth remembering, and the titles you keep meaning to pick up next. It is calm, undated and quick to fill in — a title, a rating and one sentence is a complete entry — so the journal takes a minute after you close a book, not an evening at a desk.",
          "Start with a reading goal and a twelve-month year at a glance, log every finished book on the 17-row books read log, keep cards for the three books you are reading now and a to-be-read list beside it, then reach for a review page whenever a book deserves a proper write-up. Pages 06 and 07 are the same reusable review layout, made to be printed again for every book you want to remember. A quotes keeper, series and author tracker and a 25-square genre BINGO card follow — then library loans, who recommended what, a book club page and a final shortlist with reading resolutions. One deep teal accent with dark serif headings on a soft pale aqua background; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Anyone who reads for pleasure and wants a record of it: keen readers who finish dozens of books a year and lose track of what they thought of each one, readers who want to remember the lines that stayed with them, people working through a long series or an author’s backlist, book club members, library borrowers with several loans on the go, and anyone setting a reading goal for the first time.",
        "includes": [
          "14 pages: reading goals and year at a glance, a 17-row books read log, currently reading cards and a 12-row to-be-read list",
          "Two reusable book review pages (pages 06 and 07) — about the book, what you loved and didn’t, favourite quotes and who you’d recommend it to",
          "Quotes and passages keeper with six cards per page, a series and author tracker and a 25-square genre BINGO card",
          "Library and borrow tracker with due dates and renewals, and a recommend, lend and borrow list",
          "Book club notes page and a notes and next reads page with reading resolutions",
          "Undated pages that work for any year — print the review, quotes and book club pages again as often as you need"
        ],
        "deliverables": [
          "../products-v2/reading-journal-book-tracker/reading-journal-book-tracker.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Title, three-line introduction, a five-step reading thread (read, log, review, rate, share), and a how-to-use page with a “fill these in first” checklist and the full contents."
          },
          {
            "name": "Reading goals & year at a glance",
            "detail": "Year, books and pages to read, minutes a day, a “my reading goal” card, five reading challenge lines and a 12-month table with favourite book and notes."
          },
          {
            "name": "Books read log",
            "detail": "17 numbered rows for title, author, genre, format, started, finished, pages and rating, with a “reading in numbers” summary strip."
          },
          {
            "name": "Currently reading & to-be-read",
            "detail": "Three current read cards with ten-segment progress bars and a 12-row TBR list with genre or mood, why you want to read it and where from."
          },
          {
            "name": "Book review (×2 reusable pages)",
            "detail": "Pages 06 and 07 are the same layout: book card, five-dot rating, spoiler-free summary, what you loved and didn’t, three quote lines with page numbers and who to recommend it to."
          },
          {
            "name": "Quotes & passages keeper",
            "detail": "Six quote cards per page (book and author, four writing lines, page number, why you kept it)."
          },
          {
            "name": "Series & author tracker",
            "detail": "A seven-row series table, a six-row authors-to-explore table and cards for series to start and authors who were not for you."
          },
          {
            "name": "Genre reading challenge",
            "detail": "A 25-square BINGO grid of genres and prompts with tick boxes, how-to-play notes and lines for books to fill the squares."
          },
          {
            "name": "Library, lend & borrow",
            "detail": "An 11-row library loan table with due dates and renewals, holds lines, and lists of recommendations given, books lent out and books borrowed."
          },
          {
            "name": "Book club, notes & next reads",
            "detail": "Group details, a book-club pick card with questions and takeaways, a five-line next-reads shortlist and reading resolutions."
          }
        ],
        "fileSize": "178 KB"
      }
    ]
  };
  const FALLBACK_LINKS = {
    "note": "Each product's checkout URL (Stripe-hosted payment link). Checkout is live: after payment Stripe shows the download link and ZIP password on its confirmation page and in the receipt email. Opened over http(s), the site reads this file directly; build-embed.mjs copies it into app.js for file:// use.",
    "links": {
      "travel-planner-pack": {
        "checkoutUrl": "https://buy.stripe.com/6oU00k2N3bfv39a1RC3ZK06"
      },
      "budget-debt-payoff-pack": {
        "checkoutUrl": "https://buy.stripe.com/3cI28sgDT1EV9xyeEo3ZK07"
      },
      "adhd-home-cleaning-pack": {
        "checkoutUrl": "https://buy.stripe.com/7sY00kcnDabr4decwg3ZK0a"
      },
      "moving-planner-workbook": {
        "checkoutUrl": "https://buy.stripe.com/4gMbJ2cnDerH4de53O3ZK0b"
      },
      "meal-planner-grocery-pack": {
        "checkoutUrl": "https://buy.stripe.com/00w00k5Zf97n7pqao83ZK0n"
      },
      "home-inventory-records": {
        "checkoutUrl": "https://buy.stripe.com/9B64gA0EVabraBCbsc3ZK0o"
      },
      "garden-planner-journal": {
        "checkoutUrl": "https://buy.stripe.com/bJe3cw3R7cjzfVW9k43ZK0q"
      },
      "reading-journal-book-tracker": {
        "checkoutUrl": "https://buy.stripe.com/3cI9AUbjz4R7256bsc3ZK0t"
      }
    }
  };
  /* fallback:end */

  var EMBEDDED_FALLBACK = true;

  var ICON = {
    arrowRight: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3.5 10h12m0 0-4.6-4.6M15.5 10l-4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowLeft: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M16.5 10h-12m0 0 4.6-4.6M4.5 10l4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3 8.4 6.4 11.6 13 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 3.5l9 9m0-9-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path d="M8 2.1 14.4 13.2H1.6L8 2.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 6.3v3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".95" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  var state = {
    store: { name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' },
    categories: [],
    products: [],
    bySlug: {},
    linksDoc: null,
    filter: 'all',
    sources: { products: 'embedded', links: 'embedded' },
    activeSlug: null
  };

  var els = {};

  /* ------------------------------ Small helpers ----------------------------- */

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(value, fallback) {
    return (typeof value === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(value.trim())) ? value.trim() : fallback;
  }

  function price(amount) {
    var symbol = (state.store && state.store.currencySymbol) || '$';
    var n = Number(amount);
    if (!isFinite(n)) return symbol + '0';
    var text = Math.abs(n % 1) < 0.005 ? n.toFixed(0) : n.toFixed(2);
    return (n < 0 ? '-' : '') + symbol + text;
  }

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isValidProductsDoc(doc) {
    if (!isObject(doc) || !Array.isArray(doc.products) || doc.products.length === 0) return false;
    if (!isObject(doc.store) || !Array.isArray(doc.categories)) return false;
    return doc.products.every(function (p) {
      return isObject(p) && typeof p.slug === 'string' && p.slug.length > 0 && typeof p.title === 'string' &&
        typeof p.price === 'number' && Array.isArray(p.includes) && Array.isArray(p.deliverables);
    });
  }

  function isValidLinksDoc(doc) {
    return isObject(doc) && isObject(doc.links);
  }

  function categoryLabel(id) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === id) return state.categories[i].label;
    }
    return id;
  }

  /* ------------------------------- Data loading ----------------------------- */

  async function loadData() {
    var productsDoc = FALLBACK_PRODUCTS;
    var linksDoc = FALLBACK_LINKS;
    var sources = { products: 'embedded copy', links: 'embedded copy' };

    // Over http(s) the JSON files are the source of truth, so edits go live on reload.
    // Over file:// browsers refuse fetch() for local files, so the embedded copies are used.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        var pRes = await fetch('products.json', { cache: 'no-store' });
        if (pRes.ok) {
          var pJson = await pRes.json();
          if (isValidProductsDoc(pJson)) { productsDoc = pJson; sources.products = 'products.json'; }
          else console.warn('[storefront] products.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read products.json — using the embedded copy.', err);
      }
      try {
        var lRes = await fetch('links.json', { cache: 'no-store' });
        if (lRes.ok) {
          var lJson = await lRes.json();
          if (isValidLinksDoc(lJson)) { linksDoc = lJson; sources.links = 'links.json'; }
          else console.warn('[storefront] links.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read links.json — using the embedded copy.', err);
      }
    }
    return { productsDoc: productsDoc, linksDoc: linksDoc, sources: sources };
  }

  function applyData(data) {
    var doc = data.productsDoc;
    state.store = Object.assign({ name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' }, doc.store);
    state.categories = Array.isArray(doc.categories) ? doc.categories : [];
    state.products = doc.products.slice();
    state.bySlug = {};
    state.products.forEach(function (p) { state.bySlug[p.slug] = p; });
    state.linksDoc = data.linksDoc;
    state.sources = data.sources;
  }

  /* -------------------------------- Checkout -------------------------------- */

  // Returns { configured, href, reason }. Only absolute http(s) URLs are ever used as an href.
  function checkoutStateFor(slug) {
    var doc = state.linksDoc;
    var links = (doc && doc.links) || {};
    var entry = links[slug];
    var raw = '';
    if (isObject(entry) && typeof entry.checkoutUrl === 'string') raw = entry.checkoutUrl.trim();
    else if (typeof entry === 'string') raw = entry.trim();

    if (!raw) return { configured: false, href: '', reason: 'empty' };

    var href = '';
    if (/^https?:\/\//i.test(raw)) {
      try {
        var parsed = new URL(raw);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') href = parsed.href;
      } catch (err) { href = ''; }
    }
    if (!href) {
      console.warn('[storefront] checkoutUrl for "' + slug + '" is not an http(s) URL — showing the not-configured state instead.');
      return { configured: false, href: '', reason: 'invalid' };
    }
    return { configured: true, href: href, reason: 'ok' };
  }

  /* --------------------------------- Render --------------------------------- */

  function renderFilters() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var chips = [{ id: 'all', label: 'All products', count: singles.length }];
    state.categories.forEach(function (cat) {
      if (cat.id === 'bundle') return;
      var count = singles.filter(function (p) { return p.category === cat.id; }).length;
      if (count > 0) chips.push({ id: cat.id, label: cat.label, count: count });
    });
    els.filters.innerHTML = chips.map(function (chip) {
      return '<button type="button" class="chip" data-filter="' + escapeHTML(chip.id) + '" aria-pressed="' + (chip.id === state.filter ? 'true' : 'false') + '">' +
        escapeHTML(chip.label) + ' <span class="chip__count" aria-hidden="true">' + chip.count + '</span></button>';
    }).join('');
  }

  function cardHTML(p) {
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var href = '#product/' + encodeURIComponent(p.slug);
    return '<article class="card" data-slug="' + escapeHTML(p.slug) + '" data-category="' + escapeHTML(p.category) + '" style="--accent:' + accent + ';--accent-soft:' + soft + '">' +
      '<div class="card__media" data-fallback="' + escapeHTML(p.title) + '">' +
        '<img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" loading="lazy" decoding="async">' +
        '<span class="card__tag">' + escapeHTML(categoryLabel(p.category)) + '</span>' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__title">' + escapeHTML(p.title) + '</h3>' +
        '<p class="card__sub">' + escapeHTML(p.subtitle) + '</p>' +
        '<div class="card__foot">' +
          '<div>' +
            '<p class="card__price">' + escapeHTML(price(p.price)) + ' <small>' + escapeHTML(state.store.currency) + '</small></p>' +
            '<span class="card__format">' + escapeHTML(p.format) + '</span>' +
          '</div>' +
          '<span class="card__go" aria-hidden="true">View ' + ICON.arrowRight + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="card__hit" href="' + href + '" aria-label="View details for ' + escapeHTML(p.title) + ', ' + escapeHTML(price(p.price)) + '"></a>' +
    '</article>';
  }

  function renderGrid() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    if (singles.length === 0) {
      els.grid.innerHTML = '';
      els['grid-fallback'].hidden = false;
      els['grid-fallback'].textContent = 'No products found. Add products to products.json to see them here.';
      return;
    }
    els['grid-fallback'].hidden = true;
    els.grid.innerHTML = singles.map(cardHTML).join('');
  }

  function applyFilter(filterId, announce) {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var known = filterId === 'all' || singles.some(function (p) { return p.category === filterId; });
    state.filter = known ? filterId : 'all';

    Array.prototype.forEach.call(els.filters.querySelectorAll('.chip'), function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === state.filter ? 'true' : 'false');
    });

    var shown = 0;
    Array.prototype.forEach.call(els.grid.querySelectorAll('.card'), function (card) {
      var match = state.filter === 'all' || card.getAttribute('data-category') === state.filter;
      card.hidden = !match;
      if (match) shown++;
    });

    var text;
    if (state.filter === 'all') text = 'Showing all ' + shown + ' products';
    else text = 'Showing ' + shown + ' of ' + singles.length + ' products in ' + categoryLabel(state.filter);
    els.results.innerHTML = '<strong>' + escapeHTML(text) + '</strong>';
    if (announce) els.results.setAttribute('data-announce', String(Date.now()));
  }

  function renderBundle() {
    var bundle = state.products.filter(function (p) { return p.isBundle; })[0];
    if (!bundle || !Array.isArray(bundle.includesSlugs)) { els['bundle-list'].innerHTML = ''; return; }
    els['bundle-list'].innerHTML = bundle.includesSlugs.map(function (slug) {
      var p = state.bySlug[slug];
      if (!p) return '';
      return '<li class="bundle__item"><a href="#product/' + encodeURIComponent(p.slug) + '">' + ICON.check +
        '<span class="bundle__item-name">' + escapeHTML(p.title) + '</span>' +
        '<span class="bundle__item-price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function renderFooter() {
    var list = els['footer-products'] && els['footer-products'].querySelector('ul');
    if (!list) return;
    list.innerHTML = state.products.map(function (p) {
      return '<li><a href="#product/' + encodeURIComponent(p.slug) + '">' + escapeHTML(p.title) +
        ' <span class="footer__price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function pendingStateHTML() {
    return '<div class="checkout-pending" role="status" data-checkout-state="pending">' +
      '<span class="checkout-pending__icon" aria-hidden="true">' + ICON.warn + '</span>' +
      '<div><strong>Checkout link not configured yet</strong>' +
      '<span>This product is not available to purchase yet, so no payment can be taken. Please check back soon.</span></div>' +
    '</div>';
  }

  function buyAreaHTML(p, checkout) {
    if (checkout.configured) {
      return '<a class="btn btn--dark btn--lg btn--block" data-buy data-slug="' + escapeHTML(p.slug) + '" href="' + escapeHTML(checkout.href) + '" target="_blank" rel="noopener noreferrer">Buy now — ' + escapeHTML(price(p.price)) + ' ' + ICON.arrowRight + '</a>';
    }
    return pendingStateHTML();
  }

  function modalHTML(p) {
    var isBundle = !!p.isBundle;
    var checkout = checkoutStateFor(p.slug);
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var wasPrice = (typeof p.compareAt === 'number' && p.compareAt > p.price) ? p.compareAt : null;
    var save = wasPrice ? wasPrice - p.price : 0;
    var savePct = wasPrice ? Math.round((save / wasPrice) * 100) : 0;
    var bundle = state.products.filter(function (x) { return x.isBundle; })[0];

    var html = '';

    html += '<div class="modal__bar">' +
      '<p class="modal__crumb">Solo Desk Kit <span aria-hidden="true">/</span> <span>' + escapeHTML(isBundle ? 'Bundle' : categoryLabel(p.category)) + '</span></p>' +
      '<button type="button" class="modal__close" data-close aria-label="Close product details">' + ICON.close + '<span>Close</span><kbd>Esc</kbd></button>' +
    '</div>';

    html += '<div class="modal__grid">';

    /* ---------- Left column: cover, file facts, deliverables, contents ---------- */
    html += '<div class="modal__aside">';
    html += '<figure class="modal__cover" data-fallback="' + escapeHTML(p.title) + '"><img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" decoding="async"></figure>';

    html += '<section aria-labelledby="modal-files-title">' +
      '<h3 class="modal__block-title" id="modal-files-title">File details</h3>' +
      '<dl class="filefacts">' +
        '<div><dt>Format</dt><dd>' + escapeHTML(p.formatLong || p.format) + '</dd></div>' +
        '<div><dt>File size</dt><dd>' + escapeHTML(p.fileSize || '') + '</dd></div>' +
        '<div><dt>' + (isBundle ? 'Files in bundle' : 'Deliverable') + '</dt><dd>' + p.deliverables.length + (p.deliverables.length === 1 ? ' file' : ' files') + '</dd></div>' +
        '<div><dt>Delivery</dt><dd>Digital download</dd></div>' +
      '</dl>' +
    '</section>';

    html += '<section aria-labelledby="modal-paths-title">' +
      '<h3 class="modal__block-title" id="modal-paths-title">' + (isBundle ? 'Deliverable paths (all 7 files)' : 'Deliverable path') + '</h3>' +
      '<ul class="pathlist">' + p.deliverables.map(function (path, index) {
        var badge = p.deliverables.length > 1 ? '<span class="pathlist__badge" aria-hidden="true">' + (index + 1) + '</span>' : '';
        return '<li>' + badge + '<code>' + escapeHTML(path) + '</code></li>';
      }).join('') + '</ul>' +
      '<p class="pathnote">File location relative to the storefront folder (' + escapeHTML(state.store.name) + '/).</p>' +
    '</section>';

    if (p.contentsLabel && Array.isArray(p.contents) && p.contents.length > 0) {
      html += '<section aria-labelledby="modal-contents-title">' +
        '<h3 class="modal__block-title" id="modal-contents-title">' + escapeHTML(p.contentsLabel) + '</h3>' +
        '<ul class="contentslist">' + p.contents.map(function (item) {
          return '<li><strong>' + escapeHTML(item.name) + '</strong><span>' + escapeHTML(item.detail) + '</span></li>';
        }).join('') + '</ul>' +
      '</section>';
    }
    html += '</div>';

    /* ---------- Right column: title, description, included, buy box ---------- */
    html += '<div class="modal__main">';

    html += '<div class="modal__kicker">' +
      (p.badge ? '<span class="pill pill--amber">' + escapeHTML(p.badge) + '</span>' : '') +
      '<span class="pill pill--accent">' + escapeHTML(isBundle ? 'All 7 products' : categoryLabel(p.category)) + '</span>' +
      '<span class="pill">' + escapeHTML(p.format) + '</span>' +
    '</div>';

    html += '<h2 class="modal__title" id="modal-title">' + escapeHTML(p.title) + '</h2>';
    html += '<p class="modal__lede">' + escapeHTML(p.subtitle) + '</p>';

    html += '<div class="modal__desc">' + (p.description || []).map(function (para) { return '<p>' + escapeHTML(para) + '</p>'; }).join('') + '</div>';

    if (Array.isArray(p.facts) && p.facts.length > 0) {
      html += '<ul class="factrow" aria-label="At a glance">' + p.facts.map(function (fact) { return '<li class="fact">' + escapeHTML(fact) + '</li>'; }).join('') + '</ul>';
    }

    if (p.bestFor) {
      html += '<p class="bestfor"><strong>Who it is for</strong>' + escapeHTML(p.bestFor) + '</p>';
    }

    html += '<section class="modal__section" aria-labelledby="modal-includes-title">' +
      '<h3 class="modal__h3" id="modal-includes-title">What is included</h3>' +
      '<ul class="checklist">' + (p.includes || []).map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('') + '</ul>' +
    '</section>';

    if (isBundle && Array.isArray(p.includesSlugs) && p.includesSlugs.length > 0) {
      html += '<section class="modal__section" aria-labelledby="modal-routine-title">' +
        '<h3 class="modal__h3" id="modal-routine-title">Open any product in the bundle</h3>' +
        '<div class="routine">' + p.includesSlugs.map(function (slug) {
          var item = state.bySlug[slug];
          if (!item) return '';
          return '<a href="#product/' + encodeURIComponent(item.slug) + '" data-switch-product="' + escapeHTML(item.slug) + '">' +
            '<img src="' + escapeHTML(item.cover) + '" alt="" width="1280" height="720" loading="lazy" decoding="async">' +
            '<span><b>' + escapeHTML(item.title) + '</b><small>' + escapeHTML(item.format) + ' · ' + escapeHTML(price(item.price)) + '</small></span></a>';
        }).join('') + '</div>' +
      '</section>';
    }

    if (p.licenseNote) {
      html += '<p class="bestfor"><strong>Licence</strong>' + escapeHTML(p.licenseNote.replace(/^Licence:\s*/i, '')) + '</p>';
    }

    /* Buy box */
    html += '<div class="buybox" data-buybox data-slug="' + escapeHTML(p.slug) + '">';
    html += '<div class="buybox__row">' +
      '<p class="buybox__price"><strong>' + escapeHTML(price(p.price)) + '</strong>' +
        (wasPrice ? '<span class="was">Separately <s>' + escapeHTML(price(wasPrice)) + '</s></span>' : '') +
      '</p>' +
      (wasPrice ? '<span class="buybox__save">Save ' + escapeHTML(price(save)) + ' · ' + savePct + '%</span>' : '') +
    '</div>';
    html += '<div data-buy-area>' + buyAreaHTML(p, checkout) + '</div>';
    if (checkout.configured) {
      html += '<p class="buybox__note">Checkout opens in a new tab and is handled by the payment provider. One-time payment in ' + escapeHTML(state.store.currency) + '.</p>' +
        '<ul class="buybox__trust" role="list"><li>Instant digital download</li><li>One-time payment</li><li>No subscription</li></ul>';
    } else {
      html += '<p class="buybox__note">One-time payment in ' + escapeHTML(state.store.currency) + ' when available. No subscription.</p>';
    }
    if (!isBundle && bundle) {
      html += '<p class="buybox__link" style="margin-top:14px">Or get this and the other six products in the ' +
        '<button type="button" class="buybox__inline-link" data-open-bundle="' + escapeHTML(bundle.slug) + '">Everything Bundle — ' + escapeHTML(price(bundle.price)) + '</button>.</p>';
    }
    html += '</div>';

    html += '</div>'; /* /modal__main */
    html += '</div>'; /* /modal__grid */
    return html;
  }

  function renderModal(slug) {
    var p = state.bySlug[slug];
    if (!p) return false;
    state.activeSlug = slug;
    els['modal-panel'].innerHTML = modalHTML(p);
    els['modal-panel'].setAttribute('style', '--accent:' + safeColor(p.accent, '#141714') + ';--accent-soft:' + safeColor(p.accentSoft, '#ece8de'));
    els.dialog.setAttribute('aria-label', p.title + ' — product details');
    return true;
  }

  /* --------------------------- Modal open / close --------------------------- */

  function slugFromHash(hash) {
    var match = /^#product\/([^/?#]+)\/?$/.exec(hash || '');
    if (!match) return null;
    var slug = match[1];
    try { slug = decodeURIComponent(slug); } catch (err) { /* keep raw */ }
    return Object.prototype.hasOwnProperty.call(state.bySlug, slug) ? slug : null;
  }

  function writeHash(hash) {
    try {
      history.pushState(null, '', hash);
    } catch (err) {
      location.hash = hash; /* older file:// environments */
    }
  }

  function clearHash() {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (err) {
      location.hash = '';
    }
  }

  function openProduct(slug, options) {
    options = options || {};
    var p = state.bySlug[slug];
    if (!p || !els.dialog) return;

    var wasOpen = els.dialog.open;
    if (!renderModal(slug)) return;

    if (!els.dialog.open) {
      if (typeof els.dialog.showModal === 'function') els.dialog.showModal();
      else els.dialog.setAttribute('open', '');
      document.documentElement.classList.add('modal-open');
    }
    if (options.pushHistory !== false) writeHash('#product/' + encodeURIComponent(slug));

    if (wasOpen) {
      var closeBtn = els.dialog.querySelector('[data-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    els.dialog.scrollTop = 0;
  }

  function closeModal() {
    if (!els.dialog.open) return;
    if (typeof els.dialog.close === 'function') els.dialog.close();
    else { els.dialog.removeAttribute('open'); onDialogClosed(); }
  }

  function onDialogClosed() {
    state.activeSlug = null;
    document.documentElement.classList.remove('modal-open');
    if (slugFromHash(location.hash) !== null) clearHash();
  }

  function routeFromHash() {
    var slug = slugFromHash(location.hash);
    if (slug) {
      if (!els.dialog.open || state.activeSlug !== slug) openProduct(slug, { pushHistory: false });
    } else if (els.dialog.open) {
      closeModal();
    }
  }

  /* ------------------------------ Event wiring ------------------------------ */

  /* ---------- Cover image fallback: keeps cards tidy if a cover file fails to load ---------- */
  function markCoverMissing(img) {
    if (!img || img.tagName !== 'IMG' || img.getAttribute('data-missing') === 'true') return;
    if (!img.closest('.card__media, .modal__cover, .bundle__cover, .hero__shot')) return;
    img.setAttribute('data-missing', 'true');
    img.style.display = 'none';
    var holder = img.parentElement;
    if (holder && holder.matches('.card__media, .modal__cover, .bundle__cover')) {
      holder.classList.add('is-missing');
      if (!holder.getAttribute('data-fallback')) holder.setAttribute('data-fallback', img.getAttribute('alt') || 'Cover image');
    }
  }

  function scanBrokenCovers() {
    Array.prototype.forEach.call(document.images, function (img) {
      if (img.getAttribute('loading') === 'lazy') return;
      if (img.complete && img.naturalWidth === 0 && (img.getAttribute('src') || '').length > 0) markCoverMissing(img);
    });
  }

  document.addEventListener('error', function (ev) { markCoverMissing(ev.target); }, true);

  function wireEvents() {
    // Category filter chips (rendered by renderFilters, so delegate on the container).
    els.filters.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('.chip') : null;
      if (!chip) return;
      applyFilter(chip.getAttribute('data-filter'), true);
    });

    // Header shadow once the page scrolls.
    var onScroll = function () {
      els.header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Modal: close button, bundle shortcut, clicking the backdrop, native cancel (Esc).
    els.dialog.addEventListener('click', function (event) {
      var target = event.target;
      if (target.closest && target.closest('[data-close]')) { closeModal(); return; }
      var bundleBtn = target.closest ? target.closest('[data-open-bundle]') : null;
      if (bundleBtn) { openProduct(bundleBtn.getAttribute('data-open-bundle')); return; }
      if (target === els.dialog) closeModal(); // backdrop click (content sits inside .modal__panel)
    });
    els.dialog.addEventListener('close', onDialogClosed);
    els.dialog.addEventListener('cancel', function () {
      // Native Esc handling closes the dialog; the 'close' event then clears the hash.
    });

    // Back / forward buttons and in-page #product/<slug> links.
    window.addEventListener('hashchange', routeFromHash);
    window.addEventListener('popstate', routeFromHash);
  }

  /* ---------------------------------- Boot ---------------------------------- */

  async function init() {
    els.header = document.getElementById('site-header');
    els.filters = document.getElementById('filters');
    els.results = document.getElementById('results');
    els.grid = document.getElementById('product-grid');
    els['grid-fallback'] = document.getElementById('grid-fallback');
    els['bundle-list'] = document.getElementById('bundle-list');
    els['footer-products'] = document.getElementById('footer-products');
    els.dialog = document.getElementById('product-dialog');
    els['modal-panel'] = document.getElementById('modal-panel');

    if (!els.grid || !els.filters || !els.results || !els.dialog) return;

    wireEvents();
    scanBrokenCovers();

    var data = await loadData();
    applyData(data);
    EMBEDDED_FALLBACK = data.sources.products === 'embedded copy' && data.sources.links === 'embedded copy';

    renderFilters();
    renderGrid();
    applyFilter('all', false);
    renderBundle();
    renderFooter();
    routeFromHash();

    document.documentElement.setAttribute('data-store-ready', 'true');
    document.documentElement.setAttribute('data-products-source', data.sources.products);
    document.documentElement.setAttribute('data-links-source', data.sources.links);

    // Small read-only handle for debugging and automated checks.
    window.__storefront = {
      get sources() { return Object.assign({}, state.sources); },
      get products() { return state.products; },
      get filter() { return state.filter; },
      get activeSlug() { return state.activeSlug; },
      checkoutStateFor: checkoutStateFor,
      openProduct: openProduct,
      closeModal: closeModal
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
