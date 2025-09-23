// app/routes/_index.tsx
import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
   ========================================================= */
export function meta({}: Route.MetaArgs) {
  const title =
    "I Love Calendars | Free Printable Habit Calendars, Kids School Calendars, Event Release Calendars, and Seasonal Countdown Calendars (PDF)";
  const description =
    "Download free printable calendars and planners. Habit and goal tracking calendars, workout calendars, study calendars, meal planning calendars, kids school calendars, classroom days-of-the-week charts, anime release calendars, sports fixtures calendars, gaming event calendars, Advent and Halloween countdown calendars, and birthday countdown calendars. All in printable PDF.";
  const url = "https://ilovecalendars.com/";
  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "printable calendar",
        "printable calendar PDF",
        "habit calendar",
        "goal tracking calendar",
        "workout calendar template",
        "study calendar printable",
        "meal planning calendar",
        "kids school calendar",
        "days of the week for kids",
        "calendar coloring pages",
        "classroom calendar printable",
        "anime release calendar 2025",
        "sports fixtures calendar",
        "gaming event calendar",
        "esports tournament calendar",
        "advent calendar generator",
        "halloween countdown calendar",
        "birthday countdown calendar",
        "vacation countdown calendar",
        "weekly planner PDF",
        "monthly calendar PDF",
        "yearly calendar printable",
        "academic calendar printable",
        "cute pastel calendar",
        "kawaii calendar",
        "minimalist calendar",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#fce7f3" },
  ];
}

/* =========================================================
   LOADER
   ========================================================= */
export function loader({ context }: Route.LoaderArgs) {
  return json({
    message: context.VALUE_FROM_EXPRESS,
    nowISO: new Date().toISOString(),
  });
}

/* =========================================================
   PAGE
   ========================================================= */
export default function Home({
  loaderData: { nowISO, message },
}: Route.ComponentProps) {
  /* ---------- Primary JSON-LD graph ---------- */
  const jsonLdRoot = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "I Love Calendars",
        url: "https://ilovecalendars.com/",
        description:
          "Free printable calendars and planners. Habit tracking calendars, kids school calendars, niche event release calendars, and seasonal countdown calendars in printable PDF.",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://ilovecalendars.com/?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        name: "I Love Calendars",
        url: "https://ilovecalendars.com/",
        logo: "https://ilovecalendars.com/logo.png",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://ilovecalendars.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Calendars",
            item: "https://ilovecalendars.com/calendars",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Are these calendars free to download?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Most calendars and planners are free printable PDFs for personal use. Please check each template page for any specific license notes.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer dated and undated calendars?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We publish dated monthly and yearly calendars and also provide undated layouts so you can reuse the template every year.",
            },
          },
          {
            "@type": "Question",
            name: "Which paper sizes do you support?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Templates are optimized for US Letter and A4. Many sets include tips to scale for Half-Letter and A5, which work well for binders and planners.",
            },
          },
          {
            "@type": "Question",
            name: "Do you have cute pastel and minimalist themes?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We create kawaii pastel styles for cozy planners and clean minimalist black and white designs that save ink.",
            },
          },
          {
            "@type": "Question",
            name: "Can I request a calendar style or theme?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We welcome requests. Send your idea and we will try to add it to an upcoming release if it fits our content roadmap.",
            },
          },
        ],
      },
    ],
  };

  /* ---------- Secondary JSON-LD blocks to boost topical coverage ---------- */
  const jsonLdHowToPrint = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Print a Calendar PDF at Home",
    description:
      "Step by step instructions for printing calendar PDFs on US Letter and A4 paper with crisp grid lines and correct margins.",
    supply: [
      { "@type": "HowToSupply", name: "Printable calendar PDF" },
      { "@type": "HowToSupply", name: "Printer paper 90–120 gsm" },
      { "@type": "HowToSupply", name: "Binder rings or clipboard (optional)" },
    ],
    tool: [{ "@type": "HowToTool", name: "Home printer" }],
    step: [
      {
        "@type": "HowToStep",
        name: "Download the PDF",
        text: "Choose the template size for US Letter or A4 and download the PDF to your device.",
      },
      {
        "@type": "HowToStep",
        name: "Open Print Dialog",
        text: "Open the PDF in a viewer and select Print. Set orientation and page range as needed.",
      },
      {
        "@type": "HowToStep",
        name: "Fit to Printable Area",
        text: "Enable Fit to printable area to avoid clipping. Keep margins consistent for cleaner edges.",
      },
      {
        "@type": "HowToStep",
        name: "Quality and Paper",
        text: "Choose High quality and the correct paper type. For wall calendars, use thicker matte paper.",
      },
      {
        "@type": "HowToStep",
        name: "Bind and Display",
        text: "Use a clipboard, binder rings, or a simple staple at the top edge. Hang or place on a desk.",
      },
    ],
  };

  const jsonLdItemLists = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Habit and Goal Calendar Templates",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "30-Day Workout Calendar",
            url: "https://ilovecalendars.com//workout-30-day",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "12-Week Training Plan Calendar",
            url: "https://ilovecalendars.com//workout-12-week",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Study Planner Calendar",
            url: "https://ilovecalendars.com//study-planner",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Exam Countdown Calendar",
            url: "https://ilovecalendars.com//exam-countdown",
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Weekly Meal Planning Calendar",
            url: "https://ilovecalendars.com//meal-planning-weekly",
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Monthly Goal Tracking Calendar",
            url: "https://ilovecalendars.com//monthly-goal-tracker",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Kids and School Calendar Templates",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Printable School Year Calendar",
            url: "https://ilovecalendars.com//school-year",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Days of the Week Calendar for Kids",
            url: "https://ilovecalendars.com//days-of-the-week",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Calendar Coloring Pages",
            url: "https://ilovecalendars.com//calendar-coloring-pages",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Teacher Lesson Plan Calendar",
            url: "https://ilovecalendars.com//teacher-lesson-calendar",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Event Release Calendars",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Anime Release Calendar 2025",
            url: "https://ilovecalendars.com//anime-2025",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Sports Fixtures Printable Calendar",
            url: "https://ilovecalendars.com//sports-fixtures",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Gaming Event and Launch Calendar",
            url: "https://ilovecalendars.com//gaming-launches",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Conventions and Expos Calendar",
            url: "https://ilovecalendars.com//conventions",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Seasonal Countdown Calendars",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Advent Calendar Generator",
            url: "https://ilovecalendars.com//advent-generator",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Halloween Countdown Calendar",
            url: "https://ilovecalendars.com//halloween-countdown",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Birthday Countdown Calendar",
            url: "https://ilovecalendars.com//birthday-countdown",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Vacation Countdown Planner",
            url: "https://ilovecalendars.com//vacation-countdown",
          },
        ],
      },
    ],
  };

  /* =========================================================
     RENDER
     ========================================================= */
  return (
    <main className="bg-pink-50/30 text-rose-900">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdRoot) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHowToPrint) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdItemLists) }}
      />

      {/* =========================================================
          TOP BAR
          ========================================================= */}
      <div className="w-full border-b border-pink-100 bg-pink-50/50">
        <div className="mx-auto max-w-6xl px-4 py-2 text-sm text-rose-700">
          New printable sets are on the way. Last updated{" "}
          {new Date(nowISO).toLocaleDateString()}
          {message ? <span className="sr-only"> {message}</span> : null}
        </div>
      </div>

      {/* =========================================================
          HERO
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-rose-900">
              Free Printable Calendars and Planners
            </h1>
            <p className="mt-4 text-lg text-rose-800">
              Download habit calendars, goal tracking calendars, kids school
              calendars, event release calendars, and seasonal countdown
              calendars in printable PDF. Plan workouts, study sessions, meals,
              school activities, anime releases, sports fixtures, gaming
              launches, Advent, Halloween, birthdays, and vacations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/"
                className="rounded-xl bg-rose-600 px-4 py-2 text-white shadow hover:bg-rose-700"
              >
                Habit Calendars
              </a>
              <a
                href="/"
                className="rounded-xl border border-rose-300 bg-white px-4 py-2 text-rose-800 shadow-sm hover:bg-rose-50"
              >
                Kids Calendars
              </a>
              <a
                href="/"
                className="rounded-xl border border-rose-300 bg-white px-4 py-2 text-rose-800 shadow-sm hover:bg-rose-50"
              >
                Event Calendars
              </a>
              <a
                href="/"
                className="rounded-xl border border-rose-300 bg-white px-4 py-2 text-rose-800 shadow-sm hover:bg-rose-50"
              >
                Seasonal Countdowns
              </a>
            </div>
          </div>

          {/* Right side promo card */}
          <div className="w-full">
            <div className="rounded-3xl border border-pink-200 bg-white/70 p-5 shadow-sm">
              <h2 className="text-base font-semibold text-rose-900">
                Popular This Month
              </h2>
              <ul className="mt-3 grid gap-2 text-sm text-rose-800 sm:grid-cols-2">
                <li>• Workout Calendar 30-Day Challenge (PDF)</li>
                <li>• Student Study Planner Calendar</li>
                <li>• Weekly Meal Planning Calendar and Grocery List</li>
                <li>• Kids Days of the Week Classroom Calendar</li>
                <li>• Anime Release Calendar 2025 by Season</li>
                <li>• Advent Countdown Calendar Generator</li>
              </ul>
              <a
                href="#featured"
                className="mt-4 inline-block rounded-lg bg-rose-100 px-3 py-1 text-xs font-medium text-rose-800 hover:bg-rose-200"
              >
                See Featured Templates →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          QUICK CATEGORY GRID
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-bold text-rose-900">Browse by Category</h2>
        <p className="mt-2 text-rose-800">
          All templates are free to download as PDF. Designed for A4 and US
          Letter. Choose a category and start planning today.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="/"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Habit and Goals
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Workout, study, meal planning, daily streaks, monthly goal
              trackers, yearly overview calendars.
            </p>
          </a>

          <a
            href="/"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Kids and School
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Printable school calendars, days of the week charts, calendar
              coloring pages, teacher lesson calendars.
            </p>
          </a>

          <a
            href="/"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">Events</h3>
            <p className="mt-2 text-sm text-rose-800">
              Anime releases, sports fixtures, gaming events, convention and
              expo calendars for hobby communities.
            </p>
          </a>

          <a
            href="/"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Seasonal and Countdown
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Advent calendar generator, Halloween countdown, birthday
              countdown, vacation countdown planner.
            </p>
          </a>
        </div>
      </section>

      {/* =========================================================
          FEATURED TEMPLATES GRID
          ========================================================= */}
      <section id="featured" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-bold text-rose-900">
          Featured Printable Calendars
        </h2>
        <p className="mt-2 text-rose-800">
          A curated set of popular calendar PDFs you can download and print
          today. Each template is designed for clarity and ink-friendly use.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* 9 featured cards to increase on-page content and internal link structure */}
          <a
            href="//workout-30-day"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Workout Calendar 30-Day Challenge
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Build momentum with a simple 30-day tracker for daily workouts and
              rest days. Printable PDF in minimalist and pastel styles.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//study-planner"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Student Study Planner Calendar
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Calendar layout with assignment and revision blocks that help you
              plan exam weeks and project milestones.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//meal-planning-weekly"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Weekly Meal Planning Calendar
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Plan breakfast, lunch, dinner, and snacks with a clean weekly
              layout. Includes an attached grocery list.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//days-of-the-week"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Days of the Week Calendar for Kids
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Classroom friendly chart with big letters and cheerful accents.
              Supports weekday routines and morning meetings.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//calendar-coloring-pages"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Calendar Coloring Pages Pack
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Printable monthly pages with bold lines for easy coloring. Great
              for kids, art lessons, and creative classrooms.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//anime-2025"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Anime Release Calendar 2025
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Seasonal grid for upcoming series and movies. Print friendly with
              space for notes and favorites.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//gaming-launches"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Gaming Event and Launch Calendar
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Track major releases, updates, and eSports brackets. Monthly
              layouts with quick-glance markers.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//advent-generator"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Advent Calendar Generator
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Create a custom Advent layout with daily prompts. Print friendly
              and perfect for classroom and family traditions.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>

          <a
            href="//birthday-countdown"
            className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Birthday Countdown Calendar
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Keep the excitement going with a daily countdown. Simple layout
              with note space and sticker icons.
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-rose-700">
              Download PDF →
            </span>
          </a>
        </div>

        <div className="mt-6 rounded-2xl border border-pink-200 bg-rose-50/60 p-4 text-sm text-rose-900">
          <strong>Tip:</strong> Most featured templates include both minimalist
          black and white and pastel color styles, plus Monday and Sunday start
          options for regional preferences.
        </div>
      </section>

      {/* =========================================================
          HABIT AND GOAL CALENDARS SECTION
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-bold text-rose-900">
          Habit and Goal Tracking Calendars
        </h2>
        <p className="mt-2 text-rose-800">
          Structure your routines with printable calendars that focus on daily
          checkmarks and simple summaries. Use these layouts to build fitness
          streaks, plan study sessions, schedule meals, and track monthly goals.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Workout Calendars
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>30-Day challenge calendars with rest day markers.</li>
              <li>12-week training calendars for splits and cycles.</li>
              <li>Yearly overview with monthly highlight boxes.</li>
              <li>Simple weight and reps notes alongside daily cells.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Choose minimalist for ink saving or pastel for extra motivation.
              Both versions provide clean grid rhythm for quick scanning.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Study Calendars
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Semester calendars with assignment due boxes.</li>
              <li>Exam countdown layouts that visualize revision blocks.</li>
              <li>Weekly planner with subject sections and time blocks.</li>
              <li>Daily streak tracker for reading and practice problems.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Academic versions align to August through July. ISO week options
              are available for consistent scheduling.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Meal Planning Calendars
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Weekly menus with breakfast, lunch, dinner rows.</li>
              <li>Attached grocery list panel with checkboxes.</li>
              <li>Monthly overview for batch cooking and leftovers.</li>
              <li>Simple allergy or preference notes at the top border.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Works well for family planning. Ink friendly lines maintain
              legibility after photocopying.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Monthly Goal Trackers
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Daily chains for habit streaks and progress checks.</li>
              <li>Priority boxes and weekly checkpoint prompts.</li>
              <li>End of month summary row for quick reflections.</li>
              <li>Space for milestone stickers and icons.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Reuse undated versions every month. Print several copies at once
              to keep a consistent workflow.
            </p>
          </article>
        </div>
      </section>

      {/* =========================================================
          KIDS AND EDUCATIONAL SECTION
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="kids">
        <h2 className="text-2xl font-bold text-rose-900">
          Kids and Educational Calendars
        </h2>
        <p className="mt-2 text-rose-800">
          These printable calendars are made for classrooms and at-home learning
          spaces. Large type, bold grid lines, and clear headings keep
          everything readable at a glance.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              School Year Calendars
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Academic format from August through July.</li>
              <li>Holiday markers and parent conference dates.</li>
              <li>Assignment and field trip notes area.</li>
              <li>Weekly line for announcements and reminders.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Designed for bulletin boards and student binders. Works well with
              pastel and minimalist themes.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Days of the Week for Kids
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Large labels for Monday through Sunday.</li>
              <li>Weather and mood icons to teach daily routines.</li>
              <li>Magnet friendly layout for classroom boards.</li>
              <li>Printable reward stars and sticker sheets.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Great for morning meetings. Reprint pages as the class progresses
              through the year.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Calendar Coloring Pages
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Bold outlines for simple coloring activities.</li>
              <li>Seasonal icons and classroom friendly themes.</li>
              <li>Month headers with easy-to-read typography.</li>
              <li>Ink saving mode for bulk printing.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Combine with activity worksheets. Works nicely with kids planner
              kits and art projects.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Teacher Lesson Plan Calendars
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Weekly and monthly lesson planning pages.</li>
              <li>Attendance and grade log boxes.</li>
              <li>Parent contact and resource notes area.</li>
              <li>Term overview with milestone markers.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Clean grid rhythm improves readability on photocopies. Pastel
              accents help separate sections.
            </p>
          </article>
        </div>
      </section>

      {/* =========================================================
          EVENT CALENDARS SECTION
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="events">
        <h2 className="text-2xl font-bold text-rose-900">Event Calendars</h2>
        <p className="mt-2 text-rose-800">
          Follow your favorite categories with focused calendars. Each layout
          emphasizes quick scanning and open space for notes.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Anime Release Calendar
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Seasonal grouping for Winter, Spring, Summer, Fall.</li>
              <li>Title, platform, and premiere date cells.</li>
              <li>Favorite markers and backlog checkboxes.</li>
              <li>Minimal clutter for better readability.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Print a fresh page each season. Keep a yearly summary for quick
              reference.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Sports Fixtures Calendar
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Team, opponent, and score row for each game.</li>
              <li>Home, away, and neutral venue icons.</li>
              <li>Playoff brackets section with round markers.</li>
              <li>TV or streaming note cells for quick reminders.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Works for school teams and pro leagues. Create a binder of monthly
              pages to track an entire season.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Gaming Events and Launches
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Game title, platform, genre, and launch date fields.</li>
              <li>Patch notes and DLC reminder notes.</li>
              <li>eSports brackets with group stage and finals rows.</li>
              <li>Backlog list to manage wishlists and discounts.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Keep a running log for updates and rotations. Use the monthly
              overview to group events by publisher.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Conventions and Expos
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Event name, location, and travel dates.</li>
              <li>Badge pickup window and expo hall hours.</li>
              <li>Panel schedule and autograph slots.</li>
              <li>Budget and packing checklist integrated on the page.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Pair with the vacation countdown planner for trip prep and
              recovery days.
            </p>
          </article>
        </div>
      </section>

      {/* =========================================================
          SEASONAL COUNTDOWNS SECTION
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="seasonal">
        <h2 className="text-2xl font-bold text-rose-900">
          Seasonal Countdown Calendars
        </h2>
        <p className="mt-2 text-rose-800">
          Celebrate the moments that matter with simple countdowns and printable
          prompts. These calendars are designed to be fun and easy to share with
          family and friends.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Advent Calendar Generator
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Daily doors with custom text prompts.</li>
              <li>Printable layout for home and classroom use.</li>
              <li>Optional sticker sheet and small rewards tracker.</li>
              <li>Minimalist and pastel themes available.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Print once, then fill the boxes as you go. Add a small gift list
              to keep tasks organized.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Halloween Countdown Calendar
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>31-day countdown with costume and decor notes.</li>
              <li>Party menu panel and candy inventory boxes.</li>
              <li>Neighborhood route planning row for trick-or-treat.</li>
              <li>Simple checkboxes for to-dos and reminders.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Keep a copy on the fridge. Add a chore chart for pre-party cleanup
              and setup.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Birthday Countdown Calendars
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Daily countdown boxes for week or month timelines.</li>
              <li>Gift ideas, budget, and RSVP spaces.</li>
              <li>Menu, cake, and photo session planning rows.</li>
              <li>Printable thank-you checklist after the event.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Use the undated version for any month. Add a memory page for
              highlights.
            </p>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Vacation Countdown Planner
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Flight, hotel, and transport info blocks.</li>
              <li>Packing checklist with clothing and gear rows.</li>
              <li>Daily itinerary boxes for activities and meals.</li>
              <li>Budget tracker with deposit and tip notes.</li>
            </ul>
            <p className="mt-2 text-sm text-rose-800">
              Print a master copy and keep a digital backup. Add a recovery
              schedule for the week after the trip.
            </p>
          </article>
        </div>
      </section>

      {/* =========================================================
          PRINT TIPS SECTION
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="print-tips">
        <h2 className="text-2xl font-bold text-rose-900">
          Printing Tips and Paper Choices
        </h2>
        <p className="mt-2 text-rose-800">
          Get clean lines and accurate margins on every print. Follow these
          suggestions to reduce waste and improve readability.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Page Size and Fit
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Default formats are US Letter and A4. Use Fit to printable area
              when borders are tight. For Half-Letter or A5, scale to 50 to 70
              percent and test one page before bulk printing.
            </p>
          </div>

          <div className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Margins and Alignment
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Keep 0.25 to 0.5 inch margins for header and footer safety.
              Disable header and footer metadata in the print dialog to prevent
              unexpected text from overlapping the grid.
            </p>
          </div>

          <div className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Ink Friendly Options
            </h3>
            <p className="mt-2 text-sm text-rose-800">
              Choose minimalist black and white to save ink. Increase line
              weight if your printer runs light. Pastel accents can be faded by
              lowering color intensity.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-pink-200 bg-rose-50/60 p-4 text-sm text-rose-900">
          <strong>Pro Tip:</strong> For wall calendars, print on thicker matte
          paper. For binders, hole punch only after you confirm alignment on a
          single page.
        </div>
      </section>

      {/* =========================================================
          LONG SEO COPY BLOCKS
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="seo-overview">
        <div className="rounded-3xl border border-pink-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-rose-900">
            Printable Calendar PDFs for Simple Planning
          </h2>
          <p className="mt-3 text-rose-800">
            I Love Calendars focuses on clarity, legibility, and easy
            at-a-glance layouts. Every calendar includes a consistent grid, a
            readable type scale, and balanced spacing across weekdays and
            weekends. Minimalist options print well in black and white, and
            pastel sets add a gentle accent for cozy planners and classroom
            boards.
          </p>
          <p className="mt-3 text-rose-800">
            Habit calendars encourage daily wins. Kids calendars support visual
            routines. Event calendars organize fandom timelines. Seasonal
            countdowns bring joy to holiday months and special days. Each
            printable is designed to be practical and to reduce friction during
            busy seasons.
          </p>
          <ul className="mt-4 grid gap-2 text-rose-900 sm:grid-cols-2">
            <li className="list-disc list-inside">
              Monday and Sunday start options support regional preferences.
            </li>
            <li className="list-disc list-inside">
              ISO week numbers are available for team scheduling.
            </li>
            <li className="list-disc list-inside">
              Undated versions allow reuse across years.
            </li>
            <li className="list-disc list-inside">
              Clean grid rhythm supports tidy handwriting.
            </li>
            <li className="list-disc list-inside">
              Ink friendly lines and high contrast labels.
            </li>
            <li className="list-disc list-inside">
              Optional sticker sheets and icon rows for quick marking.
            </li>
          </ul>
        </div>
      </section>

      {/* =========================================================
          MORE DETAILED SUBSECTIONS TO INCREASE TOPICAL DEPTH
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="use-cases">
        <h2 className="text-2xl font-bold text-rose-900">Use Cases</h2>
        <p className="mt-2 text-rose-800">
          Calendars can be simple, yet they become powerful when paired with a
          clear routine. These sample recipes show how to combine pages to
          support daily and weekly flows.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Workout Routine Builder
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>30-day workout calendar for daily checkmarks.</li>
              <li>Weekly training split with notes for intensity.</li>
              <li>Monthly summary page for personal records.</li>
              <li>Hydration and sleep mini tracker on the side panel.</li>
            </ul>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Study and Revision Plan
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Semester calendar with due dates and lab times.</li>
              <li>Weekly planner with time blocks for revision.</li>
              <li>Exam countdown with topic rotation checklist.</li>
              <li>Habit row for reading and practice problems.</li>
            </ul>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Family Meal Planning
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Weekly meal planning calendar with grocery list.</li>
              <li>Monthly overview for budget and batch cooking.</li>
              <li>Allergy and preference notes at the top margin.</li>
              <li>Leftovers tracker and freezer inventory row.</li>
            </ul>
          </article>

          <article className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-rose-900">
              Classroom Planning Flow
            </h3>
            <ul className="mt-2 list-inside list-disc text-sm text-rose-800">
              <li>Academic calendar with term highlights.</li>
              <li>Days-of-the-week chart for routines and helpers.</li>
              <li>Lesson plan calendar with objective boxes.</li>
              <li>Event and parent communication row per week.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* =========================================================
          COMPARISON TABLE
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="comparison">
        <h2 className="text-2xl font-bold text-rose-900">
          Calendar Style Comparison
        </h2>
        <p className="mt-2 text-rose-800">
          Choose a style that fits your routine and printing setup. Minimalist
          works well for offices and bulk prints. Pastel adds friendly color to
          family spaces and classrooms.
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-pink-200 bg-white">
          <table className="w-full text-sm text-rose-900">
            <thead className="bg-rose-50/60">
              <tr>
                <th className="p-3 text-left">Style</th>
                <th className="p-3 text-left">Best For</th>
                <th className="p-3 text-left">Features</th>
                <th className="p-3 text-left">Download</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-3 font-medium">Minimalist Black and White</td>
                <td className="p-3">Office printing, ink saving, bulk sets</td>
                <td className="p-3">
                  Clean grid, bold numbers, high contrast labels
                </td>
                <td className="p-3">
                  <a
                    className="text-rose-700 underline"
                    href="/calendars/minimal"
                  >
                    View pack
                  </a>
                </td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-medium">Cute Pastel</td>
                <td className="p-3">Family planners, classrooms, gift sets</td>
                <td className="p-3">
                  Soft accents, seasonal icons, ink friendly borders
                </td>
                <td className="p-3">
                  <a
                    className="text-rose-700 underline"
                    href="/calendars/pastel"
                  >
                    View pack
                  </a>
                </td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-medium">Academic</td>
                <td className="p-3">Students and teachers, term planning</td>
                <td className="p-3">
                  Aug to Jul cycles, exam blocks, week numbers
                </td>
                <td className="p-3">
                  <a
                    className="text-rose-700 underline"
                    href="/calendars/academic"
                  >
                    View pack
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* =========================================================
          REGIONAL OPTIONS
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="regional">
        <h2 className="text-2xl font-bold text-rose-900">
          Monday Start, Sunday Start, and ISO Week Calendars
        </h2>
        <p className="mt-2 text-rose-800">
          Match your region and workplace. Monday start is common in Europe and
          many teams. Sunday start aligns with traditional wall calendars in the
          United States.
        </p>

        <ul className="mt-4 grid gap-3 text-sm text-rose-900 sm:grid-cols-2 lg:grid-cols-3">
          <li className="rounded-xl border border-pink-200 bg-white p-4">
            <strong>Monday Start</strong> aligns the workweek from Monday to
            Friday. Helpful for project sprints and school schedules.{" "}
            <a
              className="ml-1 text-rose-700 underline"
              href="/calendars/monday"
            >
              Browse
            </a>
          </li>
          <li className="rounded-xl border border-pink-200 bg-white p-4">
            <strong>Sunday Start</strong> is popular for home wall calendars and
            family event planning.{" "}
            <a
              className="ml-1 text-rose-700 underline"
              href="/calendars/sunday"
            >
              Browse
            </a>
          </li>
          <li className="rounded-xl border border-pink-200 bg-white p-4">
            <strong>ISO Week Numbers</strong> support team roadmaps and release
            cycles.{" "}
            <a className="ml-1 text-rose-700 underline" href="/calendars/iso">
              Browse
            </a>
          </li>
        </ul>

        <div className="mt-4 rounded-2xl border border-pink-200 bg-rose-50/60 p-4 text-sm text-rose-900">
          Tip: If your team uses ISO 8601, combine Monday start with week
          numbers for consistent coordination across regions.
        </div>
      </section>

      {/* =========================================================
          TROUBLESHOOTING
          ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 pb-12" id="troubleshooting">
        <h2 className="text-2xl font-bold text-rose-900">
          Troubleshooting Print Quality and Alignment
        </h2>
        <p className="mt-2 text-rose-800">
          A few small adjustments can improve the final result. Try these steps
          if your prints look dull or if borders are misaligned.
        </p>

        <ul className="mt-4 list-inside list-disc text-sm text-rose-900">
          <li>
            Enable Fit to printable area to prevent clipping on home printers.
          </li>
          <li>Increase print quality to High for sharper lines and headers.</li>
          <li>
            Disable custom headers and footers in the print dialog to avoid
            overlap with the calendar grid.
          </li>
          <li>
            If grayscale looks washed out, increase contrast and line weight.
          </li>
          <li>Test one page before printing a full set of months.</li>
          <li>
            For double-sided prints, check duplex margins so that front and back
            pages align correctly.
          </li>
        </ul>
      </section>

      {/* =========================================================
          FAQ SECTION
          ========================================================= */}
      <section id="faq" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-bold text-rose-900">FAQ</h2>
        <div className="mt-6 divide-y divide-pink-200 rounded-2xl border border-pink-200 bg-white shadow-sm">
          <details className="group open:bg-pink-50">
            <summary className="cursor-pointer list-none px-5 py-4 font-medium text-rose-900">
              Are the calendars free to download?
            </summary>
            <div className="px-5 pb-5 text-rose-800">
              Yes. Personal use is free. If a template includes special license
              notes, you will find them on the template page.
            </div>
          </details>

          <details className="group open:bg-pink-50">
            <summary className="cursor-pointer list-none px-5 py-4 font-medium text-rose-900">
              Do you have undated calendars?
            </summary>
            <div className="px-5 pb-5 text-rose-800">
              Yes. Undated versions are available for many sets, which helps you
              reuse the same layout each year without reprinting labels.
            </div>
          </details>

          <details className="group open:bg-pink-50">
            <summary className="cursor-pointer list-none px-5 py-4 font-medium text-rose-900">
              Can I request a custom theme?
            </summary>
            <div className="px-5 pb-5 text-rose-800">
              You can share your idea and we will try to include it in a future
              drop. Popular requests are pastel, seasonal, minimalist, and kids
              classroom themes.
            </div>
          </details>

          <details className="group open:bg-pink-50">
            <summary className="cursor-pointer list-none px-5 py-4 font-medium text-rose-900">
              Which paper size is best?
            </summary>
            <div className="px-5 pb-5 text-rose-800">
              US Letter and A4 work for most printers. For planners, Half-Letter
              or A5 is a good compact choice. Use Fit to printable area to
              protect edges.
            </div>
          </details>
        </div>
      </section>

      {/* =========================================================
          FOOTER
          ========================================================= */}
      <footer className="border-t border-pink-200 bg-pink-100/60">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-rose-800">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>© {new Date().getFullYear()} I Love Calendars</div>
            <div className="text-rose-700">
              Free printable habit calendars, kids school calendars, event
              calendars, and seasonal countdown calendars
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
