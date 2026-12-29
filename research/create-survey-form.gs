/**
 * Year in the Air: audience survey, version 2 (about 6–7 minutes, 33 questions in 7 sections).
 *
 * Already made the form with version 1? Paste its EDIT link below (Execution log → "Edit the form",
 * the link ending in /edit). Running rebuildSurvey replaces the questions in that same form, so the
 * share link stays the same; answers go to a new, clean responses sheet. Leave it as is to create a brand-new form.
 *
 * Run: choose "rebuildSurvey" in the toolbar → Run → allow access → Execution log shows the links.
 * Questions match research/audience-survey.md.
 */
const EDIT_LINK = 'PASTE_YOUR_EDIT_LINK_HERE';

function rebuildSurvey() {
  const existing = /^https:\/\/docs\.google\.com\/forms\//.test(EDIT_LINK);
  const form = existing ? FormApp.openByUrl(EDIT_LINK) : FormApp.create('Year in the Air: survey');
  form.getItems().forEach(item => form.deleteItem(item));   // start from a clean form
  form.deleteAllResponses();                                 // clears your test answer (delete its row in the sheet too)

  form.setTitle('Year in the Air: help shape a free travel-recap tool');
  form.setDescription(
    "Hi! I'm building Year in the Air, a free tool that turns your flights into a route map, a year-recap Story, " +
    'an animated video and more you can share. This anonymous survey takes about 6 minutes. There are no right answers; ' +
    'skip anything you prefer not to answer. Thank you!');
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setAllowResponseEdits(false);
  form.setConfirmationMessage('Thank you! Try the free tool anytime: https://hopscotchedmaps.github.io/flight-log-2026/make/');

  // helpers
  const one = (title, choices, opts = {}) => {
    const it = form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices).setRequired(opts.req !== false);
    if (opts.other) it.showOtherOption(true);
    if (opts.help) it.setHelpText(opts.help);
    return it;
  };
  const many = (title, choices, opts = {}) => {
    const it = form.addCheckboxItem().setTitle(title).setChoiceValues(choices).setRequired(opts.req !== false);
    if (opts.other) it.showOtherOption(true);
    if (opts.max) it.setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(opts.max).build());
    if (opts.help) it.setHelpText(opts.help);
    return it;
  };
  const scale = (title, lo, hi, loLabel, hiLabel, help) => {
    const it = form.addScaleItem().setTitle(title).setBounds(lo, hi).setLabels(loLabel, hiLabel).setRequired(true);
    if (help) it.setHelpText(help);
  };
  const grid = (title, rows, cols, help) => {
    const it = form.addGridItem().setTitle(title).setRows(rows).setColumns(cols).setRequired(true);
    if (help) it.setHelpText(help);
  };
  const dollars = (title, help) => form.addTextItem().setTitle(title).setHelpText(help)
    .setValidation(FormApp.createTextValidation().requireNumberGreaterThanOrEqualTo(0)
      .setHelpText('Please enter a number, e.g. 2 or 4.99').build()).setRequired(false);
  const section = (title, help) => { const p = form.addPageBreakItem().setTitle(title); if (help) p.setHelpText(help); };
  const open = (title, help) => { const it = form.addParagraphTextItem().setTitle(title).setRequired(false); if (help) it.setHelpText(help); };

  // 1. How you travel
  form.addSectionHeaderItem().setTitle('1 · How you travel');
  one('How many flights did you take in the past 12 months? (count each one-way flight)',
    ['0', '1–2', '3–5', '6–10', '11–20', 'More than 20']);
  one('Were they mostly…', ['Within one country', 'Mostly within one country, some international', 'Mostly international', "I didn't fly"]);
  many('Why do you usually fly? (choose all that apply)',
    ['Visiting family', 'Visiting a partner (long distance)', 'Vacation', 'Work or business trips', 'Study abroad / school',
     'Concerts, festivals, sports or events', 'Moving', 'Touring or performing'], { other: true });
  one('Who do you usually travel with?', ['Alone', 'Partner', 'Family', 'Friends', 'Colleagues or a team', 'It varies a lot']);

  // 2. How you remember trips today
  section('2 · How you remember trips today');
  many('How do you keep track of your trips? (choose all that apply)',
    ['A flight app (e.g. Flighty, TripIt)', 'Google Maps Timeline or a travel-journal app (e.g. Polarsteps)', 'A spreadsheet or notes',
     'Photos on my phone', 'Booking emails, never organized', 'Nothing, I just remember'], { other: true });
  one('Could you list every flight you took last year right now?',
    ['Yes, easily', 'Mostly, with some digging', 'Only roughly', 'No idea']);
  open("What's the most annoying part of remembering or organizing your trips?", 'Optional, a sentence is plenty.');

  // 3. Sharing on social media
  section('3 · Sharing on social media');
  many('Which recaps have you shared or enjoyed? (choose all that apply)',
    ['Music recaps (e.g. Spotify Wrapped)', 'Photo "year in review" or memories', 'Fitness recaps (e.g. Strava)', 'Travel maps or "countries visited"',
     'Year-end photo dumps', 'None of these'], { other: true });
  many('Where do you share the most? (choose all that apply)',
    ['Instagram Stories', 'Instagram posts or carousels', 'TikTok', 'Facebook', 'Threads', 'LINE', 'X', 'WhatsApp or group chats', "I don't share online"]);
  one('How often do you post about travel?', ['After almost every trip', 'A few times a year', 'Once a year (year-end)', 'Rarely or never']);
  many('What makes you share a recap? (choose up to 3)',
    ['It looks beautiful', 'It shows something impressive (miles, countries)', "It's personal or meaningful", "It's funny or surprising",
     'Friends are posting theirs', 'It celebrates someone (partner, family)', 'It takes no effort'], { max: 3 });

  // 4. What you'd make
  section('4 · What you would make', 'Try the free tool first if you like: https://hopscotchedmaps.github.io/flight-log-2026/make/');
  grid('How interested are you in each of these?',
    ['Map of every flight I took', 'Year-recap Story picture', 'Animated story video', 'Phone wallpaper of my routes',
     'Photo dump pinned on a map', 'Travel stats and badges (miles, airports, airlines)', 'Shared map with a partner or friends',
     'Custom keepsake to frame or gift'],
    ['Not interested', 'A little', 'Interested', 'Very interested']);
  one('Which design style appeals most?', ['Americana (license plates, patches)', 'Scrapbook (paper, tape, stamps)', 'Night flight (dark, glowing routes)',
    'Golden hour (warm sunset)', 'Minimal (clean, bold type)'], { help: 'You can preview all five in the free maker.' });
  one('When would you most likely make one?', ['At the end of the year', 'Right after a big trip', 'For an anniversary or birthday', 'When moving or graduating', 'Anytime, for fun']);
  scale('How likely would you be to share what you made?', 0, 10, 'Not likely', 'Very likely');

  // 5. Adding your flights and privacy
  section('5 · Adding your flights');
  one("What's the easiest way for you to add your flights?",
    ['Let an AI find them in my email', 'Upload booking PDFs or screenshots', 'Type them in myself', 'Connect my airline account']);
  scale('How comfortable would you be letting a site read your booking emails?', 1, 5, 'Not at all', 'Very comfortable');
  many('What would make you trust a travel tool with your data? (choose all that apply)',
    ['Nothing is uploaded; it works on my phone', 'A clear privacy policy', 'I can delete everything anytime', 'Recommended by friends',
     'No sign-up needed', 'A well-known company behind it']);

  // 6. Paid extras (future)
  section('6 · Paid extras (in the future)',
    'The tool is free. These questions only help plan optional extras later, for example a pack of 5 premium items (styles, wallpapers, videos or photo dumps).');
  one('Would you pay for optional extras like premium styles or the video?', ['Yes', 'Maybe', "No, I'd only use the free version"]);
  dollars('For a pack of 5 premium items, at what price would it feel so cheap you would doubt the quality?', 'In US dollars. Optional.');
  dollars('At what price would it feel like a good deal?', 'In US dollars. Optional.');
  dollars('At what price would it start to feel expensive, but you might still consider it?', 'In US dollars. Optional.');
  dollars('At what price would it be too expensive to consider?', 'In US dollars. Optional.');
  one('How would you rather pay?', ['Per item (about $1 each)', 'A pack (e.g. 5 items for $5)', 'One-time unlock for the year', 'Monthly subscription', "I wouldn't pay"]);
  many('Would you make one as a gift? (choose all that apply)',
    ['For a partner', 'For a friend', 'For family', 'For a group, team or class', 'No']);
  scale('How likely are you to recommend Year in the Air to a friend?', 0, 10, 'Not likely', 'Very likely');

  // 7. About you
  section('7 · About you', 'Helps me understand who the tool is for. All optional except age.');
  one('Age', ['Under 18', '18–24', '25–34', '35–44', '45–54', '55+']);
  one('Where do you live?', ['US West', 'US Midwest', 'US South', 'US Northeast', 'Canada', 'Asia', 'Europe', 'Latin America'], { other: true, req: false });
  one('What do you do?', ['Student', 'Working professional', 'Creator or freelancer', 'In music or entertainment', 'Retired'], { other: true, req: false });
  one('Are you in a long-distance relationship or often fly to see someone special?', ['Yes', 'No', 'Prefer not to say'], { req: false });
  open("Anything else you'd want Year in the Air to do?");
  form.addTextItem()
    .setTitle('Want early access, or happy to do a 15-minute chat about travel recaps? Leave your email.')
    .setHelpText('Optional. Used only to contact you about Year in the Air. Never sold or shared, and you can ask to be removed anytime.')
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build())
    .setRequired(false);

  // a fresh responses sheet, so the new questions get clean columns (you can delete the old sheet)
  try { form.removeDestination(); } catch (e) {}
  const sheet = SpreadsheetApp.create('Year in the Air: survey responses (v2)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  const sheetUrl = sheet.getUrl();

  Logger.log('Questions: ' + form.getItems().length);
  Logger.log('Share this link: ' + form.getPublishedUrl());
  Logger.log('Edit the form:   ' + form.getEditUrl());
  Logger.log('Responses sheet: ' + sheetUrl);
}
