// Pages for buyers in the markets we want to reach (/regions). Plain data with no imports.
//
// Rules for editing:
// - Every fact needs sources that support each part of it, last checked on `updated`. Laws change; re-check before bumping it.
// - Never imply an office, clients or past projects in a region. We work remotely from Islamabad.
// - Keep each page genuinely different. Near-identical country pages are treated as spam by Google.
// - Pakistan is UTC+5 all year.

export const regions = [
  {
    slug: 'usa',
    cardSummary: 'Time difference, state privacy and accessibility rules, payment accounts and tax questions. No US office.',
    guides: ['outsourcing-software-development-pakistan-checklist'],
    name: 'United States',
    shortName: 'USA',
    metaTitle: 'Software Development Partner for US Businesses',
    metaDescription:
      'Hiring a software team in Pakistan from the US: time difference, state privacy and accessibility rules, payments, tax questions and a sensible first project.',
    updated: '2026-11-29',
    heading: 'Software development for US businesses',
    intro:
      'We are a software agency in Islamabad, Pakistan, with no US office. This page sets out what working with us from the United States involves, including the parts that are less convenient.',
    timeRows: [
      { place: 'US Eastern', difference: 'Pakistan is 10 hours ahead (9 during daylight time)', week: 'Monday to Friday' },
      { place: 'US Pacific', difference: 'Pakistan is 13 hours ahead (12 during daylight time)', week: 'Monday to Friday' },
    ],
    timeNote:
      'A US morning is an Islamabad evening. Agree the meeting window before work starts, and expect most progress to be written down so it is waiting when your day begins.',
    facts: [
      {
        title: 'California privacy duties can reach your developers',
        text: 'The CCPA applies to for-profit businesses that do business in California, collect consumers’ personal information, decide how it is used and meet at least one size or data threshold. Service providers and contractors that process data for them have their own obligations, so expect those terms in the agreement if your product holds Californians’ data.',
        sources: [
          { label: 'California Privacy Protection Agency FAQ', url: 'https://cppa.ca.gov/faq.html' },
        ],
      },
      {
        title: 'More state privacy laws start in 2027',
        text: 'Oklahoma and Louisiana privacy laws take effect on 1 January 2027, and Alabama’s on 1 May 2027. Say at the start which states your users are in.',
        sources: [{ label: 'ArentFox Schiff: state privacy changes for 2027', url: 'https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-rules-state-privacy-changes-taking-effect-2027' }],
      },
      {
        title: 'Accessibility applies to business websites',
        text: 'The Justice Department says the ADA applies to the web offerings of businesses open to the public. It has not set a detailed technical standard for private businesses and points to WCAG as helpful guidance.',
        sources: [{ label: 'ADA.gov web accessibility guidance', url: 'https://www.ada.gov/resources/web-guidance/' }],
      },
      {
        title: 'Keep payment accounts in your name',
        text: 'Stripe supports businesses in the United States and does not list Pakistan. Create the payment account yourself and give developers the access they need to build against it.',
        sources: [{ label: 'Stripe supported countries', url: 'https://stripe.com/global' }],
      },
      {
        title: 'Ask your tax adviser about foreign development costs',
        text: 'For federal tax, foreign research expenditure, which includes software development, is capitalised and amortised over 15 years, while domestic research can again be deducted immediately. Check how this affects your comparison before choosing on price alone.',
        sources: [
          { label: '26 U.S. Code § 174', url: 'https://www.law.cornell.edu/uscode/text/26/174' },
          { label: '26 U.S. Code § 174A', url: 'https://www.law.cornell.edu/uscode/text/26/174A' },
        ],
      },
    ],
    firstProject: {
      title: 'A sensible first project',
      text: 'Start with something small that can be judged: a paid code audit of an app you already have, or one well-defined feature. You learn how we communicate across the time difference before committing to more.',
      services: ['app-rescue-and-code-audit', 'custom-software-development', 'ai-development'],
    },
    faqs: [
      {
        question: 'Do you have a US office or entity?',
        answer: 'No. We are based in Islamabad and work remotely. The agreement should state which law applies, who owns the code and accounts, and how either side can end the work.',
      },
      {
        question: 'Will we get calls during our working day?',
        answer: 'Calls need a window that works for both sides, usually early in your day. Tell us the hours you can offer and we will confirm what we can cover before you commit.',
      },
      {
        question: 'Who owns the code?',
        answer: 'Settle it in writing before work starts, along with repository, hosting and app store account ownership. We recommend that these accounts are created in your company’s name.',
      },
    ],
  },
  {
    slug: 'uk-europe',
    cardSummary: 'Working-hour overlap, data transfer safeguards, EU accessibility and AI rules, and VAT. No UK or EU office.',
    guides: ['outsourcing-software-development-pakistan-checklist'],
    name: 'United Kingdom and Europe',
    shortName: 'UK & Europe',
    metaTitle: 'Software Developers for UK and European Firms',
    metaDescription:
      'Using a software team in Pakistan from the UK or EU: time difference, GDPR transfer safeguards, accessibility and AI rules, VAT and a sensible first project.',
    updated: '2026-11-29',
    heading: 'Software development for UK and European businesses',
    intro:
      'We are a software agency in Islamabad, Pakistan, with no UK or EU office. The working day overlaps well. Personal data needs paperwork, and it is better to know that now.',
    timeRows: [
      { place: 'United Kingdom', difference: 'Pakistan is 5 hours ahead in winter, 4 in summer', week: 'Monday to Friday' },
      { place: 'Central Europe', difference: 'Pakistan is 4 hours ahead in winter, 3 in summer', week: 'Monday to Friday' },
    ],
    timeNote: 'Your morning is our afternoon, so there is room for live calls on both sides of a normal working day.',
    facts: [
      {
        title: 'UK personal data needs a transfer safeguard',
        text: 'Pakistan is not covered by UK adequacy arrangements. Sending personal data there normally needs a safeguard such as the International Data Transfer Agreement or the UK Addendum to the EU clauses, and you must be satisfied that protection is not materially lower than in the UK.',
        sources: [
          { label: 'GOV.UK: the UK approach to international data transfers', url: 'https://www.gov.uk/government/publications/uk-approach-to-international-data-transfers/international-data-transfers-building-trust-delivering-growth-and-firing-up-innovation' },
          { label: 'Data (Use and Access) Act 2025, Schedule 7', url: 'https://www.legislation.gov.uk/ukpga/2025/18/schedule/7' },
        ],
      },
      {
        title: 'EU personal data normally needs Standard Contractual Clauses',
        text: 'Pakistan is not on the European Commission’s list of adequacy decisions, so a transfer normally needs a safeguard such as the Commission’s Standard Contractual Clauses. One practical way to reduce what is transferred is to keep production data in your own cloud account and give developers test data.',
        sources: [
          { label: 'European Commission adequacy decisions', url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en' },
          { label: 'European Commission Standard Contractual Clauses', url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en' },
        ],
      },
      {
        title: 'Selling into the EU: the European Accessibility Act',
        text: 'This is EU law, and it also matters to a UK business serving EU consumers. Duties have applied since 28 June 2025 to listed products and to services for consumers, including e-commerce and consumer banking, with some transitional periods. Service microenterprises (fewer than 10 people and annual turnover or balance sheet total of no more than EUR 2 million) are exempt.',
        sources: [
          { label: 'Directive (EU) 2019/882 on EUR-Lex', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882' },
        ],
      },
      {
        title: 'EU users must know when they are talking to AI',
        text: 'Article 50 of the AI Act has applied since 2 August 2026. People must be told when they are talking to an AI unless that is obvious. Plan the wording and placement when the feature is designed.',
        sources: [
          { label: 'European Commission: Article 50 FAQ', url: 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act' },
        ],
      },
      {
        title: 'UK VAT is usually reverse charged',
        text: 'A VAT-registered UK business that buys services from a supplier outside the UK normally accounts for the VAT itself under the reverse charge. If you are not registered, these purchases can count towards the registration threshold. Confirm your own position with your accountant.',
        sources: [
          { label: 'HMRC VAT Notice 741A', url: 'https://www.gov.uk/guidance/vat-place-of-supply-of-services-notice-741a' },
        ],
      },
    ],
    firstProject: {
      title: 'A sensible first project',
      text: 'Choose a job that does not need live customer data to begin: replacing a spreadsheet process using sample records, or auditing an existing app’s code. Sort out transfer paperwork before any real personal data is shared.',
      services: ['spreadsheet-and-access-replacement', 'app-rescue-and-code-audit', 'ecommerce-development'],
    },
    faqs: [
      {
        question: 'Can you work without seeing our customer data?',
        answer: 'Often, yes. Much of a build can be done with realistic test data while production data stays in your accounts. Where live access is unavoidable, agree the safeguard and the access rules first.',
      },
      {
        question: 'Do you give legal advice on GDPR or accessibility?',
        answer: 'No. We build to the requirements you set. Ask your own adviser which duties apply to you, then include them in the scope.',
      },
      {
        question: 'Which law governs the work?',
        answer: 'The written project agreement sets the governing law and how disputes are handled. Raise what you need before signing.',
      },
    ],
  },
  {
    slug: 'australia',
    cardSummary: 'Overlap by state, Privacy Act duties, card surcharge changes and GST. No Australian office.',
    guides: ['outsourcing-software-development-pakistan-checklist'],
    name: 'Australia',
    shortName: 'Australia',
    metaTitle: 'Software Development for Australian Businesses',
    metaDescription:
      'Working with a software team in Pakistan from Australia: overlap hours, Privacy Act duties for overseas recipients, December 2026 changes, GST and payments.',
    updated: '2026-11-29',
    heading: 'Software development for Australian businesses',
    intro:
      'We are a software agency in Islamabad, Pakistan, with no Australian office or ABN. Our morning falls in your late morning or afternoon, depending on your state, which leaves room for a weekly video check-in with written updates in between.',
    timeRows: [
      { place: 'Sydney, Melbourne, Canberra, Hobart', difference: 'Australia is 6 hours ahead of Pakistan in daylight saving, 5 otherwise', week: 'Monday to Friday' },
      { place: 'Brisbane', difference: 'Australia is 5 hours ahead of Pakistan all year', week: 'Monday to Friday' },
      { place: 'Perth', difference: 'Australia is 3 hours ahead of Pakistan all year', week: 'Monday to Friday' },
    ],
    timeNote: 'In a Sydney summer, a 9am start in Islamabad is 3pm for you, so agree the meeting window before work starts.',
    facts: [
      {
        title: 'You generally stay accountable for an overseas team',
        text: 'A business covered by the Privacy Act that discloses personal information overseas generally remains accountable for the recipient’s acts that would breach the Australian Privacy Principles, and must take reasonable steps first, subject to exceptions.',
        sources: [{ label: 'Privacy Act 1988 (APP 8 and s 16C)', url: 'https://www.legislation.gov.au/C2004A03712/latest/text' }],
      },
      {
        title: 'Many small businesses are exempt',
        text: 'Businesses with annual turnover of A$3 million or less are generally exempt from the Privacy Act, with exceptions such as health service providers and businesses that trade in personal information.',
        sources: [{ label: 'Privacy Act 1988', url: 'https://www.legislation.gov.au/C2004A03712/latest/text' }],
      },
      {
        title: 'Automated decisions must be disclosed from 10 December 2026',
        text: 'Covered entities that use a computer program and personal information to make, or substantially help make, decisions that significantly affect people’s rights or interests must say so in their privacy policy.',
        sources: [{ label: 'Privacy and Other Legislation Amendment Act 2024', url: 'https://www.legislation.gov.au/C2024A00128/asmade/text' }],
      },
      {
        title: 'Check any card surcharge in your checkout',
        text: 'eftpos, Mastercard and Visa introduced no-surcharge rules from 1 October 2026, so merchants must remove surcharges on those cards unless an exception applies. Booking fees, service fees and weekend or public holiday surcharges are not affected.',
        sources: [
          { label: 'Reserve Bank of Australia FAQ', url: 'https://www.rba.gov.au/payments-and-infrastructure/review-of-retail-payments-regulation/2026-03/conclusions-paper/faqs/index.html' },
        ],
      },
      {
        title: 'GST on services bought from overseas',
        text: 'A GST-registered business that gives its ABN and states it is registered should not be charged GST by an overseas supplier, though a reverse charge can apply in some cases. Confirm with your accountant.',
        sources: [{ label: 'A New Tax System (Goods and Services Tax) Act 1999', url: 'https://www.legislation.gov.au/C2004A00446/latest/text' }],
      },
    ],
    firstProject: {
      title: 'A sensible first project',
      text: 'An internal system that has outgrown Access or spreadsheets is a good test: the users are your own staff, the benefit is easy to judge and a first release can be small.',
      services: ['spreadsheet-and-access-replacement', 'app-rescue-and-code-audit', 'mobile-app-development'],
    },
    faqs: [
      {
        question: 'Can our data stay in Australia?',
        answer: 'You can host in an Australian cloud region in your own account. Remote access from Pakistan can still count as disclosure, so decide what developers may see and take advice on your Privacy Act duties.',
      },
      {
        question: 'Do you work with digital agencies that need extra capacity?',
        answer: 'We offer dedicated developers and staff augmentation. Agree who talks to your end client, who owns the code and how work is reviewed before the first task.',
      },
      {
        question: 'How do we judge a young team with no client work we can check?',
        answer: 'Start with a small paid task, meet the people who will do the work on video, and agree before it starts how progress will be written up and how a change of requirement is handled.',
      },
    ],
  },
  {
    slug: 'gulf',
    cardSummary: 'Working week, e-invoicing, data rules, Arabic and payment tax across five markets. No Gulf office.',
    guides: ['gulf-payment-gateways-online-stores', 'uae-e-invoicing-custom-software-2027', 'outsourcing-software-development-pakistan-checklist'],
    name: 'UAE, Saudi Arabia, Qatar, Oman and Kuwait',
    shortName: 'Gulf',
    metaTitle: 'Software Development for UAE, Saudi & the Gulf',
    metaDescription:
      'Software projects for UAE, Saudi, Qatar, Oman and Kuwait businesses: working week, e-invoicing dates, data rules, Arabic, payment tax and what to agree.',
    updated: '2026-11-29',
    heading: 'Software development for Gulf businesses',
    intro:
      'We are a software agency in Islamabad, Pakistan, one or two hours ahead of you, with no Gulf office. Working weeks, e-invoicing, data and tax rules differ between these markets, and each note below names the country it covers.',
    timeRows: [
      { place: 'United Arab Emirates', difference: 'Pakistan is 1 hour ahead', week: 'Federal government works Monday to Thursday and Friday morning; private firms may differ' },
      { place: 'Saudi Arabia', difference: 'Pakistan is 2 hours ahead', week: 'Usually Sunday to Thursday' },
      { place: 'Qatar', difference: 'Pakistan is 2 hours ahead', week: 'Weekend is usually Friday and Saturday' },
      { place: 'Oman', difference: 'Pakistan is 1 hour ahead', week: 'Weekend is usually Friday and Saturday' },
      { place: 'Kuwait', difference: 'Pakistan is 2 hours ahead', week: 'Weekend is usually Friday and Saturday' },
    ],
    timeNote:
      'In Saudi Arabia, Qatar, Oman and Kuwait, Sunday is usually your working day and our weekend, and Friday is your weekend, so the shared week is shorter than it looks. We count our one-business-day reply on Pakistan working days. Agree before a project starts how Sundays are handled.',
    timeSources: [
      { label: 'UAE government working hours', url: 'https://u.ae/en/information-and-services/jobs/Sector-of-employment/working-in-uae-government-sector/working-hours-in-the-public-sector' },
      { label: 'The National: weekends in the Arab world', url: 'https://www.thenationalnews.com/mena/2021/12/07/when-is-the-weekend-in-the-arab-world' },
    ],
    facts: [
      {
        title: 'UAE: e-invoicing arrives in 2027',
        text: 'Business-to-business and business-to-government transactions are in scope; sales to consumers are currently excluded. Businesses with revenue of AED 50 million or more were due to appoint an Accredited Service Provider by 30 October 2026 and go live on 1 January 2027. Smaller businesses must appoint one by 31 March 2027 and go live on 1 July 2027.',
        sources: [
          { label: 'KPMG: UAE e-invoicing phases', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/07/tnf-uae-phased-implementation-of-e-invoicing-beginning-january-1-2027.html' },
          { label: 'KPMG UAE: scope and exclusions', url: 'https://kpmg.com/ae/en/insights/tax-insights/implementation-of-the-electronic-invoicing-system-in-the-uae.html' },
        ],
      },
      {
        title: 'Saudi Arabia: the next Fatoora integration wave',
        text: 'Taxpayers with VAT-subject revenue above SAR 187,500 in any year from 2022 to 2025 must integrate with Fatoora by 1 February 2027.',
        sources: [{ label: 'ZATCA: Wave 25 announcement', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' }],
      },
      {
        title: 'Oman: e-invoicing from 2027',
        text: 'VAT-registered businesses with annual supplies above OMR 5 million must comply from 1 April 2027, and the rest from 1 October 2027.',
        sources: [{ label: 'Gulf News: Oman e-invoicing mandate', url: 'https://gulfnews.com/business/economy/oman-mandates-e-invoicing-for-vat-registered-businesses-from-april-2027-1.500635473' }],
      },
      {
        title: 'Oman: data leaving the country',
        text: 'The data protection law has been enforceable since 5 February 2026 and was amended from 7 September 2026, including to widen its territorial reach. Transfers abroad generally require explicit consent and equivalent protection; check the current text for exceptions.',
        sources: [
          { label: 'CMS: Oman PDPL enforcement', url: 'https://cms.law/en/omn/legal-updates/oman-personal-data-protection-law-entering-the-enforcement-phase' },
          { label: 'CMS: Oman PDPL amendments', url: 'https://cms.law/en/omn/legal-updates/oman-updates-its-personal-data-protection-law' },
        ],
      },
      {
        title: 'Saudi Arabia: the data protection law is enforced',
        text: 'Saudi Arabia’s Personal Data Protection Law has been fully enforceable since 14 September 2024, and the regulator has announced enforcement decisions.',
        sources: [
          { label: 'Clyde & Co: enforcement of the Saudi PDPL', url: 'https://www.clydeco.com/en/insights/2026/03/enforcement-of-the-saudi-pdp-law' },
        ],
      },
      {
        title: 'UAE: personal and health data',
        text: 'The UAE has Federal Decree-Law 45 of 2021 on personal data. Health data from services provided in the UAE generally has to stay in the country, with listed exceptions.',
        sources: [
          { label: 'UAE government: data protection laws', url: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws' },
          { label: 'CMS: UAE health data transfers', url: 'https://cms.law/en/are/legal-updates/uae-health-data-new-data-transfer-permissions' },
        ],
      },
      {
        title: 'Qatar: personal and financial data',
        text: 'Qatar’s personal data law is Law 13 of 2016. Institutions supervised by the Qatar Central Bank must keep their main environment for customer data in Qatar unless the bank explicitly approves otherwise.',
        sources: [
          { label: 'Chambers: data protection in Qatar', url: 'https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice' },
          { label: 'Gulf Times: Qatar Central Bank data rules', url: 'https://www.gulf-times.com/article/737122/qatar/data-residency-rules-reshape-payment-technology-in-qatar-and-the-gulf' },
        ],
      },
      {
        title: 'Arabic can be a legal requirement',
        text: 'UAE consumer protection rules require the invoice given to a consumer to be in Arabic (other languages can be added), and e-commerce businesses must give product or service information in Arabic. Qatar also requires Arabic on consumer invoices and product information.',
        sources: [
          { label: 'UAE government: consumer protection', url: 'https://u.ae/en/information-and-services/justice-safety-and-the-law/consumer-protection' },
          { label: 'The Peninsula: Arabic on invoices in Qatar', url: 'https://thepeninsulaqatar.com/article/11/10/2016/Arabic-must-in-invoices-and-purchase-bills' },
        ],
      },
      {
        title: 'Check tax on payments to a foreign supplier',
        text: 'Qatar applies 5% withholding to services and royalties paid to non-residents. Saudi Arabia withholds 5% on technical and consultancy services from an unrelated supplier and 15% on royalties and some other payments. Oman’s standard rate on services, royalties and software use is 10%. In Kuwait the customer holds back 5% until a tax clearance certificate is shown. The UAE rate is currently 0%. Treaties and how a payment is classed can change this, so ask your accountant and agree in the quote who bears it.',
        sources: [
          { label: 'PwC: Qatar', url: 'https://taxsummaries.pwc.com/qatar/corporate/withholding-taxes' },
          { label: 'ZATCA withholding guideline', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Simplified-Guideline-for-Tax-Withholding.pdf' },
          { label: 'PwC: Oman', url: 'https://taxsummaries.pwc.com/oman/corporate/withholding-taxes' },
          { label: 'PwC: Kuwait', url: 'https://taxsummaries.pwc.com/kuwait/corporate/withholding-taxes' },
          { label: 'PwC: United Arab Emirates', url: 'https://taxsummaries.pwc.com/united-arab-emirates/corporate/withholding-taxes' },
        ],
      },
    ],
    firstProject: {
      title: 'A sensible first project',
      text: 'A bounded integration is easier to judge than a whole platform: adding a local payment method to an existing store, or connecting an in-house system to your e-invoicing provider. Tell us at the start if the product needs Arabic and who will write and approve it.',
      services: ['ecommerce-development', 'custom-software-development', 'mobile-app-development'],
    },
    faqs: [
      {
        question: 'Do you have an office in Dubai or Riyadh?',
        answer: 'No. We are based in Islamabad and work remotely. If your project or tender requires a local entity, you will need a local partner.',
      },
      {
        question: 'Which payment gateways would we need accounts with?',
        answer: 'That depends on the market: for example you may need to accept KNET cards in Kuwait, mada cards in Saudi Arabia or QPay in Qatar, usually through a local bank or payment provider. Open the merchant account in your company’s name, as testing and launch normally depend on it.',
      },
      {
        question: 'Can you build in Arabic?',
        answer: 'Right-to-left layout has to be planned into design and development from the start, and the Arabic text needs a fluent writer and reviewer. Tell us your requirement in the first message and we will say plainly what we can and cannot cover.',
      },
    ],
  },
];

export const getRegion = (slug) => regions.find((region) => region.slug === slug);
