/* EN / KA language switch.
   English lives in the HTML (SEO, no-JS). Georgian is swapped in by matching each
   text node's English text against KA below, so the markup needs no keys.
   The hero headline and the About paragraph have hand-built Georgian variants in
   the HTML (.only-ka), because their per-letter / per-word spans can't be
   translated piece by piece. The JelPOS interface study (.screen) stays English. */
(function () {
  'use strict';
  var KA = {
    /* page chrome */
    'Skip to selected work': 'რჩეულ ნამუშევრებზე გადასვლა',
    'Sheet 01 — K. Jeladze — Tbilisi': 'ფურცელი 01 — კ. ჯელაძე — თბილისი',
    'Kakha Jeladze': 'კახა ჯელაძე',
    'Sheet': 'ფურცელი',
    'Work': 'ნამუშევრები', 'About': 'ჩემს შესახებ', 'Approach': 'მიდგომა', 'Contact': 'კონტაქტი',
    'Primary': 'მთავარი ნავიგაცია', 'Site menu': 'საიტის მენიუ', 'Language': 'ენა',
    'Tbilisi —': 'თბილისი —',
    'Menu': 'მენიუ', 'Close': 'დახურვა',
    '(opens in a new tab)': '(იხსნება ახალ ჩანართში)',

    /* custom cursor labels */
    'Top': 'ზემოთ', 'Scroll': 'სქროლი', 'Open': 'გახსნა', 'Visit': 'გადასვლა', 'Filter': 'ფილტრი', 'Copy': 'კოპირება', 'Write': 'მომწერეთ',

    /* sheet names (header) */
    'Load-bearing software': 'დატვირთვაზე გათვლილი პროგრამული უზრუნველყოფა',
    'Index': 'სარჩევი', 'Interests': 'ინტერესები',

    /* 01 hero */
    'Sheet 01 / 08': 'ფურცელი 01 / 08',
    'Kakha Jeladze — independent software developer & SaaS founder. Publishing as Kalusoft.': 'კახა ჯელაძე — დამოუკიდებელი დეველოპერი და SaaS-ის დამფუძნებელი. ვმუშაობ Kalusoft-ის ბრენდით.',
    'Tbilisi, Georgia': 'თბილისი, საქართველო',
    'local, GMT+4': 'ადგილობრივი დროით, GMT+4',
    'Idea → production · one person': 'იდეა → გაშვება · ერთი ადამიანი',
    'Load-bearing software.': 'დატვირთვაზე გათვლილი პროგრამული უზრუნველყოფა.',
    'Independent software developer and SaaS founder in Tbilisi. I build the products a business leans its whole day on, and I take them from the first sketch to the server they run on.': 'დამოუკიდებელი დეველოპერი და SaaS-ის დამფუძნებელი თბილისიდან. ვქმნი პროდუქტებს, რომლებსაც ბიზნესი მთელი სამუშაო დღე ეყრდნობა, და პირველი ესკიზიდან იმ სერვერამდე მიმყავს, რომელზეც ისინი მუშაობს.',
    'Scroll to add load': 'ჩამოსქროლე დატვირთვის დასამატებლად',
    'Diagram of a simply supported beam bending under a point load, with its bending-moment diagram below.': 'ორსაყრდენიანი კოჭის სქემა, რომელიც შეყურსული ძალის ქვეშ იღუნება; ქვემოთ — მღუნავი მომენტის ეპიურა.',
    'Fig. 1 — Simply supported beam.': 'ნახ. 1 — ორსაყრდენიანი კოჭი.',
    'Pointer places the load; scrolling': 'კურსორი დატვირთვის ადგილს განსაზღვრავს, სქროლი',
    'Scrolling': 'სქროლი',
    'adds weight.': 'წონას ამატებს.',

    /* 02 work index */
    'Sheet 02 — Index': 'ფურცელი 02 — სარჩევი',
    'Selected': 'რჩეული', 'work': 'ნამუშევრები',
    'Two entries. One is in service. The other is still on the drawing board.': 'ორი პროექტი. ერთი უკვე მუშაობს, მეორე ჯერ კიდევ ესკიზის ეტაპზეა.',
    'Multi-tenant point of sale for cafés, restaurants and retail. Live, offline-first.': 'მულტიტენანტური POS სისტემა კაფეების, რესტორნებისა და მაღაზიებისთვის. მოქმედია და ინტერნეტის გარეშეც მუშაობს.',
    'Fashion-tech and e-commerce concept: AI-assisted shopping across real retailers. Not launched.': 'მოდის ტექნოლოგიისა და ელკომერციის კონცეფცია: AI-ის დახმარებით შოპინგი რეალურ მაღაზიებში. ჯერ არ არის გაშვებული.',

    /* 03 JelPOS */
    'Sheet 03 — P.01': 'ფურცელი 03 — P.01',
    'Drawing 03.A · Product': 'ნახაზი 03.A · პროდუქტი',
    "A multi-tenant cloud point of sale for cafés, restaurants and retail, built to keep selling when the internet doesn't.": 'მულტიტენანტური ღრუბლოვანი POS სისტემა კაფეების, რესტორნებისა და მაღაზიებისთვის, რომელიც გაყიდვას მაშინაც აგრძელებს, როცა ინტერნეტი ითიშება.',
    'Role': 'როლი', 'Type': 'ტიპი', 'Runs': 'პლატფორმა', 'Stack': 'ტექნოლოგიები', 'Scope': 'მოცულობა', 'Live': 'ბმული', 'Stage': 'ეტაპი', 'Status': 'სტატუსი',
    'Founder. Sole designer and engineer.': 'დამფუძნებელი. ერთადერთი დიზაინერი და ინჟინერი.',
    'Multi-tenant SaaS': 'მულტიტენანტური SaaS',
    'In the browser, offline-first': 'ბრაუზერში, ოფლაინ რეჟიმის მხარდაჭერით',
    'Handwritten JavaScript, no build step · Firestore · IndexedDB': 'ხელით დაწერილი JavaScript, build-ის გარეშე · Firestore · IndexedDB',
    'About 30 modules': 'დაახლოებით 30 მოდული',

    'Service · 01 / 05': 'მომსახურება · 01 / 05', 'Service · 02 / 05': 'მომსახურება · 02 / 05', 'Service · 03 / 05': 'მომსახურება · 03 / 05', 'Service · 04 / 05': 'მომსახურება · 04 / 05', 'Service · 05 / 05': 'მომსახურება · 05 / 05',
    'Take the order.': 'მიიღე შეკვეთა.', 'Take the order': 'მიიღე შეკვეთა',
    'A till built for a queue: categories on the left, the ticket on the right, modifiers in one tap. It runs in the browser, so there is nothing to install on the tablet.': 'რიგისთვის შექმნილი სალარო: კატეგორიები მარცხნივ, შეკვეთა მარჯვნივ, მოდიფიკატორები ერთი შეხებით. ბრაუზერში მუშაობს, ამიტომ პლანშეტზე არაფრის დაინსტალირება არ გჭირდება.',
    'Products': 'პროდუქტები', 'Modifiers': 'მოდიფიკატორები', 'Transactions': 'ტრანზაქციები',
    'Read the floor.': 'დარბაზი ერთი შეხედვით.', 'Read the floor': 'დარბაზი ერთი შეხედვით',
    'The room as it is right now: which tables are free, seated, ordered or waiting on the bill. Tap one and its ticket is a step away.': 'დარბაზი რეალურ დროში: რომელი მაგიდაა თავისუფალი, დაკავებული, შეკვეთით ან ანგარიშის მოლოდინში. შეეხე მაგიდას და მისი შეკვეთა ერთ ნაბიჯში გაიხსნება.',
    'Tables': 'მაგიდები', 'Zones': 'ზონები', 'Live state': 'მიმდინარე მდგომარეობა',
    'Fire to the kitchen.': 'გაგზავნე სამზარეულოში.', 'Fire to the kitchen': 'გაგზავნე სამზარეულოში',
    'Sent orders land on the kitchen display, oldest first, with the clock running. A ticket that waits too long makes itself hard to ignore.': 'გაგზავნილი შეკვეთები სამზარეულოს ეკრანზე ჩნდება, ჯერ ყველაზე ძველი, ჩართული ტაიმერით. შეკვეთას, რომელიც ზედმეტად დიდხანს ელოდება, ვერ გამოტოვებ.',
    'Kitchen display': 'სამზარეულოს ეკრანი', 'Ticket timers': 'შეკვეთის ტაიმერები',
    'Let the table order.': 'შეკვეთა მაგიდიდან.', 'Let the table order': 'შეკვეთა მაგიდიდან',
    'Guests scan the code on the table and order from their phone. The order reaches the till and the kitchen like any other.': 'სტუმარი მაგიდაზე QR კოდს დაასკანერებს და შეკვეთას ტელეფონიდან აკეთებს. შეკვეთა სალაროსა და სამზარეულოში ისევე ხვდება, როგორც ნებისმიერი სხვა.',
    'QR ordering': 'QR შეკვეთა', 'Guest menu': 'სტუმრის მენიუ',
    'Keep selling offline.': 'გაყიდე ინტერნეტის გარეშეც.', 'Keep selling offline': 'გაყიდე ინტერნეტის გარეშეც',
    "When the connection drops, sales queue in an IndexedDB outbox beside a local mirror of that business's data. When it's back, the queue replays: transient errors retry, permanent ones don't block the line.": 'როცა კავშირი წყდება, გაყიდვები IndexedDB-ის გასაგზავნ რიგში გროვდება, ბიზნესის მონაცემების ლოკალური ასლის გვერდით. კავშირის აღდგენისას რიგი ხელახლა იგზავნება: დროებითი შეცდომისას მცდელობა მეორდება, მუდმივი შეცდომა კი რიგს არ აჩერებს.',
    'Local mirror': 'ლოკალური ასლი', 'Write outbox': 'გასაგზავნი რიგი', 'Replay': 'ხელახალი გაგზავნა',
    'Drawing 03.A /': 'ნახაზი 03.A /',
    'Interface study': 'ინტერფეისის ესკიზი',
    'Interface study of JelPOS. Data is illustrative.': 'JelPOS-ის ინტერფეისის ესკიზი. მონაცემები საილუსტრაციოა.',
    'Scroll ↓': 'ჩამოსქროლე ↓',
    'JelPOS till screen: coffee products on the left, the ticket for table 7 on the right totalling 51.70 lari.': 'JelPOS-ის სალაროს ეკრანი: მარცხნივ ყავის პროდუქტები, მარჯვნივ მე-7 მაგიდის შეკვეთა, ჯამში 51.70 ლარი.',
    'JelPOS floor plan: tables in the main hall and terrace marked free, seated, ordered or waiting on the bill; table 7 selected.': 'JelPOS-ის დარბაზის სქემა: მთავარ დარბაზსა და ტერასაზე მაგიდები მონიშნულია, როგორც თავისუფალი, დაკავებული, შეკვეთით ან ანგარიშის მოლოდინში; არჩეულია მე-7 მაგიდა.',
    'JelPOS kitchen display: four tickets, oldest first, the oldest highlighted as late and a new QR order arriving.': 'JelPOS-ის სამზარეულოს ეკრანი: ოთხი შეკვეთა, ჯერ ყველაზე ძველი; ყველაზე ძველი დაგვიანებულადაა მონიშნული და ახალი QR შეკვეთა შემოდის.',
    'JelPOS QR ordering: a table card with a QR code, a guest menu on a phone, and the order arriving at the till.': 'JelPOS-ის QR შეკვეთა: მაგიდის ბარათი QR კოდით, სტუმრის მენიუ ტელეფონზე და შეკვეთა, რომელიც სალაროში შედის.',
    'JelPOS offline mode: four sales queued in the outbox while offline, then replayed and marked synced when the connection returns.': 'JelPOS-ის ოფლაინ რეჟიმი: ოფლაინ რეჟიმში ოთხი გაყიდვა რიგში დგას, კავშირის აღდგენისას კი ხელახლა იგზავნება და სინქრონიზებულად ინიშნება.',

    'Drawing 03.B — Scope': 'ნახაზი 03.B — მოცულობა',
    'About 30 modules. Eight of them, by name.': 'დაახლოებით 30 მოდული. აქ რვაა ჩამოთვლილი.',
    'Point of sale': 'სალარო', 'Sales, products, transactions, offline-capable flows': 'გაყიდვები, პროდუქტები, ტრანზაქციები, ოფლაინ რეჟიმში მომუშავე პროცესები',
    'Inventory': 'საწყობი', 'Stock that follows every sale, including the offline ones': 'ნაშთი, რომელიც ყოველი გაყიდვისას ახლდება, ოფლაინ გაყიდვების ჩათვლით',
    'Floor plan and live table state for restaurants': 'დარბაზის სქემა და მაგიდების მიმდინარე მდგომარეობა რესტორნებისთვის',
    'Guests order from the table, on their own phone': 'სტუმრები შეკვეთას მაგიდიდან, საკუთარი ტელეფონით აკეთებენ',
    'Tickets for the kitchen, oldest first, timers running': 'შეკვეთები სამზარეულოსთვის, ჯერ ყველაზე ძველი, ჩართული ტაიმერებით',
    'Staff': 'პერსონალი', 'PIN login that stays fast and works offline': 'PIN-ით შესვლა, რომელიც სწრაფია და ოფლაინაც მუშაობს',
    'Business metrics': 'ბიზნეს-მაჩვენებლები', 'Sales and operational monitoring, per business': 'გაყიდვებისა და ოპერაციების მონიტორინგი, თითოეული ბიზნესისთვის',
    'Offline-first': 'ოფლაინ რეჟიმი', 'Local mirror, write outbox, replay on reconnect': 'ლოკალური ასლი, ჩაწერის რიგი, ხელახალი გაგზავნა კავშირის აღდგენისას',

    'Drawing 03.C — Trade-offs, written down': 'ნახაზი 03.C — ჩაწერილი კომპრომისები',
    'Every decision has a price': 'ყოველ გადაწყვეტილებას თავისი ფასი აქვს',
    'Last write': 'ბოლო ცვლილება', 'wins.': 'იმარჯვებს.',
    'Simple and predictable, and it works with no server at all. The price: if two devices edit the same record offline, the later timestamp wins and the earlier edit is overwritten.': 'მარტივი და პროგნოზირებადია და სერვერის გარეშეც მუშაობს. ფასი: თუ ორი მოწყობილობა ოფლაინ ერთსა და იმავე ჩანაწერს შეცვლის, უფრო გვიანდელი ცვლილება იმარჯვებს, ადრინდელი კი იკარგება.',
    'Stock may go': 'ნაშთი შეიძლება', 'below zero.': 'ნულზე დაბლა ჩავიდეს.',
    "Offline sales replay later, and once a single oversold item could block that queue for good. Now the replay allows negative stock, retries transient errors and stops permanent ones from holding up the line.": 'ოფლაინ გაყიდვები მოგვიანებით იგზავნება და ადრე ერთ ზედმეტად გაყიდულ ნივთს შეეძლო ეს რიგი სამუდამოდ გაეჩერებინა. ახლა ხელახალი გაგზავნა უარყოფით ნაშთს უშვებს, დროებითი შეცდომისას მცდელობას იმეორებს, მუდმივ შეცდომას კი რიგის შეჩერების საშუალებას არ აძლევს.',
    'lines of rules.': 'ხაზი უსაფრთხოების წესებისთვის.',
    "The browser can't be trusted to keep tenants apart, so security rules carry the weight. Every business's data hangs under its own root, and rules that long need tests of their own.": 'ბრაუზერს ვერ მივანდობთ ბიზნესების ერთმანეთისგან გამიჯვნას, ამიტომ მთელი ტვირთი უსაფრთხოების წესებზე მოდის. თითოეული ბიზნესის მონაცემები საკუთარ ძირეულ კვანძშია, ამხელა წესებს კი საკუთარი ტესტები სჭირდება.',
    'See JelPOS live': 'ნახე JelPOS მოქმედებაში',

    /* 04 VELL */
    'Sheet 04 — P.02': 'ფურცელი 04 — P.02',
    'Drawing 04.A · Pattern, not product': 'ნახაზი 04.A · თარგი და არა პროდუქტი',
    'Concept · in exploration': 'კონცეფცია · კვლევის ეტაპზე',
    'Not launched': 'არ არის გაშვებული',
    "A fashion-technology and e-commerce concept: AI-assisted shopping that works across real retailers' catalogues, connected through direct integrations.": 'მოდის ტექნოლოგიისა და ელკომერციის კონცეფცია: AI-ის დახმარებით შოპინგი რეალური მაღაზიების კატალოგებში, პირდაპირი ინტეგრაციებით დაკავშირებული.',
    'Founder': 'დამფუძნებელი',
    'Fashion-tech & e-commerce': 'მოდის ტექნოლოგია და ელკომერცია',
    'Research and interface exploration': 'კვლევა და ინტერფეისის ექსპერიმენტები',
    'Drawing 04.B — Four concept frames': 'ნახაზი 04.B — ოთხი კონცეპტუალური კადრი',
    'Not product screens': 'არა პროდუქტის ეკრანები',
    'VELL concept frames': 'VELL-ის კონცეპტუალური კადრები',
    'Frame 01': 'კადრი 01', 'Frame 02': 'კადრი 02', 'Frame 03': 'კადრი 03', 'Frame 04': 'კადრი 04',
    'Concept': 'კონცეფცია', 'Open questions': 'ღია კითხვები',
    "Ask, don't filter.": 'იკითხე და ნუ ფილტრავ.',
    'Describe what you need in your own words and search across shops at once, instead of ticking boxes in one store at a time.': 'აღწერე შენი სიტყვებით, რა გჭირდება, და მოძებნე ერთდროულად ბევრ მაღაზიაში — ნაცვლად იმისა, რომ თითოეულ მაღაზიაში ცალ-ცალკე მონიშნო ფილტრები.',
    'Linen trousers for a hot week in Tbilisi, under 200 ₾': 'სელის შარვალი თბილისის ცხელი კვირისთვის, 200 ₾-მდე',
    'Retailer A': 'მაღაზია A', 'Retailer B': 'მაღაზია B', 'Retailer C': 'მაღაზია C',
    'FRONT · CUT 2': 'წინა · 2 ცალი', 'BODICE · CUT 1': 'კორსაჟი · 1 ცალი', 'SKIRT · FOLD': 'ქვედაკაბა · ნაკეცი',
    'One search, many shops.': 'ერთი ძებნა, ბევრი მაღაზია.',
    'Retailer integrations bring real catalogues in, so the assistant can only suggest what someone actually sells.': 'მაღაზიებთან ინტეგრაცია რეალურ კატალოგებს აერთიანებს, ამიტომ ასისტენტს მხოლოდ იმის შეთავაზება შეუძლია, რასაც ვინმე რეალურად ყიდის.',
    'RETAILER A': 'მაღაზია A', 'RETAILER B': 'მაღაზია B', 'RETAILER C': 'მაღაზია C', 'YOU': 'შენ',
    'What still has to be answered.': 'კითხვები, რომლებსაც ჯერ პასუხი არ აქვს.',
    'How does an assistant recommend without turning into an advert?': 'როგორ ურჩიოს ასისტენტმა ისე, რომ რეკლამად არ იქცეს?',
    'What does a retailer have to send for a product to be found by meaning, not by keyword?': 'რა უნდა გადმოგვცეს მაღაზიამ, რომ პროდუქტი მნიშვნელობით მოიძებნოს და არა საკვანძო სიტყვით?',
    'Where should the purchase happen: inside VELL, or at the shop that sells the item?': 'სად უნდა მოხდეს ყიდვა: VELL-ში თუ მაღაზიაში, რომელიც ნივთს ყიდის?',
    'Concept.': 'კონცეფცია.',
    'Research and interface exploration. No launch date. Nothing on this sheet is a shipped feature.': 'კვლევა და ინტერფეისის ექსპერიმენტები. გაშვების თარიღი არ არის. ამ ფურცელზე ნაჩვენები არცერთი ფუნქცია ჯერ არ არის რეალიზებული.',

    /* 05 about */
    'Sheet 05 — About': 'ფურცელი 05 — ჩემს შესახებ',
    "I'd rather understand how something works underneath than lean on a framework I can't explain. To me, design and engineering are the same job, and the person who draws the screen should also know what happens when the network doesn't answer.": 'მირჩევნია გავიგო, როგორ მუშაობს რაღაც შიგნიდან, ვიდრე დავეყრდნო ფრეიმვორკს, რომელსაც ვერ ავხსნი. ჩემთვის დიზაინი და ინჟინერია ერთი და იგივე საქმეა: ვინც ეკრანს ხატავს, მანაც უნდა იცოდეს, რა ხდება, როცა ქსელი არ პასუხობს.',
    'Based': 'მდებარეობა', 'Publishes as': 'ბრენდი', 'Building': 'ვქმნი', 'Code': 'კოდი',
    'JelPOS, and VELL on paper': 'JelPOS და VELL — ჯერ ქაღალდზე',

    /* 06 approach */
    'Sheet 06 — Approach': 'ფურცელი 06 — მიდგომა',
    'Five rules I hold myself to. Each one shows up somewhere in the code.': 'ხუთი წესი, რომელსაც ვიცავ. თითოეული მათგანი კოდში ჩანს.',
    'How I': 'როგორ', 'build': 'ვაშენებ',
    'Working software, not pictures of software.': 'მოქმედი პროგრამა და არა მისი სურათები.',
    'No feature that exists only in a screenshot. JelPOS is handwritten JavaScript with no build step, so every line that runs is a line I wrote and can explain.': 'არანაირი ფუნქცია, რომელიც მხოლოდ სქრინშოტზე არსებობს. JelPOS ხელით დაწერილი JavaScript-ია build-ის გარეშე, ამიტომ კოდის ყოველი ხაზი, რომელიც სრულდება, ჩემი დაწერილია და შემიძლია ავხსნა.',
    'Understand the layer underneath.': 'იცოდე, რა ხდება სიღრმეში.',
    "I read the database rules, the network tab and the hosting config with the same attention as the interface. A dependency I can't explain is a risk I can't price.": 'მონაცემთა ბაზის წესებს, network ჩანართსა და ჰოსტინგის კონფიგურაციას ისეთივე ყურადღებით ვკითხულობ, როგორც ინტერფეისს. ბიბლიოთეკა, რომელსაც ვერ ავხსნი, ისეთი რისკია, რომლის ფასსაც ვერ ვიანგარიშებ.',
    'Keep tenants apart where it counts.': 'გამიჯნე ბიზნესები იქ, სადაც ეს მნიშვნელოვანია.',
    "Each business's data lives under its own root, and the security rules, not the browser, enforce the boundary. Security and data integrity start on day one, not after launch.": 'თითოეული ბიზნესის მონაცემები საკუთარ ძირეულ ჩანაწერშია, საზღვარს კი უსაფრთხოების წესები იცავს და არა ბრაუზერი. უსაფრთხოება და მონაცემთა მთლიანობა პირველი დღიდან იწყება და არა გაშვების შემდეგ.',
    'Offline is a state, not an error.': 'ოფლაინ რეჟიმი მდგომარეობაა და არა შეცდომა.',
    'A dropped connection is designed in from the start: local mirror, write outbox and a replay that knows a transient failure from a permanent one.': 'კავშირის გაწყვეტა თავიდანვეა გათვალისწინებული: ლოკალური ასლი, ჩაწერის რიგი და ხელახალი გაგზავნა, რომელიც დროებით შეცდომას მუდმივისგან არჩევს.',
    'Performance is a feature. Complexity is a cost.': 'სისწრაფე ფუნქციაა. სირთულე — ხარჯი.',
    "A strict Content Security Policy, hardening headers, no bundle to bloat. Every dependency has to earn its place, and most of them don't.": 'მკაცრი Content Security Policy, დამცავი HTTP სათაურები და არანაირი გაბერილი ბანდლი. ყოველმა ბიბლიოთეკამ თავისი ადგილი უნდა დაიმსახუროს და უმეტესობა ვერ იმსახურებს.',

    /* 07 interests */
    'Currently': 'ამჟამად', 'reading, testing,': 'ვკითხულობ, ვტესტავ', 'building with.': 'და ვიყენებ.',
    'Filter technical interests': 'ტექნიკური ინტერესების ფილტრი',
    'All': 'ყველა', 'Software engineering': 'პროგრამული ინჟინერია', 'Infrastructure': 'ინფრასტრუქტურა', 'Web': 'ვები',
    'Sync engines': 'სინქრონიზაციის ძრავები', 'Multi-tenancy': 'მულტიტენანტურობა', 'LLM tooling': 'LLM ინსტრუმენტები',
    'Offline-first web apps': 'ოფლაინ რეჟიმზე ორიენტირებული ვებ-აპლიკაციები', 'Data modelling': 'მონაცემთა მოდელირება',
    'Firestore security rules': 'Firestore-ის უსაფრთხოების წესები', 'Agents in real workflows': 'AI აგენტები რეალურ სამუშაო პროცესებში',
    'Conflict resolution': 'კონფლიქტების გადაწყვეტა', 'Web performance': 'ვებ-წარმადობა', 'Retrieval': 'ინფორმაციის მოძიება',
    'Testing what the rules allow': 'იმის ტესტირება, რას უშვებს წესები', 'Hardening headers': 'დამცავი HTTP სათაურები',
    'Accessibility': 'ხელმისაწვდომობა', 'Search by meaning': 'ძებნა მნიშვნელობით', 'API design': 'API-ის დიზაინი',
    'Observability': 'მონიტორინგი', 'Variable fonts': 'ცვლადი შრიფტები', 'Plain JavaScript': 'სუფთა JavaScript',
    'Deploy pipelines': 'დეპლოის პაიპლაინები', 'Motion on the web': 'ანიმაცია ვებში',

    /* 08 contact */
    'Sheet 08 — Contact': 'ფურცელი 08 — კონტაქტი', 'Last sheet': 'ბოლო ფურცელი',
    'Got something': 'გაქვთ რამე,', 'that has to': 'რასაც დიდი', 'hold weight?': 'დატვირთვა უნდა გაუძლოს?',
    "If your business runs on workarounds, or you want to talk about JelPOS, email me. Tell me what you're trying to do and where it breaks today.": 'თუ თქვენი ბიზნესი დროებით გამოსავლებს ეყრდნობა ან JelPOS-ზე გსურთ საუბარი, მომწერეთ. მითხარით, რისი გაკეთება გსურთ და სად ფერხდება საქმე დღეს.',
    'Copy address': 'მისამართის კოპირება', 'Copied ✓': 'დაკოპირდა ✓', 'On your clipboard': 'დაკოპირებულია ბუფერში',
    'Copy is blocked here. Select the address above.': 'კოპირება აქ დაბლოკილია. მონიშნეთ მისამართი ზემოთ.',
    'Project': 'პროექტი', 'Portfolio of Kakha Jeladze': 'კახა ჯელაძის პორტფოლიო',
    'Drawn by': 'შეასრულა', 'K. Jeladze': 'კ. ჯელაძე', 'Location': 'მდებარეობა', 'Local time': 'ადგილობრივი დრო',
    '08 of 08': '08 / 08', 'Revision': 'ვერსია',
    '© 2026 Kakha Jeladze · Set in Mona Sans, Martian Mono and Noto Sans Georgian · No animation libraries': '© 2026 კახა ჯელაძე · შრიფტები: Mona Sans, Martian Mono და Noto Sans Georgian · ანიმაციის ბიბლიოთეკების გარეშე',
    'Back to sheet 01 ↑': 'პირველ ფურცელზე დაბრუნება ↑'
  };
  var TITLE_KA = 'კახა ჯელაძე — დატვირთვაზე გათვლილი პროგრამული უზრუნველყოფა · დამოუკიდებელი დეველოპერი, თბილისი';

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var SKIP = '.screen, .peek, .cur, [data-bind], .only-en, .only-ka, script, style';
  var ATTRS = ['aria-label', 'data-t', 'data-cur'];
  var texts = [], attrs = [], missing = [];
  var titleEn = document.title;
  var lang = 'en';

  function collect() {
    var root = document.querySelector('.site');
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var k = norm(n.nodeValue);
      if (!k || !n.parentElement || n.parentElement.closest(SKIP)) continue;
      if (KA[k] == null) { if (/[A-Za-z]{2}/.test(k)) missing.push(k); continue; }
      var v = n.nodeValue;
      texts.push({ n: n, en: v, ka: (/^\s/.test(v) ? ' ' : '') + KA[k] + (/\s$/.test(v) ? ' ' : '') });
    }
    ATTRS.forEach(function (name) {
      root.querySelectorAll('[' + name + ']').forEach(function (el) {
        if (el.closest('.screen, .peek, [data-view]')) return;
        var v = el.getAttribute(name), k = norm(v);
        if (KA[k] != null) attrs.push({ el: el, name: name, en: v, ka: KA[k] });
      });
    });
  }

  function apply(next, save) {
    lang = next === 'ka' ? 'ka' : 'en';
    var ka = lang === 'ka';
    document.documentElement.lang = lang;
    document.title = ka ? TITLE_KA : titleEn;
    texts.forEach(function (o) { var v = ka ? o.ka : o.en; if (o.n.nodeValue !== v) o.n.nodeValue = v; });
    attrs.forEach(function (o) { o.el.setAttribute(o.name, ka ? o.ka : o.en); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    if (save) { try { localStorage.setItem('kj-lang', lang); } catch (e) {} }
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  window.LANG = {
    t: function (s) { return lang === 'ka' && KA[s] != null ? KA[s] : s; },
    get lang() { return lang; },
    missing: missing
  };

  collect();
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-lang]') : null;
    if (b && b.getAttribute('data-lang') !== lang) { document.documentElement.classList.add('lang-swapped'); apply(b.getAttribute('data-lang'), true); }
  });

  var saved = null;
  try { saved = localStorage.getItem('kj-lang'); } catch (e) {}
  if (!saved && /^ka\b/i.test(navigator.language || '')) saved = 'ka';
  if (saved === 'ka') apply('ka', false);
})();
