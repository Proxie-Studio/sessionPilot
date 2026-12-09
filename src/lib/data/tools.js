// Tools section content (brief SP-WEB-TOOLS-01, 7 Dec 2026).
//
// Every tool page renders the same eight blocks from this data (see ToolPage.svelte).
// Cards and FAQ entries are [title, text] / [question, answer] pairs.
//
// quotes: real customer quotes only, as { q, who, role, avatar? }; the testimonials block
// appears once a tool has at least one. `askFor` lists who to ask.
// hero / img: product screenshots in static/assets. Without one, the page draws an icon visual.

export const GROUPS = [
  { key: 'team', name: 'Team', line: 'Plan, clock and pay your team.' },
  { key: 'service', name: 'Service', line: 'Take every order and every payment.' },
  { key: 'guests', name: 'Guests', line: 'Bring guests in, and bring them back.' },
  { key: 'back', name: 'Back office', line: 'Stock, connections and hardware.' }
];

export const TOOLS = [
  /* ───────────────────────── Team ───────────────────────── */
  {
    slug: 'scheduling',
    group: 'team',
    name: 'Scheduling',
    label: 'Session Pilot Scheduling',
    menu: 'Make the rooster in minutes with AI.',
    h1: 'Restaurant scheduling software that builds your *rooster* for you.',
    sub: 'Tell Session Pilot what you need in plain words and get a ready rooster for every department.',
    hero: 'home/plan-shift.png',
    stories: [
      { t: 'Plan the week in minutes.', d: 'Type “two cooks every evening, three servers on Saturday” and AI scheduling builds the rooster. Adjust a shift with one tap and publish it to the team.', img: 'bLMUV72joObbCT3yZB0PLBmyV8.png' },
      { t: 'One rooster, every department.', d: 'Kitchen, floor and bar each get their own plan, in one view for the manager.', img: '6Q9imchKfUM61yVT3syZBNAFhU.png' }
    ],
    cards: [
      ['AI scheduling', 'Describe the week in your own words; Session Pilot drafts the rooster.'],
      ['Departments', 'Plan kitchen, floor and bar separately, see them together.'],
      ['Staff imported', 'Employees come in from Nmbrs, so nobody is set up by hand.'],
      ['Publish to the app', 'The team sees new and changed shifts on their phone.'],
      ['Availability and swaps', 'Staff add availability and swap shifts in the app.'],
      ['Labor cost in view', 'See what the rooster costs before you publish it.']
    ],
    quotes: [],
    askFor: 'Gallipos (Apeldoorn, departments), Zorba Street Food (Zaio), Bella Ciao Amsterdam (Amir)',
    faq: [
      ['How fast can we switch from Eitje, Shiftbase or L1NDA?', 'There is little to retype. Employees come in from Nmbrs, and AI scheduling drafts your first rooster from a plain description of your week. Book a demo and we will walk you through the switch.'],
      // €4 is the price stated on /pos; /pricing shows different plans. Keep the two in line.
      ['What does it cost per employee?', 'Scheduling is €4 per employee per month.'],
      ['Does it work for more than one location?', 'Yes. Add each branch with its own departments, and see every location from one account.'],
      ['Does it connect to Nmbrs?', 'Yes. Employees are imported from Nmbrs, and worked hours sync back for payroll.']
    ],
    related: ['time-clock', 'payroll', 'pos', 'reservations']
  },
  {
    slug: 'time-clock',
    group: 'team',
    name: 'Time clock',
    label: 'Session Pilot Time clock',
    menu: 'Clock in and out with a QR code that can’t be faked.',
    h1: 'Clock-in app for restaurants with a QR code that *can’t be shared.*',
    sub: 'Staff clock in and out on their phone. Hours flow straight into timesheets.',
    hero: 'S2xkP4y1y0CWBmwndn01fzLwQf0.png',
    stories: [
      { t: 'Fair hours, no buddy punching.', d: 'The QR code changes every 15 seconds, and each account allows one login at a time, so staff can only clock in for themselves.', img: 'home/manage-location.png' },
      { t: 'Timesheets that fill themselves.', d: 'Clocked hours sit next to the planned rooster and export for payroll.' }
    ],
    cards: [
      ['Rotating QR', 'A new code every 15 seconds, shown in the app.'],
      ['One login per account', 'No shared accounts, no clocking in for a colleague.'],
      ['Planned vs. worked', 'Compare clocked hours with the rooster per shift.'],
      ['Timesheet export', 'Send hours to payroll in one file.'],
      ['Breaks', 'Staff log breaks in the same flow.'],
      ['Clock-in only plan', 'Teams that plan elsewhere can use just the time clock.']
    ],
    quotes: [],
    askFor: 'Tío Bigotes Nederland (Den Haag), the Umeå restaurants (ROOH, Little Asia, Saffron, Sushi Time, Little India)',
    faq: [
      ['Do staff need their own phone?', 'QR clock-in uses the staff member’s own phone. A branch can switch to PIN check-in instead.'],
      ['Can I use only the time clock?', 'Yes. The clock-in only plan is for teams that plan their rooster somewhere else.'],
      ['How are hours exported?', 'Export the attendance report as one file for payroll, or let hours sync to Nmbrs.']
    ],
    related: ['scheduling', 'payroll', 'team', 'pos']
  },
  {
    slug: 'team',
    group: 'team',
    name: 'Team chat and tasks',
    label: 'Session Pilot Team',
    menu: 'Chat, announcements, tasks and checklists in one app.',
    h1: 'Team chat, tasks and checklists for *restaurant staff.*',
    sub: 'Replace the WhatsApp group with one place for shifts, messages and opening and closing checklists.',
    stories: [
      { t: 'Everyone on the same page.', d: 'Announcements reach the whole team, or one department, in the same app they use for shifts.' },
      { t: 'Opening and closing, done right.', d: 'Checklists and tasks show who did what, and when.' }
    ],
    cards: [
      ['Team chat', 'Message colleagues without sharing private numbers.'],
      ['Announcements', 'Post to everyone or one department.'],
      ['Checklists', 'Opening, closing and cleaning lists per shift.'],
      ['Tasks', 'Assign a job, set a deadline, see when it’s done.'],
      ['Read status', 'See who has read an announcement.'],
      ['Languages', 'The app in Dutch and English.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Is chat included in the price?', 'Team chat is part of the Session Pilot app. See the pricing page for what each plan includes.'],
      ['Can managers see private messages?', 'Book a demo and we will show you exactly who can see what in team chat.']
    ],
    related: ['scheduling', 'time-clock', 'payroll', 'pos']
  },
  {
    slug: 'payroll',
    group: 'team',
    name: 'Payroll and contracts',
    label: 'Session Pilot Payroll',
    menu: 'Payslips, contracts and payroll export without the paperwork.',
    h1: 'Payslips, employment contracts and payroll export *for horeca.*',
    sub: 'From the hours your team clocked to payslips and contracts, without retyping anything.',
    stories: [
      { t: 'Hours to payslip.', d: 'Worked hours from the time clock go into payroll; payslips are an add-on to your plan.' },
      { t: 'Contracts in minutes.', d: 'The contract maker builds employment contracts from the employee’s details.' }
    ],
    cards: [
      ['Payslips', 'Generate payslips from clocked hours (add-on).'],
      ['Contract maker', 'Employment contracts from a template (add-on).'],
      ['Nmbrs integration', 'Employees and hours sync with Nmbrs.'],
      ['Timesheet export', 'Hours in one file for your accountant.'],
      ['Payroll tax filing', 'Filing with the Belastingdienst.'],
      ['Employee records', 'Contracts and details stored per employee.']
    ],
    quotes: [],
    askFor: '’t Frietjes (team of 50, Nmbrs integration)',
    faq: [
      ['Do I still need an accountant?', 'Session Pilot prepares payslips, contracts and hour exports. Talk to us about which parts of payroll you want to keep with your accountant.'],
      ['What do the add-ons cost?', 'Payslips and the contract maker are add-ons to your plan. Book a demo and we will give you the price for your team size.']
    ],
    related: ['time-clock', 'scheduling', 'integrations', 'team']
  },

  /* ───────────────────────── Service ───────────────────────── */
  {
    slug: 'pos',
    group: 'service',
    name: 'Point of Sale',
    label: 'Session Pilot POS',
    menu: 'A browser-based POS that runs on the devices you have.',
    h1: 'A restaurant POS that runs *in your browser.*',
    sub: 'Take orders on the counter, on a handheld or at a kiosk, connected to your kitchen, your payments and your rooster.',
    stories: [
      { t: 'Works on the devices you have.', d: 'The POS is web-based, so it runs on Sunmi devices, tablets and handhelds without installing software.' },
      { t: 'Sales and staff in one system.', d: 'Because the POS and scheduling share one platform, you see revenue next to labor cost.' }
    ],
    cards: [
      ['Browser-based', 'Nothing to install; open it and sell.'],
      ['Three languages', 'English, Dutch and Arabic for your team.'],
      ['Sunmi ready', 'Listed on the Sunmi App Store.'],
      ['Receipt printing', 'Print customer and kitchen receipts.'],
      ['Loyalty built in', 'Guests collect points at the counter.'],
      ['Connected to scheduling', 'Revenue and labor cost side by side.']
    ],
    quotes: [],
    askFor: 'ROOH, Little Asia, Little Indian (Umeå, sold as Norrone)',
    faq: [
      ['Does it work offline?', 'Tell us about your venue’s connection when you book a demo, and we will show you how the POS handles it.'],
      ['Which devices can I use?', 'Anything with a modern browser: Sunmi devices, tablets, handhelds, and Windows or Sunmi kiosks.'],
      ['Is there a fee per transaction?', 'Session Pilot never takes a percentage of your sales. Card payments are processed by our payment partner at a published rate, and that cost goes to the processor, not to us.'],
      ['What does it cost per device?', 'A flat €150 per machine per month. See the POS page for everything that’s included.']
    ],
    related: ['kitchendisplay', 'payments', 'kiosk', 'scheduling']
  },
  {
    slug: 'kitchendisplay',
    group: 'service',
    name: 'Kitchen Display',
    label: 'Session Pilot KDS',
    menu: 'Every order on the kitchen screen, from every channel.',
    h1: 'A kitchen display system for *every order channel.*',
    sub: 'Counter, kiosk and delivery orders land on one kitchen screen, in the order they need cooking.',
    stories: [
      { t: 'No more lost tickets.', d: 'Every order reaches the kitchen the moment it is placed.' },
      { t: 'Paper when you want it.', d: 'Run the screen, print tickets, or both.' }
    ],
    cards: [
      ['All channels', 'POS, kiosk, Thuisbezorgd and Uber Eats on one screen.'],
      ['Order status', 'Mark orders in progress and ready.'],
      ['Ticket printing', 'Print tickets for the line when needed.'],
      ['Modifiers and notes', 'Extras and allergy notes shown on the ticket.'],
      ['Stations', 'Split orders by kitchen and bar.'],
      ['Timers', 'See how long each order has waited.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['What screen do I need?', 'Tell us about your kitchen and we will advise on the right screen. We also supply KDS screens.'],
      ['Can I use KDS without your POS?', 'The kitchen display shows orders from the Session Pilot POS, the kiosk and delivery apps, so it is built to run together with the POS.']
    ],
    related: ['pos', 'kiosk', 'delivery', 'hardware']
  },
  {
    slug: 'kiosk',
    group: 'service',
    name: 'Self-order kiosk',
    label: 'Session Pilot Kiosk',
    menu: 'Guests order and pay themselves. Your team cooks.',
    h1: 'Self-order kiosks for *restaurants and takeaways.*',
    sub: 'Guests order and pay themselves; orders go straight to the kitchen.',
    stories: [
      { t: 'More orders at peak time.', d: 'Queues move while staff cook instead of taking orders.' },
      { t: 'Locked and safe.', d: 'The kiosk runs in a locked mode, so guests can’t close the app or reach the device.' }
    ],
    cards: [
      ['Locked kiosk mode', 'Guests can’t leave the ordering screen.'],
      ['Windows and Sunmi', 'Runs on Windows kiosks and Sunmi devices.'],
      ['Pay at the kiosk', 'Card payments built in.'],
      ['Straight to KDS', 'Orders appear in the kitchen instantly.'],
      ['Your existing hardware', 'Use the kiosks you already own.'],
      ['Upsells', 'Suggest extras and drinks.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Can I keep my current kiosks?', 'Yes. Session Pilot runs on Windows kiosks and Sunmi devices, so the kiosks you already own usually work.'],
      ['How long does setup take?', 'It depends on your menu and your hardware. Book a demo and we will plan the setup with you.']
    ],
    related: ['pos', 'kitchendisplay', 'payments', 'hardware']
  },
  {
    slug: 'payments',
    group: 'service',
    name: 'Payments',
    label: 'Session Pilot Payments',
    menu: 'Card, Tap to Pay and terminals, connected to every sale.',
    h1: 'Card payments connected to *every sale.*',
    sub: 'Terminals, handhelds and Tap to Pay on a phone, through a licensed payment partner.',
    stories: [
      { t: 'The amount is always right.', d: 'The POS sends the bill to the terminal, so nobody types an amount.' },
      { t: 'Start with a phone.', d: 'Small shops and barbers can take cards with Tap to Pay, no terminal needed.' }
    ],
    cards: [
      ['Tap to Pay', 'Accept cards on a phone.'],
      ['Terminals', 'Countertop and handheld terminals.'],
      // Brief task 04: name the partner (Worldline or Mollie) here and in the FAQ once decided.
      ['Licensed partner', 'Payments processed by a licensed payment partner.'],
      ['Synced to POS', 'Every payment matched to its order.'],
      ['Split bills', 'Split by item or by person.'],
      ['Tips', 'Tips on the terminal.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Who processes my payments?', 'A licensed payment partner processes every card payment.'],
      ['Are there transaction fees?', 'The payment partner charges a published per-transaction rate. Session Pilot never takes a percentage of your sales.'],
      ['How fast is payout?', 'Payouts follow the payment partner’s schedule. Book a demo and we will go through it with you.']
    ],
    related: ['pos', 'kiosk', 'digitalreceipts', 'hardware']
  },
  {
    slug: 'delivery',
    group: 'service',
    name: 'Delivery orders',
    label: 'Session Pilot Delivery',
    menu: 'Thuisbezorgd and Uber Eats orders straight into your POS.',
    h1: 'Thuisbezorgd and Uber Eats orders *in your POS.*',
    sub: 'Stop retyping delivery orders. They arrive in the POS and on the kitchen screen by themselves.',
    stories: [
      { t: 'One tablet instead of three.', d: 'Every platform’s orders in one list.' },
      { t: 'Fewer mistakes.', d: 'No retyping means no wrong items.' }
    ],
    cards: [
      ['Thuisbezorgd', 'Orders arrive in the POS automatically.'],
      ['Uber Eats', 'Orders arrive in the POS automatically.'],
      ['Straight to KDS', 'The kitchen sees delivery orders with the rest.'],
      ['One report', 'Delivery sales in the same daily overview.'],
      ['Menu sync', 'Update items once for every platform.'],
      ['Pause', 'Pause delivery during a rush.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Do I need a Thuisbezorgd or Uber Eats account?', 'Yes. Orders come from your own accounts on those platforms; Session Pilot brings them into your POS and onto the kitchen screen.'],
      ['Is this included in the POS price?', 'Book a demo and we will tell you what is included for your venue.']
    ],
    related: ['pos', 'kitchendisplay', 'ai-phone', 'integrations']
  },

  /* ───────────────────────── Guests ───────────────────────── */
  {
    slug: 'reservations',
    group: 'guests',
    name: 'Reservations',
    label: 'Session Pilot Reservations',
    menu: 'Take bookings online and see them next to your rooster.',
    h1: 'A restaurant reservation system connected to *your rooster.*',
    sub: 'Take bookings online and plan the right number of staff for the covers you expect.',
    stories: [
      { t: 'Bookings 24/7.', d: 'Guests book from your website or by phone, through the AI phone assistant.' },
      { t: 'Staff for the covers you have.', d: 'Reservations sit next to the rooster, so a busy Friday gets enough people.' }
    ],
    cards: [
      ['Booking widget', 'Take reservations on your own website.'],
      ['Table plan', 'See tables and covers per service.'],
      ['Booked by phone', 'The AI phone assistant adds bookings for you.'],
      ['Guest notes', 'Allergies and requests on every booking.'],
      ['Confirmations', 'Automatic confirmation messages.'],
      ['Sold as a package', 'Reservations, POS and scheduling in one plan.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Can I move my bookings from my current system?', 'Tell us which system you use now, and we will look at moving your bookings over with you.'],
      ['Is it included in the package?', 'Reservations is sold as a package with the POS and scheduling, in one plan.']
    ],
    related: ['ai-phone', 'scheduling', 'pos', 'loyalty']
  },
  {
    slug: 'ai-phone',
    group: 'guests',
    name: 'AI phone assistant',
    label: 'Session Pilot AI Calling',
    menu: 'Never miss a call, order or reservation again.',
    h1: 'An AI phone assistant that answers *every call* to your restaurant.',
    sub: 'It takes phone orders and reservations while your team is busy with guests.',
    stories: [
      { t: 'No more missed calls in a rush.', d: 'Every call is answered, even at 19:30 on a Saturday.' },
      { t: 'Orders and bookings, straight into the system.', d: 'What the caller asks for lands in the POS or the reservation list.' }
    ],
    cards: [
      ['Always answers', 'Picks up every call, day and night.'],
      ['Phone orders', 'Takes takeaway orders by phone.'],
      ['Reservations', 'Books tables while the guest is on the line.'],
      ['Your answers', 'Opening hours, menu and directions from your info.'],
      ['Languages', 'Answers in Dutch, English and Swedish.'],
      ['Hand over to staff', 'Passes a call to a person when needed.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Does it sound like a robot?', 'Hear it for yourself: book a demo and we will let you call it.'],
      ['Can I keep my phone number?', 'Book a demo and we will walk you through how calls to your number reach the assistant.'],
      ['What does it cost per month?', 'Book a demo and we will give you the price for your venue.']
    ],
    related: ['reservations', 'pos', 'delivery', 'scheduling']
  },
  {
    slug: 'loyalty',
    group: 'guests',
    name: 'Loyalty',
    label: 'Session Pilot Loyalty',
    menu: 'Points that bring regulars back, built into the POS.',
    h1: 'A restaurant loyalty program *built into your POS.*',
    sub: 'Guests collect points with every order; you see who your regulars are.',
    stories: [
      { t: 'No cards, no extra app for you.', d: 'Points are added at checkout in the same POS.' },
      { t: 'Bring regulars back.', d: 'Rewards give guests a reason to return.' }
    ],
    cards: [
      ['Points per order', 'Earned automatically at checkout.'],
      ['Rewards', 'Set your own rewards.'],
      ['Kiosk and counter', 'Collect points at both.'],
      ['Guest overview', 'See visits and spend per guest.'],
      ['Part of the POS', 'No separate loyalty system to run.'],
      ['Multiple locations', 'Points work in every branch.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Do guests need an app?', 'Guests collect points automatically at checkout in the POS. Book a demo to see it from the guest’s side.'],
      ['What does it cost on top of the POS?', 'Loyalty is built into the POS, so there is no separate system to run. Book a demo for the price for your venue.']
    ],
    related: ['pos', 'kiosk', 'digitalreceipts', 'reservations']
  },
  {
    slug: 'digitalreceipts',
    group: 'guests',
    name: 'Digital receipts',
    label: 'Session Pilot Receipts',
    menu: 'Receipts guests tap to their phone. No paper.',
    h1: 'Digital receipts for *restaurants and shops.*',
    sub: 'Guests tap their phone to get the receipt. Less paper, and a way to reach them again.',
    stories: [
      { t: 'Tap and done.', d: 'The receipt goes to the guest’s phone in a second.' },
      { t: 'A receipt that works for you.', d: 'Add your logo, a review link or an offer.' }
    ],
    cards: [
      ['Tap to receive', 'Guest taps the phone; the receipt arrives.'],
      ['No paper', 'Save on rolls and printers.'],
      ['Your branding', 'Logo and colours on every receipt.'],
      ['Review link', 'Ask for a Google review on the receipt.'],
      ['Works with the POS', 'Created from every sale.'],
      ['Copy for the guest', 'Guests keep it for expenses.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Do guests need an app?', 'The guest taps their phone at the counter to receive the receipt. Book a demo to try it yourself.'],
      ['Is a digital receipt valid for expenses?', 'Guests keep the digital receipt as their copy for expense claims.']
    ],
    related: ['pos', 'payments', 'loyalty', 'kiosk']
  },

  /* ───────────────────────── Back office ───────────────────────── */
  {
    slug: 'inventory',
    group: 'back',
    name: 'Inventory',
    label: 'Session Pilot Inventory',
    menu: 'Track stock and cut food waste.',
    h1: 'Kitchen inventory software that *cuts food waste.*',
    sub: 'Know what is in stock, what is running out and what gets thrown away.',
    stories: [
      { t: 'Stock you can trust.', d: 'Count from your phone and see expected against counted.' },
      { t: 'Waste you can see.', d: 'Track what is thrown away and why, so you order less of it.' }
    ],
    cards: [
      ['Stock counts', 'Count on a phone during or after service.'],
      ['Waste log', 'Record what is thrown away.'],
      ['Linked to sales', 'Stock goes down with every sale.'],
      ['Reorder list', 'See what to order before you run out.'],
      ['Recipes', 'Ingredients per dish.'],
      ['Suppliers', 'Log deliveries per supplier.']
    ],
    quotes: [],
    askFor: '',
    faq: [
      ['Do I have to count everything?', 'Book a demo and we will show you how stock counts work for a kitchen like yours.'],
      ['Does it work with my POS?', 'Yes. With the Session Pilot POS, stock goes down with every sale.']
    ],
    related: ['pos', 'kitchendisplay', 'scheduling', 'integrations']
  },
  {
    // Not in the brief's page copy (it skips from Inventory to Hardware). Drafted from the
    // facts stated elsewhere in the brief.
    slug: 'integrations',
    group: 'back',
    name: 'Integrations',
    label: 'Session Pilot Integrations',
    menu: 'Connects to Nmbrs, delivery apps and your payment provider.',
    h1: 'Restaurant software that connects to *the tools you already use.*',
    sub: 'Nmbrs for your team, Thuisbezorgd and Uber Eats for delivery, and your payment provider for every sale.',
    stories: [
      { t: 'Staff data without retyping.', d: 'Employees come in from Nmbrs, and the hours they work go back for payroll.' },
      { t: 'Delivery orders in one place.', d: 'Thuisbezorgd and Uber Eats orders arrive in the POS and on the kitchen screen by themselves.' }
    ],
    cardsTitle: 'Connected to the tools *you already use.*',
    cards: [
      ['Nmbrs', 'Employees and hours sync with Nmbrs.'],
      ['Thuisbezorgd', 'Orders arrive in the POS automatically.'],
      ['Uber Eats', 'Orders arrive in the POS automatically.'],
      // Brief task 04: name the partner (Worldline or Mollie) once decided.
      ['Payment partner', 'Card payments matched to every order.'],
      ['Sunmi', 'The POS is listed on the Sunmi App Store.'],
      ['Timesheet export', 'Hours in one file for your accountant.']
    ],
    quotes: [],
    askFor: '’t Frietjes (Nmbrs integration)',
    faq: [
      ['Which tools does Session Pilot connect to?', 'Nmbrs for employees and hours, Thuisbezorgd and Uber Eats for delivery orders, and our payment partner for card payments.'],
      ['Is my tool missing?', 'Tell us which tools you use. Book a demo and we will show you how Session Pilot fits in.']
    ],
    related: ['payroll', 'delivery', 'payments', 'hardware']
  },
  {
    slug: 'hardware',
    group: 'back',
    name: 'Hardware',
    label: 'Session Pilot Hardware',
    menu: 'Kiosks, handhelds, terminals and printers that work out of the box.',
    h1: 'Kiosks, handhelds, terminals and printers *for your restaurant.*',
    sub: 'Hardware that works with Session Pilot out of the box, or keep what you have.',
    stories: [{ t: 'Keep your devices.', d: 'The POS runs in a browser, so existing tablets and kiosks often work.' }],
    cardsEyebrow: 'What we supply',
    cardsTitle: 'Hardware that works *out of the box.*',
    // Pricing: show "from €X excl. VAT" per category only once prices are agreed.
    cards: [
      ['Kiosks', 'Sunmi and Windows kiosks.'],
      ['Handhelds', 'Sunmi handhelds for table-side ordering.'],
      ['Payment terminals', 'Countertop and handheld terminals from our payment partner.'],
      ['Printers', 'Receipt and kitchen printers.'],
      ['Screens', 'KDS screens.']
    ],
    quotes: [],
    askFor: '',
    faq: [['Can I use the devices I already have?', 'Often, yes. The POS runs in a browser, so existing tablets and kiosks usually work. Tell us what you have and we will check.']],
    related: ['pos', 'kiosk', 'payments', 'kitchendisplay']
  }
];

export const toolBySlug = Object.fromEntries(TOOLS.map((t) => [t.slug, t]));
export const toolsIn = (group) => TOOLS.filter((t) => t.group === group);
export const groupOf = (tool) => GROUPS.find((g) => g.key === tool.group);
