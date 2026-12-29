# Year in the Air: audience survey (version 2)

> **Version 2 (current):** about 6–7 minutes, 33 questions in 7 sections, built by `create-survey-form.gs` (`rebuildSurvey`). It adds travel patterns, current habits and pain points, recap-sharing triggers, a feature-interest grid, style and timing preferences, trust and privacy, a four-question price-sensitivity check (Van Westendorp) for a 5-item pack, NPS, and an optional interview opt-in. The question list below is version 1; the script is the source of truth for version 2.

A short, anonymous survey to learn who wants a flight map / year recap / photo dump, how they'd share it, and what they'd pay for later. Nothing is sold through it, so running it doesn't involve earning income.

- **Tool:** Google Forms (free, anyone can answer, results go to a Google Sheet).
- **Create it in one run:** see `create-survey-form.gs` and the steps at the bottom.
- **Live product to link in the survey:** https://hopscotchedmaps.github.io/flight-log-2026/make/
- **Who to send it to:** Instagram and TikTok followers, friends who travel, long-distance couples, study-abroad and MBA classmates, travel communities (follow each group's rules).
- **Goal:** about 100 answers before deciding on paid features.

---

## Intro (form description)

Hi! I'm building **Year in the Air**, a free tool that turns your flights into a route map, a year-recap Story and an animated video you can share. This anonymous survey takes about 3 minutes and helps me decide what to build next. Thank you!

## Section 1: How you travel

1. **How many flights did you take in the past 12 months?** (choose one)
   0 · 1–2 · 3–5 · 6–10 · 11–20 · More than 20
2. **Why do you usually fly?** (choose all that apply)
   Visiting family · Visiting a partner (long distance) · Vacation · Work · Study abroad / school · Concerts, sports or events · Moving · Other
3. **Do you keep a record of your trips?** (choose one)
   A flight app (e.g. Flighty, TripIt) · A spreadsheet or notes · Only my photos · Booking emails, I never organize them · No record

## Section 2: Sharing

4. **Have you ever posted a "year in review" (music, photos, fitness, etc.)?** (choose one)
   Yes, every year · Once or twice · Never, but I like seeing others' · Never, not my thing
5. **Where do you share the most?** (choose all that apply)
   Instagram Stories · Instagram posts · TikTok · Facebook · Threads · LINE · X · WhatsApp or group chats · I don't share online
6. **Which of these would you most like to make?** (choose up to 3)
   A map of every flight I took · A year-recap Story picture · An animated story video · A phone wallpaper of my routes · A photo dump placed on a map · Travel stats (miles, airports, airlines)
7. **Try it first (optional):** https://hopscotchedmaps.github.io/flight-log-2026/make/
   **How likely would you be to share what you made?** (scale 0–10)

## Section 3: Adding your flights

8. **What's the easiest way for you to add your flights?** (choose one)
   Let an AI find them in my email · Upload booking PDFs or screenshots · Type them in myself · Connect my airline account
9. **How comfortable would you be letting a site read your booking emails?** (scale 1–5: Not at all → Very)

## Section 4: Paid extras (in the future)

The tool is free. These questions are only to plan possible extras later.

10. **Would you pay for extras like premium styles or the video?** (choose one)
    Yes · Maybe · No, I'd only use the free version
11. **What feels fair for one premium item (a style, wallpaper or video)?** (choose one)
    $0, it should be free · $0.99 · $1.99 · $2.99 · $4.99 or more
12. **How would you rather pay?** (choose one)
    Per item · A pack (e.g. 5 items for $5) · One-time unlock for the year · Monthly subscription · I wouldn't pay
13. **Would you make one as a gift?** (choose all that apply)
    For a partner · For a friend · For family · For a group or team · No

## Section 5: About you

14. **Age** (choose one): Under 18 · 18–24 · 25–34 · 35–44 · 45–54 · 55+
15. **Where do you live?** (choose one): US West · US Midwest · US South · US Northeast · Canada · Asia · Europe · Other
16. **What do you do?** (choose one): Student · Working professional · Creator or freelancer · Musician or in music · Other
17. **Anything you'd want it to do?** (optional, paragraph)
18. **Want early access to new features? Leave your email.** (optional, short answer)
    Note under the question: "Optional. Used only to tell you about Year in the Air. Never sold or shared, and you can ask to be removed anytime."

---

## What to look for in the answers

| Question | What it tells you |
|---|---|
| 1, 2 | Who flies enough to care: frequent flyers, long-distance couples, students |
| 4, 5, 7 | Whether they'd share, and on which platforms to market first |
| 6 | Which product to build next (photo dump? wallpaper? video?) |
| 8, 9 | Whether the AI-email import is worth the effort |
| 10–13 | Future pricing: confirms or rejects "$1 per item, packs of 5" |
| 14–16 | Your core audience, for marketing and for an MBA case study |
| v2: price questions | Van Westendorp: plot the four price answers; where "too cheap" and "too expensive" cross shows the acceptable price range for a 5-item pack |
| v2: interest grid | Rank features by the share of "Interested" + "Very interested" to pick what to build next |
| v2: NPS | Recommend score: % of 9–10 minus % of 0–6 |

Filter answers by question 1 ("6–10" and up) to see what your most active travelers want.

## Privacy note

- Keep the form anonymous: in Google Forms settings, leave **Collect email addresses** off; question 18 is the only optional contact field.
- Only you (and anyone you add) can see responses.
- Don't share individual answers publicly; report totals only.

## Create the form in one run

1. Go to **script.google.com** while signed in to your Google account, click **New project**.
2. Delete the sample code, paste in everything from `create-survey-form.gs`, and click **Save**.
3. Click **Run** (function `createSurvey`). Google asks you to authorize the script to create a form and a sheet in your account; allow it.
4. Open **Execution log**: it prints the **link to share** and the **link to edit**.
5. In the form, tap **Send → link** to copy the short link, and post it on Instagram/TikTok with a sample of your own recap.
