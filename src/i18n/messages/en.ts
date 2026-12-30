// English texts of the website. Every other language has the same shape (checked by TypeScript).
// Plain keyboard symbols only: no long dashes, curly quotes, arrows or ellipsis characters.

const en = {
  common: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    getTheApp: 'Get the app',
    learnMore: 'Learn more',
    comingSoon: 'Coming soon',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    read: 'Read',
    nav: {
      students: 'For students and parents',
      teachers: 'For teachers',
      schools: 'For schools',
      pricing: 'Pricing',
      help: 'Help',
      legal: 'Legal',
      metronome: 'Metronome',
    },
    footer: {
      about: 'One home for learning music: practice, lessons, teachers and music schools.',
      product: 'Music Journey',
      help: 'Help',
      legal: 'Legal',
      helpCentre: 'Help centre',
      questions: 'Questions and answers',
      contact: 'Contact us',
      copyright: '(c) 2026 Music Journey',
    },
    languageNote: 'The page opens in your browser language. Your choice is kept for this site only.',
    languageEnglishNames: {
      en: 'English',
      es: 'Spanish',
      nl: 'Dutch',
      tr: 'Turkish',
      ru: 'Russian',
      fa: 'Persian',
    },
    stillNeedHelp: 'Still need help?',
    stillNeedHelpText:
      'Write to support@musicjourney.app. We answer in all six languages, usually within two working days.',
    questions: 'Questions',
    allQuestions: 'All questions and answers',
  },

  meta: {
    siteName: 'Music Journey',
    home: {
      title: 'Music Journey: one home for learning music',
      description:
        'Practise every day, find a music school near you, and keep lessons, teachers and family in one app. Free to start.',
    },
    students: {
      title: 'For students and parents',
      description: 'A practice timer, log and metronome for students, and a Family space for parents.',
    },
    teachers: {
      title: 'For teachers',
      description: 'Your students, lessons, homework and feedback in one place.',
    },
    schools: {
      title: 'Music Journey for Schools',
      description: 'Run your music school from one place: rooms, schedule, teachers, students and courses.',
    },
    pricing: {
      title: 'Pricing',
      description: 'Free to start. Student Premium, Teacher Premium and plans for music schools.',
    },
    help: { title: 'Help centre', description: 'Answers about Music Journey, Premium, schools and your account.' },
    questions: { title: 'Questions and answers', description: '40 questions about Music Journey, answered.' },
    contact: { title: 'Contact us', description: 'Write to the Music Journey team.' },
    getApp: { title: 'Get the app', description: 'Music Journey for iPhone, iPad and Android.' },
    legal: { title: 'Legal documents', description: 'Terms, privacy and the other Music Journey documents.' },
    notFound: { title: 'Page not found', description: 'This page is not here.' },
    open: { title: 'Open in the app', description: 'Open this link in the Music Journey app.' },
    metronome: {
      title: 'Metronome by Music Journey',
      description:
        'A mechanical metronome you can touch, with the timing of a digital one. Free, offline, no ads, no account.',
    },
  },

  home: {
    eyebrow: 'Music Journey',
    title: 'One home for learning music',
    lead: 'Practise every day, find a music school near you, and keep lessons, teachers and family in one app. Free to start.',
    audiencesTitle: 'Made for everyone in music lessons',
    audiences: {
      students: {
        title: 'For students and parents',
        text: "Practise, follow lessons and see your children's week. Learn and Family spaces.",
      },
      teachers: {
        title: 'For teachers',
        text: 'Your students, lessons, homework and feedback in one place. Teach space.',
      },
      schools: {
        title: 'For schools',
        text: 'Rooms, schedules, teachers, students and courses. Music Journey for Schools.',
      },
    },
    practice: {
      eyebrow: 'Practice',
      title: 'Practice that sticks',
      text: 'A timer, a log and a plan for what to practise next. Streaks and weekly charts keep you going.',
      points: [
        'Works on your own, no teacher needed',
        'A metronome you can touch, built in',
        'Your teacher sees what you practised',
      ],
      imageAlt: 'The practice timer in the Music Journey app',
    },
    discover: {
      eyebrow: 'Discover',
      title: 'Every music school in your city',
      text: 'Every school is on the map, even before it joins. Compare instruments, courses and reviews, then book a trial lesson.',
      imageAlt: 'The map of music schools in the Music Journey app',
    },
    family: {
      eyebrow: 'Family',
      title: 'Parents see the week at a glance',
      text: 'Lessons, practice and homework for each child. Young children open their own space on your phone.',
      imageAlt: 'The Family home screen in the Music Journey app',
    },
    featuresTitle: 'Everything in one app',
    features: [
      { icon: 'timer', title: 'Practice log and timer', text: 'Log minutes and pieces, with notes and recordings.' },
      { icon: 'local_fire_department', title: 'Streaks and charts', text: 'See your week, month and year of practice.' },
      { icon: 'assignment', title: 'Lessons and homework', text: 'Goals from your teacher, due by the next lesson.' },
      {
        icon: 'nest_clock_farsight_analog',
        title: 'A real metronome',
        text: 'A mechanical metronome you can touch, with sample-accurate sound.',
      },
      { icon: 'translate', title: 'Six languages', text: 'English, Español, Nederlands, Türkçe, Русский and فارسی.' },
      { icon: 'shield', title: 'Private by design', text: "No ads, no tracking. Children's profiles are never public." },
    ],
    startTitle: 'Start your music journey',
    startText:
      'Free on iPhone, iPad and Android. Premium unlocks everything, and schools start with a 1-month free trial.',
    forSchools: 'For schools',
  },

  students: {
    eyebrow: 'For students and parents',
    title: 'Practise better, and see the whole week',
    lead: 'Learn is your practice space. Family is where parents follow each child. One account, one app.',
    learn: {
      eyebrow: 'Learn',
      title: 'Your practice, your way',
      text: 'Use it alone or with a teacher or a school. The app shows what to practise next and keeps your streak.',
      points: [
        'Practice timer, log and notes',
        'Homework and goals from your teacher',
        'Lessons, cancellations and make-ups',
        'Charts, streaks and a real metronome',
      ],
      imageAlt: 'The Learn home screen in the Music Journey app',
    },
    family: {
      eyebrow: 'Family',
      title: 'For parents',
      text: 'See lessons, practice and homework for each child, approve sign-ups, and let young children use their own space on your phone.',
      points: [
        "Approve your child's account",
        'A weekly summary by email',
        'Second guardian, with your permission',
        "Children's profiles are never public",
      ],
      imageAlt: 'The Family home screen in the Music Journey app',
    },
    questions: ['free', 'need-teacher', 'child-approval', 'languages'],
  },

  teachers: {
    eyebrow: 'For teachers',
    title: 'Your students and lessons in one place',
    lead: 'Teach is your space for private students and the schools you work at.',
    teach: {
      eyebrow: 'Teach',
      title: 'A day of lessons, organised',
      text: 'Your schedule, attendance and notes for every lesson, and homework your students see right away.',
      points: [
        'Day and week schedule for all your schools',
        'Attendance and lesson notes',
        'Goals and homework, due by the next lesson',
        'See and comment on practice',
      ],
      imageAlt: 'The Teach home screen in the Music Journey app',
    },
    invite: {
      eyebrow: 'Students',
      title: 'Bring your own students',
      text: 'Invite private students with a link, or by email. Students can also invite you, even before you have an account.',
      imageAlt: 'The list of students in the Music Journey app',
    },
    hiring: {
      eyebrow: 'Work',
      title: 'Find schools that are hiring',
      text: 'Schools that are hiring show a badge on the map. Apply in the app and follow your applications.',
    },
  },

  schools: {
    eyebrow: 'Music Journey for Schools',
    title: 'Run your music school from one place',
    lead: 'The dashboard for owners, admins and receptionists, in the browser on any computer, tablet or phone. Teachers and students use the app.',
    startTrial: 'Start the 1-month free trial',
    claim: 'Claim your school',
    imageAlt: 'The Music Journey for Schools dashboard',
    featuresTitle: 'Everything a school runs on',
    features: [
      { icon: 'map', title: 'Your school plan', text: 'Buildings, floors and rooms on a live plan, a list, a timeline or a calendar.' },
      {
        icon: 'calendar_month',
        title: 'Schedule without clashes',
        text: 'Double bookings are blocked; seats, closures and noisy neighbours are warned.',
      },
      { icon: 'groups', title: 'Teachers and students', text: 'Rosters, invitations, receptionists and roles.' },
      { icon: 'library_music', title: 'Courses and packages', text: 'Private, group and workshop courses, lesson packages and make-up rules.' },
      { icon: 'campaign', title: 'Announcements', text: 'Reach teachers, students and parents in the app.' },
      { icon: 'payments', title: 'Money', text: 'Payments recorded at the desk, unpaid charges, receipts and teacher earnings.' },
    ],
    directory: {
      eyebrow: 'Already listed',
      title: 'Your school is probably on the map',
      text: 'We list every music school in a city from public data. Claim yours to edit it, show your courses and take trial bookings.',
      imageAlt: 'Claiming a school listing in the dashboard',
    },
    trial: {
      title: 'Free basics, Premium when you grow',
      text: 'The plan, rooms, schedule, people and courses are free. The School plan starts with 1 free month when you add a card. Nothing is charged before it ends, and you can cancel any time.',
      start: 'Start the free trial',
      pricing: 'See pricing',
    },
  },

  pricing: {
    eyebrow: 'Pricing',
    title: 'Free to start, Premium when you want more',
    lead: 'Choose who you are to see your plans. Prices in euros; the app shows the price in your currency before you buy.',
    audienceLabel: 'Plans for',
    audiences: { students: 'Students and parents', teachers: 'Teachers', schools: 'Schools' },
    periodLabel: 'Billing period',
    periods: { month: 'Monthly', quarter: '3 months', year: 'Yearly' },
    per: { month: 'a month', quarter: 'for 3 months', year: 'a year' },
    perMonth: '{price} a month',
    save: 'Save {n}%',
    saveUpTo: 'up to {n}% off',
    forever: 'forever',
    mostChosen: 'Most chosen',
    trialPeople: '2 months free to try. Renews until you cancel.',
    trialSchools: '1 month free when you add a card. Without VAT.',
    extraBranch: '{price} for each more branch, for the same period.',
    terms: 'Premium Subscription Terms',
    schoolTerms: 'School Terms',
    termsNote: 'Subscriptions renew at the end of each period until you cancel. Read the',
    verifiedTitle: 'Learning with a teacher or a school?',
    verifiedText: 'When your teacher has Teacher Premium or your school has a paid plan, they can verify you and you get Premium for free.',
    plans: {
      free: {
        name: 'Free',
        text: 'For learning on your own and with a school.',
        points: ['Practice timer and log', 'Metronome', 'Find schools on the map', 'Lessons with your school or teacher'],
        cta: 'Get the app',
      },
      student: {
        name: 'Student Premium',
        text: 'Everything for learning, for every space of your account and the children you manage.',
        points: [
          'Full history and year charts',
          'Unlimited recordings and attachments',
          'All metronome sounds and woods',
          'Practice export',
        ],
        cta: 'Get Premium',
      },
      teacherFree: {
        name: 'Free',
        text: 'For teaching your own students, as long as you like.',
        points: ['Your students and their practice', 'Lessons, attendance and notes', 'Homework and feedback', 'Job openings at schools'],
        cta: 'Get the app',
      },
      teacher: {
        name: 'Teacher Premium',
        text: 'Everything in Student Premium, plus tools for private teachers.',
        points: [
          'Free Premium for up to 40 of your students',
          'Unlimited recordings in feedback and homework',
          'Your own books with PDFs',
          'Progress of all your students',
        ],
        cta: 'Get Teacher Premium',
      },
      schoolFree: {
        name: 'Free',
        text: 'The basics to run your school, free for as long as you like.',
        points: ['Your building, rooms and floor plan', 'Weekly schedule with conflict checks', 'Teachers, students and courses', 'Your listing on the map'],
        cta: 'Claim your school',
      },
      school: {
        name: 'School plan',
        text: 'Everything in Free, plus:',
        points: [
          'Free Premium for all your students',
          'Find a room, insights, inventory and the lobby screen',
          'Renewals list, reminders and practice room booking',
          'Priority on the map and your own colours',
        ],
        cta: 'Start free trial',
      },
      team: {
        name: 'School Team',
        text: 'Everything in the School plan, plus Teacher Premium for your teachers:',
        points: [
          'Teacher Premium for up to 20 teachers',
          'Your teachers verify their own private students',
          'Free Premium for all your students',
          'Choose who gets a seat, or cover new teachers by itself',
        ],
        cta: 'Start free trial',
      },
    },
    questions: ['cancel', 'cover-children', 'verified-free', 'school-teachers', 'school-trial'],
  },

  help: {
    eyebrow: 'Help',
    title: 'How can we help?',
    topicsTitle: 'Topics',
    topics: [
      { id: 'getting-started', icon: 'rocket_launch', title: 'Getting started', text: 'Accounts, sign-in, spaces' },
      { id: 'practice', icon: 'timer', title: 'Practice', text: 'Timer, log, metronome, streaks' },
      { id: 'parents', icon: 'family_restroom', title: 'Family', text: 'Children, approval, child view' },
      { id: 'teachers', icon: 'piano', title: 'Teaching', text: 'Students, lessons, homework' },
      { id: 'schools', icon: 'apartment', title: 'Schools', text: 'Dashboard, rooms, schedule, claiming' },
      { id: 'premium', icon: 'workspace_premium', title: 'Premium and payments', text: 'Plans, renewal, refunds' },
      { id: 'privacy', icon: 'shield', title: 'Privacy and safety', text: 'Your data, reporting, blocking' },
      { id: 'problems', icon: 'help', title: 'Problems', text: 'Sign-in email, countries, updates' },
    ],
    popularTitle: 'Popular questions',
    popular: ['child-approval', 'cancel', 'claim', 'no-email', 'delete-account'],
    contact: 'Contact us',
  },

  article: {
    breadcrumb: ['Help', 'Family'],
    title: "How do I approve my child's account?",
    updated: 'Updated 28 December 2026 | 2 minute read',
    intro:
      'When a child under the age of consent in their country signs up, we email the parent they named. Their account waits until you approve it.',
    steps: [
      'Open the email "Approve your child\'s account" and tap Review.',
      'Sign in or create your account with the same email.',
      "Check your child's name and birth date, then tap Approve. You become their parent in the Family space.",
    ],
    outro:
      'If you do nothing, the sign-up is removed after 14 days. You can withdraw your approval at any time in Family, then your child, then Settings.',
    related: 'Related',
    relatedLinks: { childView: 'Child view on your phone', guardian: 'Add a second guardian', legal: 'Children and Parents (legal)' },
  },

  questions: {
    eyebrow: 'Help',
    title: 'Questions and answers',
    topicsTitle: 'Topics',
    groups: [
      {
        id: 'getting-started',
        icon: 'rocket_launch',
        title: 'Getting started',
        items: [
          {
            id: 'what-is',
            q: 'What is Music Journey?',
            a: 'One app for learning music. Students track their practice, follow lessons and find music schools on a map. Parents follow their children, teachers run their lessons, and schools manage everything in Music Journey for Schools, the dashboard in the web browser.',
          },
          {
            id: 'free',
            q: 'Is Music Journey free?',
            a: 'Yes. Everyone can use the free features: the practice timer and log, the metronome, the map of music schools and lessons with your school or teacher. Premium unlocks extra features and covers every space of your account and the children you manage. In some versions of Music Journey everything is free; then there is nothing to buy and the app tells you.',
          },
          {
            id: 'no-account',
            q: 'Can I try it without an account?',
            a: 'Yes. Tap Skip on the Welcome screen. You can look at the map, use the metronome and practise. When you create an account later, the app offers to add the practice saved on your phone.',
          },
          {
            id: 'sign-in',
            q: 'How do I sign in? Is there a password?',
            a: 'There is no password. Enter your email and we send you a code, or use Sign in with Apple or Google.',
          },
          {
            id: 'spaces',
            q: 'What are spaces?',
            a: 'One account, several spaces: Learn for students, Family for parents, Teach for teachers and School for school staff. Add a space in Settings at any time; your name and photo are the same in every space. Family, Teach and School are for adults only.',
          },
          {
            id: 'languages',
            q: 'Which languages and devices?',
            a: 'English, Español, Nederlands, Türkçe, Русский and فارسی. The app runs on iPhone, iPad, Android phones and tablets, including foldables. Music Journey for Schools runs in the browser on any computer, tablet or phone.',
          },
          {
            id: 'share-device',
            q: 'Can my family share one phone or tablet?',
            a: "Yes. Up to 5 accounts can be signed in on the same device, each with its own data. Young children without their own login use the child view on a parent's phone.",
          },
        ],
      },
      {
        id: 'practice',
        icon: 'timer',
        title: 'Practice',
        items: [
          {
            id: 'need-teacher',
            q: 'Do I need a teacher or a school?',
            a: 'No. Music Journey works on your own. When you join a school or invite a teacher later, your practice history is already there.',
          },
          {
            id: 'what-log',
            q: 'What can I log?',
            a: 'Date, instrument, duration (with the timer or by hand), notes and what you practised, for example "Scales, C major" with minutes per item. Recordings, photos and documents can be attached.',
          },
          {
            id: 'who-sees',
            q: 'Who can see my practice?',
            a: "Only you, your parents if you are a child, and the teachers and schools you learn with. Children's practice is never public.",
          },
          {
            id: 'metronome',
            q: 'Is there a metronome?',
            a: 'Yes. A mechanical metronome you can touch, with sample-accurate sound. The practice button on every screen opens it, and a practice bar stays visible while it runs. It is also a free app of its own.',
          },
          {
            id: 'invite-teacher',
            q: 'Can I invite my teacher?',
            a: 'Yes, even if your teacher has no account yet. Share an invitation from your phone, or let us send one email for you.',
          },
        ],
      },
      {
        id: 'parents',
        icon: 'family_restroom',
        title: 'Parents and children',
        items: [
          {
            id: 'child-approval',
            q: 'Does my child need my approval?',
            a: 'Children under the age of digital consent in their country need a parent to approve their account, for example under 18 in Türkiye, 16 in the Netherlands and 14 in Austria. We email the parent a link to approve or decline. If nobody approves within 14 days, the account and its data are deleted.',
          },
          {
            id: 'child-no-email',
            q: 'My child has no email address. What now?',
            a: 'Create a managed profile in Family. Your child signs in on a device with a code or QR code, or uses your phone in the child view. Their practice and homework count for them.',
          },
          {
            id: 'second-parent',
            q: 'Can a second parent join?',
            a: 'Yes. Invite up to 4 guardians per child, as a manager who can change things or as a viewer who can only see.',
          },
          {
            id: 'see-everything',
            q: 'Can I see everything my child writes?',
            a: 'Under 13, yes. From 13, a child can mark a note or recording as "Just for me": you still see that practice happened, but not the note or recording.',
          },
          {
            id: 'withdraw',
            q: 'Can I withdraw my approval?',
            a: 'Yes, at any time in Family. Your child is signed out at once and the data is deleted after 30 days. Once a child with their own login reaches the age of digital consent, the decision is theirs.',
          },
          {
            id: 'child-safe',
            q: 'Is my child safe on Music Journey?',
            a: "Children's profiles are never public and cannot be found in search. There is no private chat between adults and children, no advertising, and we do not sell data. Teachers and schools only see children who learn with them.",
          },
        ],
      },
      {
        id: 'teachers',
        icon: 'piano',
        title: 'Teachers',
        items: [
          {
            id: 'private-students',
            q: 'Can I use Music Journey with private students?',
            a: 'Yes. The Teach space works for private students and for every school you teach at. Invite students with a link or by email.',
          },
          {
            id: 'homework',
            q: 'How do homework and goals work?',
            a: 'Choose practice items, a deadline (usually the next lesson), an optional weekly minutes target and instructions. Your students see them right away and you see what they practised.',
          },
          {
            id: 'teaching-work',
            q: 'How do I find teaching work?',
            a: 'Schools that are hiring show a badge on the map. Apply in the app with your instruments, experience and availability, and follow your applications in My applications.',
          },
        ],
      },
      {
        id: 'schools',
        icon: 'apartment',
        title: 'Music schools',
        items: [
          {
            id: 'on-map',
            q: 'My school is on the map, but we never signed up. Why?',
            a: 'We list music schools from public information so students can find every school in their city. You can claim the listing, ask us to correct it, or ask us to remove it.',
          },
          {
            id: 'claim',
            q: 'How do I claim my school?',
            a: "Find your school and tap Claim. We check every claim before we approve it and may ask for proof, such as a business registration or an email address on your school's own domain.",
          },
          {
            id: 'school-trial',
            q: 'How does the school trial work?',
            a: 'A 1-month free trial starts when you add a payment method. We remind you before it ends. If you do not cancel, the paid plan starts and renews each month, every 3 months or each year until you cancel.',
          },
          {
            id: 'who-uses',
            q: 'Who uses Music Journey for Schools?',
            a: 'Owners, admins and receptionists use the dashboard; teachers and students use the app. The owner invites staff, and everyone uses their own account.',
          },
          {
            id: 'data-owner',
            q: "Who owns my students' data?",
            a: 'Your school is the controller of the data you add about students, parents and staff, and we are your processor. Our Data Processing Agreement is part of the School Terms.',
          },
          {
            id: 'payments-at-desk',
            q: 'Can families pay the school in the app?',
            a: 'Not for now. Families pay your school at the desk, by cash, card or transfer, and you record it in Music Journey. Music Journey does not receive or hold that money and charges no fee on it.',
          },
          {
            id: 'close-school',
            q: 'What if a payment fails, or we close the school?',
            a: 'After a failed payment we try again and tell you; after 14 days the school may go back to the free features, and your data stays. If you close the school, download your data first; we delete it within 30 days.',
          },
        ],
      },
      {
        id: 'premium',
        icon: 'workspace_premium',
        title: 'Premium and payments',
        items: [
          {
            id: 'premium-includes',
            q: 'What does Premium include?',
            a: 'The app shows which features are part of Premium before you buy. One subscription covers every space of your account.',
          },
          {
            id: 'price',
            q: 'How much does it cost?',
            a: 'Student Premium and Teacher Premium each cost €4.99 a month, €12.99 for 3 months or €39.99 a year, all with 2 free months to try. The app shows the price in your currency, with VAT, before you buy. Prices can differ per country.',
          },
          {
            id: 'cover-children',
            q: 'Does one Premium cover my children?',
            a: 'Yes. Premium covers every space of your account and the children you manage in Family.',
          },
          {
            id: 'verified-free',
            q: 'Is Premium free when I learn with a teacher or a school?',
            a: 'Yes. When your teacher has Teacher Premium and verifies you, or your school has a School plan and links your account, you get Premium for free while you learn with them.',
          },
          {
            id: 'school-teachers',
            q: 'Do teachers at a school pay for Teacher Premium?',
            a: 'Not when the school has the School Team plan: it gives Teacher Premium to up to 20 of its teachers. Teachers can still buy it themselves for their private students.',
          },
          {
            id: 'cancel',
            q: 'How do I cancel?',
            a: 'iPhone and iPad: Settings, your name, Subscriptions, Music Journey. Android: Google Play, Profile, Payments and subscriptions. You keep Premium until the end of the paid period, and your data stays.',
          },
          {
            id: 'delete-cancels',
            q: 'Does deleting the app or my account cancel Premium?',
            a: 'No. Cancel the subscription in the App Store or Google Play too.',
          },
          {
            id: 'refund',
            q: 'How do I get a refund?',
            a: 'Purchases in the app go through Apple or Google, and they handle refunds: reportaproblem.apple.com, or Order history in Google Play.',
          },
        ],
      },
      {
        id: 'privacy',
        icon: 'shield',
        title: 'Privacy and your account',
        items: [
          { id: 'ads', q: 'Do you show ads or sell my data?', a: 'No. We show no advertising and never sell data.' },
          { id: 'download', q: 'Can I download my data?', a: 'Yes. Settings, then Download my data.' },
          {
            id: 'delete-account',
            q: 'How do I delete my account?',
            a: 'Settings, Account, Delete account. Without the app, email privacy@musicjourney.app from your account address. You can change your mind for 30 days; after that your personal data is deleted.',
          },
          {
            id: 'report',
            q: 'How do I report a problem or unsafe behaviour?',
            a: 'Use Report in the menu on any profile, message or content. Reports about children are handled first. You can also write to safety@musicjourney.app.',
          },
          {
            id: 'cookies',
            q: 'Do you use cookies?',
            a: 'Only the cookies needed to keep you signed in. No advertising or tracking cookies, so there is no cookie banner.',
          },
        ],
      },
      {
        id: 'problems',
        icon: 'help',
        title: 'Problems',
        items: [
          {
            id: 'no-email',
            q: 'I did not get the sign-in email',
            a: 'Check your spam folder and that the address is spelled right, wait a minute, then ask for a new code. Still nothing? Write to support@musicjourney.app.',
          },
          {
            id: 'country',
            q: 'The app says it is not available in my country',
            a: 'Music Journey opens country by country. If it is not available where you live yet, the app tells you; we are adding countries.',
          },
          {
            id: 'update',
            q: 'The app asks me to update',
            a: 'A new version is needed to keep working with our servers. Update in the App Store or Google Play.',
          },
        ],
      },
    ],
  },

  contact: {
    eyebrow: 'Help',
    title: 'Contact us',
    lead: 'Answers in English, Español, Nederlands, Türkçe, Русский and فارسی.',
    name: 'Your name',
    optional: 'optional',
    email: 'Your email',
    emailHelp: 'We answer to this address.',
    topic: 'Topic',
    topics: [
      { value: 'app', label: 'Help with the app' },
      { value: 'family', label: 'Family and children' },
      { value: 'teaching', label: 'Teaching' },
      { value: 'schools', label: 'Music schools' },
      { value: 'premium', label: 'Premium' },
      { value: 'other', label: 'Something else' },
    ],
    message: 'Message',
    messageHelp: 'At least 10 characters.',
    note: 'We use your name, email and message only to answer you. Details in the',
    send: 'Send message',
    sending: 'Sending...',
    sentTitle: 'Message sent',
    sentText: 'Thank you. We usually answer within two working days, from support@musicjourney.app.',
    another: 'Send another message',
    errorInvalid: 'Check your email address, and write a message of at least 10 characters.',
    errorTooMany: 'Too many messages from your connection. Try again later.',
    errorFailed: 'Your message could not be sent.',
    errorFallback: 'Try again, or write to us directly:',
    otherTitle: 'Other ways',
    other: [
      { icon: 'mail', title: 'support@musicjourney.app', text: 'Help with the app and your account' },
      { icon: 'shield', title: 'privacy@musicjourney.app', text: 'Your data and your rights' },
      { icon: 'report', title: 'safety@musicjourney.app', text: 'Safety concerns about a child' },
      { icon: 'flag', title: 'Report a safety problem', text: 'In the app: the menu on any profile or message, then Report' },
    ],
  },

  getApp: {
    title: 'Get Music Journey',
    text: 'Music Journey is coming to iPhone, iPad and Android. The apps open country by country; this page links to the stores as soon as they are live.',
    schoolsTitle: 'Music Journey for Schools',
    schoolsText: 'The dashboard runs in the browser. It opens together with the apps.',
    metronomeTitle: 'Already here: the Metronome',
    metronomeText: 'Our free mechanical metronome, offline and without ads.',
    metronomeCta: 'See the Metronome',
  },

  open: {
    title: 'Open in the app',
    leads: {
      generic: 'This link opens the Music Journey app.',
      signIn: 'This link signs you in to the Music Journey app, on the phone or tablet where you asked for it.',
      invite: 'This link opens your invitation in the Music Journey app.',
    },
    openButton: 'Open Music Journey',
    phoneHint: 'Open the link on the phone or tablet where Music Journey is installed.',
    getTitle: 'No app yet?',
    getText: 'Get Music Journey from the store, then open the link again.',
    staffTitle: 'Do you work at a music school?',
    staffText: 'Owners, admins and receptionists can also work in Music Journey for Schools, in the browser.',
    staffCta: 'Open Music Journey for Schools',
  },

  notFound: {
    code: '404',
    title: 'This page is not here',
    text: 'The link may be old, or the page may have moved.',
    home: 'Go to the home page',
  },

  legal: {
    eyebrow: 'Legal',
    title: 'Legal documents',
    lead: 'The same documents as in the app, in all six languages. Last updated 28 December 2026.',
    everyone: 'For everyone',
    schools: 'For music schools',
    documents: 'Documents',
    docs: {
      terms: { title: 'Terms of Service', text: 'Rules for using Music Journey' },
      privacy: { title: 'Privacy Policy', text: 'What we collect, why, and your rights' },
      children: { title: 'Children and Parents', text: 'Age rules and parent approval' },
      community: { title: 'Community Guidelines', text: 'What is allowed, report and block' },
      childSafety: { title: 'Child Safety Standards', text: 'Zero tolerance, how we act' },
      premiumTerms: { title: 'Premium Subscription Terms', text: 'Price, renewal, cancelling, refunds' },
      deleteAccount: { title: 'Delete Your Account and Data', text: 'How deleting works, what is kept' },
      cookies: { title: 'Cookie Policy', text: 'Only cookies needed to sign in' },
      legalNotice: { title: 'Legal Notice', text: 'Who runs Music Journey, contact' },
      schoolTerms: { title: 'School Terms', text: 'For music schools using Music Journey' },
      dpa: { title: 'Data Processing Agreement', text: 'How we process school data' },
    },
  },

  metronome: {
    eyebrow: 'Metronome by Music Journey',
    title: 'A metronome you can touch',
    lead: 'A mechanical metronome with the timing of a digital one. Grab the weight, swing the rod, wind the key. Free, offline, no ads and no account.',
    getIt: 'Get it on Google Play',
    imageAlt: 'The Metronome app with its wooden pendulum',
    featuresTitle: 'Everything a musician needs to keep time',
    features: [
      {
        icon: 'touch_app',
        title: 'Feels like the real thing',
        text: 'Slide the weight to every Maelzel mark, pull the rod aside to start, catch it to stop.',
      },
      {
        icon: 'graphic_eq',
        title: 'Sample-accurate timing',
        text: 'Every click is placed on the audio clock, never late, even at 208 BPM.',
      },
      {
        icon: 'music_note',
        title: 'Any metre and accent',
        text: '1 to 16 beats, beat units from 1/2 to 1/16, and strong, normal, soft or silent beats.',
      },
      {
        icon: 'stacked_line_chart',
        title: 'Subdivisions and polyrhythms',
        text: 'Eighths, triplets, swing, gallop and more, plus a polyrhythm layer.',
      },
      { icon: 'trending_up', title: 'Trainers', text: 'Speed trainer, gap trainer and random silence to build a steady inner pulse.' },
      { icon: 'bookmarks', title: 'Presets and timer', text: 'Save your tempos, set a stop timer and see your practice time.' },
      { icon: 'translate', title: 'Six languages', text: 'English, Español, Nederlands, Türkçe, Русский and فارسی, light and dark.' },
      { icon: 'wifi_off', title: 'Private and offline', text: 'No account, no ads, no tracking. Your settings stay on your device.' },
    ],
    privacyTitle: 'Your privacy',
    privacyText:
      'The Metronome works fully offline. If something goes wrong, the app may send a technical error report without any personal data, so we can fix it.',
    legalTitle: 'Metronome documents',
    privacyPolicy: 'Metronome Privacy Policy',
    terms: 'Metronome Terms of Use',
    partOf: 'Part of Music Journey',
    partOfText: 'The Metronome is also built into the Music Journey app, next to the practice timer and log.',
  },
};

export default en;
