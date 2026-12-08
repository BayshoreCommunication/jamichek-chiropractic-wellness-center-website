import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ArrowRight, Phone, Info } from "lucide-react";
import type { ReactNode } from "react";

export const howWhiplashSymptomsCanChangeInTheDaysAfterAnAccidentBlog = {
  title: "How Whiplash Symptoms Can Change in the Days After an Accident",
  slug: "how-whiplash-symptoms-can-change-in-the-days-after-an-accident",
  category: "Chiropractic Care",
  createdAt: "2026-12-08",
  updatedAt: "2026-12-08",
  date: "2026-12-08",
  published: true,
  metaTitle: "Whiplash Symptoms Day by Day After an Accident",
  metaDescription:
    "See how whiplash symptoms change in the days after a crash, which changes are normal, and which signs need a doctor sooner.",
  canonicalPath:
    "https://www.jachimekchiro.com/the-wellness-journal/how-whiplash-symptoms-can-change-in-the-days-after-an-accident",
  shortDescription:
    "Learn how delayed whiplash symptoms develop and progress in the days following a car accident, why early chiropractic evaluation matters, and how to support recovery.",
  featuredImage: {
    image: {
      url: "/images/static-blogs/how-whiplash-symptoms-can-change-in-the-days-after-an-accident.webp",
    },
    altText:
      "Female patient holding her neck in pain while consulting with a chiropractor next to a spine model in a clinic.",
    title: "How Whiplash Symptoms Can Change in the Days After an Accident",
    description:
      "Learn how delayed whiplash symptoms develop and progress in the days following a car accident, why early chiropractic evaluation matters, and how to support recovery.",
    caption:
      "Discover how whiplash neck pain and stiffness evolve after an accident and why prompt chiropractic care aids recovery.",
  },
  body: "Neck pain and stiffness usually get worse over the first day or two. Headaches, dizziness, and trouble focusing may appear after a few days. Most people start to feel better within weeks, but some symptoms can go unnoticed. This is a common way whiplash symptoms change in the days after an accident.",
};

type RecentBlog = {
  title?: string;
  slug?: string;
  body?: string;
  shortDescription?: string;
  createdAt?: string;
  date?: string;
  published?: boolean;
  featuredImage?: {
    image?: {
      url?: string;
    };
    altText?: string;
    title?: string;
    description?: string;
    caption?: string;
  };
};

type Props = {
  recentBlogs?: RecentBlog[];
};

const keyTakeaways = [
  "Whiplash often feels mild at first. Symptoms can take 6 to 12 hours to appear, and sometimes a few days.",
  "Pain and stiffness are often worse a day or two after the crash, not on the day itself.",
  "Headache, dizziness, blurred vision, and poor concentration can join in and usually fade within a short while.",
  "Numbness, weakness, or bladder or bowel changes need urgent care.",
  "Gentle movement beats prolonged rest.",
  "Pain that is worsening or still present after four to 6 weeks deserves a clinical visit.",
];

const whiplashStats = [
  {
    value: "6 to 12 hrs",
    label: "Typical delay before whiplash symptoms become apparent",
  },
  {
    value: "About half",
    label: "Cases where pain first develops the day after the accident",
  },
  {
    value: "3 months",
    label: "Most people recover fully within this window",
  },
];

const timelineRows = [
  {
    window: "First hours",
    happens: "Little or no pain. Swelling and bruising are not yet obvious",
    striped: false,
  },
  {
    window: "6 to 12 hours",
    happens: "Neck pain and stiffness start to become apparent",
    striped: true,
  },
  {
    window: "Day 1 to a few days",
    happens:
      "Pain and stiffness often worse. Headache, dizziness, or blurred vision can appear",
    striped: false,
  },
  {
    window: "1 to 4 weeks",
    happens: "About 60% improve significantly or completely",
    striped: true,
  },
  {
    window: "4 to 6 weeks",
    happens: "Pain that persists means going back to a doctor",
    striped: false,
  },
  {
    window: "3 months and beyond",
    happens: "Most are fully recovered. A small number have chronic pain",
    striped: true,
  },
];

const weekOneSteps = [
  "Use ice or cold compresses for the first few days, then switch to heat, as Harvard suggests.",
  "Rest for a day or so only if pain is severe, then try gentle range of motion, as Patient.info advises.",
  "Skip heavy loads, heavy backpacks, and long stretches in one position.",
  "Write down symptoms each day. A short log sharpens any exam that follows.",
];

const faqs = [
  {
    question: "Can I drive with whiplash?",
    answer:
      "Not if neck pain or stiffness stops you from turning your head quickly. Check with your insurance company if you are unsure.",
  },
  {
    question: "Should I wear a neck collar?",
    answer:
      "Probably not for long. Avoid a neck brace because it limits movement, and you can limit collar use to 3 hours at a time in the first couple of days.",
  },
  {
    question: "Which pain relievers can I take?",
    answer:
      "Acetaminophen (paracetamol) is often tried first, and ibuprofen also targets swelling. NSAIDs do not suit people with asthma, high blood pressure, kidney or heart failure. So ask a pharmacist or doctor.",
  },
  {
    question: "How should I sleep with whiplash?",
    answer:
      "Patient.info suggests one firm, supportive pillow rather than several. Our guide to sleeping position and neck pain goes deeper.",
  },
];

function formatDate(date?: string) {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function stripHtml(value?: string) {
  if (!value) return "";

  return value
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getRecentDescription(blog: RecentBlog) {
  return (
    blog.shortDescription ||
    stripHtml(blog.body).split(" ").slice(0, 16).join(" ") ||
    "Read the latest wellness insight from Jachimek Chiropractic."
  );
}

function ExternalSource({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className="font-semibold text-[#0e7c86] underline decoration-[#0e7c86]/60 underline-offset-4 transition hover:text-[#12304a] hover:decoration-[#12304a]"
    >
      {children}
    </a>
  );
}

function InternalLink({
  href,
  children,
  className = "font-semibold text-[#0e7c86] underline decoration-[#0e7c86]/60 underline-offset-4 transition hover:text-[#12304a] hover:decoration-[#12304a]",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.jachimekchiro.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "The Wellness Journal",
          item: "https://www.jachimekchiro.com/the-wellness-journal",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "How Whiplash Symptoms Can Change in the Days After an Accident",
          item: "https://www.jachimekchiro.com/the-wellness-journal/how-whiplash-symptoms-can-change-in-the-days-after-an-accident",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.jachimekchiro.com/the-wellness-journal/how-whiplash-symptoms-can-change-in-the-days-after-an-accident#article",
      headline: "Whiplash Symptoms Day by Day After an Accident",
      name: "How Whiplash Symptoms Can Change in the Days After an Accident",
      description:
        "See how whiplash symptoms change in the days after a crash, which changes are normal, and which signs need a doctor sooner.",
      url: "https://www.jachimekchiro.com/the-wellness-journal/how-whiplash-symptoms-can-change-in-the-days-after-an-accident",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          "https://www.jachimekchiro.com/the-wellness-journal/how-whiplash-symptoms-can-change-in-the-days-after-an-accident",
      },
      image: {
        "@type": "ImageObject",
        url: "https://www.jachimekchiro.com/images/static-blogs/how-whiplash-symptoms-can-change-in-the-days-after-an-accident.webp",
        caption:
          "Discover how whiplash neck pain and stiffness evolve after an accident and why prompt chiropractic care aids recovery.",
      },
      author: {
        "@type": "Organization",
        name: "Jachimek Chiropractic & Wellness",
        url: "https://www.jachimekchiro.com/",
      },
      publisher: {
        "@type": "Organization",
        name: "Jachimek Chiropractic & Wellness",
        url: "https://www.jachimekchiro.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.jachimekchiro.com/images/hero/logo.png",
        },
      },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function HowWhiplashSymptomsCanChangeInTheDaysAfterAnAccident({
  recentBlogs = [],
}: Props) {
  const blog = howWhiplashSymptomsCanChangeInTheDaysAfterAnAccidentBlog;
  const recentPosts = recentBlogs
    .filter(
      (post) => post?.slug && post.slug !== blog.slug && post.published !== false
    )
    .slice(0, 6);

  return (
    <section className="bg-[#f5f6f2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <div className="max-w-[1640px] mx-auto px-4 sm:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] gap-10 lg:gap-12">
          <article className="min-w-0">
            {/* Featured Image Box */}
            <div className="mb-6 overflow-hidden rounded-[8px] border border-[#dbe4d2] bg-white">
              <Image
                src={blog.featuredImage.image.url}
                alt={blog.featuredImage.altText}
                title={blog.featuredImage.title}
                width={1755}
                height={896}
                priority
                className="h-auto w-full object-cover"
              />
              <p className="px-4 py-3 text-center text-sm leading-6 text-[#5e6e7b]">
                {blog.featuredImage.caption}
              </p>
            </div>

            {/* Article Container */}
            <div className="bg-white px-5 py-8 shadow-sm sm:px-10 md:px-14 lg:px-[72px] lg:py-[72px]">
              {/* Category, Published & Updated Dates (American format) */}
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[#0e7c86]">
                <span>{blog.category}</span>
                <span className="h-1 w-1 rounded-full bg-[#0e7c86]" />
                <span className="inline-flex items-center gap-2 text-[#5e6e7b]">
                  <CalendarDays
                    className="h-4 w-4 text-[#0e7c86]"
                    aria-hidden="true"
                  />
                  Published: {formatDate(blog.createdAt)}
                </span>
                {blog.updatedAt && (
                  <>
                    <span className="h-1 w-1 rounded-full bg-[#0e7c86]" />
                    <span className="inline-flex items-center gap-2 text-[#5e6e7b]">
                      <CalendarDays
                        className="h-4 w-4 text-[#0e7c86]"
                        aria-hidden="true"
                      />
                      Updated: {formatDate(blog.updatedAt)}
                    </span>
                  </>
                )}
              </div>

              {/* H1 Title (justified as in doc) */}
              <h1 className="mt-6 max-w-4xl text-justify text-[28px] font-bold leading-[1.25] text-[#000000] sm:text-[36px] lg:text-[42px]">
                {blog.title}
              </h1>

              {/* Body Content */}
              <div className="mt-6 space-y-6 text-[16px] leading-[1.8] text-[#26333d]">
                {/* Lead Summary Callout Box (#e3f2f1 bg, #0e7c86 4.5px left border, #12304a text) */}
                <div className="rounded-r-[8px] border-l-[5px] border-[#0e7c86] bg-[#e3f2f1] px-5 py-5 sm:px-6 sm:py-5">
                  <p className="text-justify text-[16px] leading-[1.75] text-[#12304a]">
                    Neck pain and stiffness usually get worse over the first day
                    or two. Headaches, dizziness, and trouble focusing may
                    appear after a few days. Most people start to feel better
                    within weeks, but some symptoms can go unnoticed. This is a
                    common way whiplash symptoms change in the days after an
                    accident.
                  </p>
                </div>

                {/* Key Takeaways Section */}
                <section className="pt-2 space-y-3">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    Key Takeaways
                  </h2>
                  <ul className="space-y-3 text-justify text-[15.5px] leading-[1.7] text-[#26333d]">
                    {keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start">
                        <span className="mr-3 select-none font-bold text-[#0e7c86]">
                          &bull;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Section 1: First Hours */}
                <section className="pt-3 space-y-4">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    What Happens Inside the Neck in the First Hours after an
                    Accident?
                  </h2>
                  <p className="text-justify text-[#26333d]">
                    Whiplash is a soft tissue injury. The body and neck are
                    thrust forward while the head moves back and then snaps
                    forward, as{" "}
                    <ExternalSource href="https://www.health.harvard.edu/diseases-and-conditions/whiplash-injury-relieving-the-pain-in-your-neck">
                      Harvard Health Publishing
                    </ExternalSource>{" "}
                    explains. It&rsquo;s a bit like a sudden jerk on a towel.
                    The fabric stretches and whips back, and that rapid motion
                    stresses ligaments and muscles. Sometimes nerves, bones, and
                    discs.
                  </p>
                  <p className="text-justify text-[#26333d]">
                    Rear-end crashes are the classic cause, yet slow speed bumps
                    can do it too. So can sports collisions, falls, and roller
                    coasters. The delay is the trick. Swelling and bruising are
                    not usually obvious at the time of the accident, so many
                    people feel little in the first hours. Feeling fine at the
                    roadside tells you less than you think.
                  </p>
                  <p className="text-justify text-[14.5px] italic text-[#5e6e7b]">
                    Also read{" "}
                    <InternalLink
                      href="/the-wellness-journal/from-whiplash-to-back-pain-how-a-personal-injury-chiropractor-in-tampa-helps-you-heal"
                      className="italic text-[#0e7c86] underline decoration-[#0e7c86]/60 underline-offset-4 transition hover:text-[#12304a]"
                    >
                      our guide from whiplash to back pain after a Tampa crash
                    </InternalLink>
                    .
                  </p>

                  {/* Figure 1: Three Stage Illustration */}
                  <figure className="pt-2">
                    <div className="overflow-hidden rounded-[8px] border border-[#d5e3e4] bg-white p-3 sm:p-4">
                      <Image
                        src="/images/static-blogs/whiplash-symptoms/whiplash-rear-end-impact-stages.webp"
                        alt="Three stage illustration of the head and neck motion in a rear end collision"
                        width={960}
                        height={293}
                        className="mx-auto h-auto w-full object-contain"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-justify text-[13px] italic leading-relaxed text-[#5e6e7b]">
                      The three stages of a typical rear-end impact.
                    </figcaption>
                  </figure>

                  {/* 3-Card Aqua Stat Strip (#e3f2f1 bg, #0e7c86 top accent border, #12304a values) */}
                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                    {whiplashStats.map((stat) => (
                      <div
                        key={stat.value}
                        className="rounded-b-[6px] border-t-[4px] border-[#0e7c86] bg-[#e3f2f1] p-4 sm:p-5"
                      >
                        <p className="text-justify text-[24px] sm:text-[26px] font-bold leading-tight text-[#12304a]">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-justify text-[13.5px] leading-[1.5] text-[#26333d]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section 2: Day Two */}
                <section className="pt-3 space-y-4">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    Why Day Two Often Feels Worse Than Day One?
                  </h2>
                  <p className="text-justify text-[#26333d]">
                    Pain and stiffness are often worse the day after the crash,
                    and they can keep climbing for a few days. The day or two
                    after the crash is the rough patch. Many people wake up
                    unable to turn their head and assume something new happened.
                    It is the same injury, now visible.
                  </p>
                  <p className="text-justify text-[#26333d]">
                    Our patient surveys show that most people who contact us
                    after a crash first describe it as just a stiff neck. I
                    think that framing costs time. A stiff neck on day one is a
                    forecast, not a verdict.
                  </p>

                  {/* Figure 2: Day 1 vs Day 3 Neck Illustration */}
                  <figure className="pt-2">
                    <div className="overflow-hidden rounded-[8px] border border-[#12304a] bg-[#0c2336]">
                      <Image
                        src="/images/static-blogs/whiplash-symptoms/whiplash-day-1-vs-day-3-neck.webp"
                        alt="Side by side neck illustration showing mild stiffness on day one and stronger symptoms on day three"
                        width={599}
                        height={495}
                        className="mx-auto h-auto w-full max-w-[600px] object-contain"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-justify text-[13px] italic leading-relaxed text-[#5e6e7b]">
                      Illustration of how the same neck can feel on day 1 and
                      day 3.
                    </figcaption>
                  </figure>
                </section>

                {/* Section 3: Day-by-Day Timeline */}
                <section className="pt-3 space-y-4">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    A Day-by-Day Timeline of Whiplash Symptoms
                  </h2>
                  <p className="text-justify text-[#26333d]">
                    Recovery varies, so read this as a map of what{" "}
                    <ExternalSource href="https://www.mayoclinic.org/diseases-conditions/whiplash/symptoms-causes/syc-20378921">
                      clinical sources commonly report
                    </ExternalSource>
                    , not a schedule.
                  </p>

                  {/* Timeline Table (#12304a header, #ffffff / #f4fafa rows, #d5e3e4 border) */}
                  <div className="overflow-x-auto rounded-[6px] border border-[#d5e3e4]">
                    <table className="w-full min-w-[520px] border-collapse text-justify text-sm leading-6">
                      <thead>
                        <tr className="bg-[#12304a] text-white">
                          <th className="w-[34%] border border-[#d5e3e4] px-3.5 py-2.5 font-bold">
                            Window
                          </th>
                          <th className="border border-[#d5e3e4] px-3.5 py-2.5 font-bold">
                            What commonly happens
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {timelineRows.map((row) => (
                          <tr
                            key={row.window}
                            className={
                              row.striped ? "bg-[#f4fafa]" : "bg-white"
                            }
                          >
                            <td className="border border-[#d5e3e4] px-3.5 py-2.5 font-bold text-[#12304a]">
                              {row.window}
                            </td>
                            <td className="border border-[#d5e3e4] px-3.5 py-2.5 text-[#26333d]">
                              {row.happens}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="pt-1 text-justify text-[#26333d]">
                    Chronic pain affects a small number of people, according to
                    the NIH leaflet, and BMJ defines it as pain lasting more
                    than three months. That&rsquo;s why early follow-up is
                    important. The{" "}
                    <ExternalSource href="https://www.ninds.nih.gov/Disorders/All-Disorders/Whiplash-Information-Page">
                      National Institute of Neurological Disorders and Stroke
                    </ExternalSource>{" "}
                    recommends the 3-month recovery figure.
                  </p>

                  {/* Figure 3: Timeline Log Graph */}
                  <figure className="pt-2">
                    <div className="overflow-hidden rounded-[8px] border border-[#d5e3e4] bg-white p-3 sm:p-4">
                      <Image
                        src="/images/static-blogs/whiplash-symptoms/whiplash-recovery-timeline-graph.webp"
                        alt="Vertical range graph of sourced whiplash timeline milestones in days after the accident"
                        width={864}
                        height={495}
                        className="mx-auto h-auto w-full object-contain"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-justify text-[13px] italic leading-relaxed text-[#5e6e7b]">
                      Sourced milestones on a log scale. Individual recovery
                      varies.
                    </figcaption>
                  </figure>

                  {/* Mid-Article Navy CTA Banner (#12304a bg, #e8735a coral CTA button) */}
                  <div className="my-5 rounded-[8px] bg-[#12304a] px-5 py-6 sm:px-7 sm:py-6 text-white shadow-sm">
                    <p className="text-justify text-[20px] sm:text-[22px] font-bold leading-snug text-white">
                      Neck still getting worse a few days in?
                    </p>
                    <p className="mt-2 text-justify text-[15px] leading-relaxed text-[#dce8ee]">
                      Our Tampa team can look at it before a stiff neck turns
                      into a stubborn one.
                    </p>
                    <div className="mt-4">
                      <a
                        href="tel:8139602225"
                        className="inline-flex items-center gap-2 rounded-[4px] bg-[#e8735a] px-5 py-2.5 text-sm sm:text-base font-bold text-white transition hover:bg-[#d46047]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call 813.960.2225
                      </a>
                    </div>
                  </div>
                </section>

                {/* Section 4: Symptoms Beyond the Neck */}
                <section className="pt-2 space-y-4">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    Whiplash Symptoms That Go Beyond the Neck
                  </h2>
                  <p className="text-justify text-[#26333d]">
                    Yes. Whiplash can cause headaches, dizziness, blurred
                    vision, ringing in the ears, shoulder or arm pain, and
                    difficulty concentrating. In many cases, the dizziness,
                    headaches, and blurred vision are short-lived. If these
                    symptoms persist, you should have them evaluated.
                  </p>
                  <p className="text-justify text-[#26333d]">
                    Arm or hand tingling deserves attention. A compressed or
                    inflamed nerve root can cause tingling, weakness, or
                    numbness down the arm. Concentration and memory trouble can
                    come from a brain injury or from stress, and the cause is
                    often hard to separate. Dizziness may come from the neck or
                    from a concussion.
                  </p>
                  <p className="text-justify text-[#26333d]">
                    Mood counts too. Post-traumatic stress symptoms went with
                    more pain and slower recovery from whiplash.
                  </p>

                  {/* Figure 4: Body Map */}
                  <figure className="pt-2">
                    <div className="overflow-hidden rounded-[8px] border border-[#12304a] bg-[#0e2638]">
                      <Image
                        src="/images/static-blogs/whiplash-symptoms/whiplash-symptoms-body-map.webp"
                        alt="Body map showing where whiplash symptoms can appear including head, neck, shoulders and arms"
                        width={525}
                        height={495}
                        className="mx-auto h-auto w-full max-w-[540px] object-contain"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-justify text-[13px] italic leading-relaxed text-[#5e6e7b]">
                      Common places whiplash symptoms can show up.
                    </figcaption>
                  </figure>
                </section>

                {/* Section 5: Red Flags */}
                <section className="pt-3 space-y-4">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    Red Flags That Change the Treatment Plan
                  </h2>
                  <p className="text-justify text-[#26333d]">
                    Weakness or numbness in the limbs, tingling or pins and
                    needles, or losing control of the bladder or bowels needs
                    immediate medical attention. You need urgent follow-up when
                    symptoms spread to the shoulders or arms.
                  </p>
                  <p className="text-justify text-[#26333d]">
                    Following a sudden impact, the{" "}
                    <ExternalSource href="https://www.cdc.gov/heads-up/signs-symptoms/">
                      CDC
                    </ExternalSource>{" "}
                    says danger signs that call for emergency care. They include
                    a headache that gets worse and doesn&rsquo;t go away.
                    Repeated vomiting and increasing confusion. Whiplash and
                    concussion can overlap, so treat those signs seriously.
                  </p>
                  <p className="text-justify text-[#26333d]">
                    Outside the red flags, watch the trend.{" "}
                    <ExternalSource href="https://patient.info/bones-joints-muscles/back-and-spine-pain">
                      Patient.info says
                    </ExternalSource>{" "}
                    to go back to a doctor if pain gets worse or stays. In my
                    view, pain that is still climbing after day three
                    shouldn&rsquo;t wait.{" "}
                    <em className="italic text-[#5e6e7b]">
                      Also read about{" "}
                      <InternalLink
                        href="/the-wellness-journal/common-car-accident-injuries-treated-by-tampa-auto-accident-chiropractors"
                        className="italic text-[#0e7c86] underline decoration-[#0e7c86]/60 underline-offset-4 transition hover:text-[#12304a]"
                      >
                        common car accident injuries treated in Tampa
                      </InternalLink>
                      .
                    </em>
                  </p>

                  {/* Figure 5: Decision Flowchart */}
                  <figure className="pt-2">
                    <div className="overflow-hidden rounded-[8px] border border-[#d5e3e4] bg-white p-3 sm:p-4">
                      <Image
                        src="/images/static-blogs/whiplash-symptoms/whiplash-care-decision-flowchart.webp"
                        alt="Flowchart showing when to seek emergency care, an exam this week, or home care after whiplash symptoms change"
                        width={722}
                        height={495}
                        className="mx-auto h-auto w-full max-w-[700px] object-contain"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-justify text-[13px] italic leading-relaxed text-[#5e6e7b]">
                      A simple decision path. The one-week mark is our rule of
                      thumb.
                    </figcaption>
                  </figure>

                  {/* DID YOU KNOW Box (#fff1ee bg, #e8735a 4.5px left border & heading) */}
                  <div className="my-5 rounded-r-[8px] border-l-[5px] border-[#e8735a] bg-[#fff1ee] px-5 py-5 sm:px-6 sm:py-5">
                    <p className="flex items-center gap-2 text-justify text-[14px] font-bold tracking-wide text-[#e8735a] uppercase">
                      <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                      DID YOU KNOW
                    </p>
                    <p className="mt-2 text-justify text-[15.5px] leading-[1.7] text-[#26333d]">
                      Florida&apos;s no-fault law under{" "}
                      <ExternalSource href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=display_Statute&URL=0600-0699%2F0627%2FSections%2F0627.736.html">
                        Statute 627.736
                      </ExternalSource>{" "}
                      still requires initial medical care within 14 days of a
                      crash to keep PIP benefits. Since whiplash often worsens a
                      day or two later, waiting can use up that window.
                    </p>
                  </div>
                </section>

                {/* Section 6: Week One & Clinic Approach */}
                <section className="pt-2 space-y-4">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    What Helps in Week One and How We Approach It
                  </h2>
                  <ul className="space-y-3 text-justify text-[15.5px] leading-[1.7] text-[#26333d]">
                    {weekOneSteps.map((step) => (
                      <li key={step} className="flex items-start">
                        <span className="mr-3 select-none font-bold text-[#0e7c86]">
                          &bull;
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-justify text-[#26333d]">
                    <InternalLink href="/">
                      Jachimek Chiropractic and Wellness Center
                    </InternalLink>{" "}
                    is located at 5111 Ehrlich Rd in Tampa. The site lists auto
                    accident, workers&apos; compensation, and slip and fall
                    cases. Here, the team works with most insurance companies.
                  </p>

                  {/* Dr. Juliet Marvenko Quote Box (#fff4ec bg, #e8735a left border, #12304a quote, #0e7c86 author) */}
                  <div className="my-5 rounded-r-[8px] border-l-[5px] border-[#e8735a] bg-[#fff4ec] px-5 py-5 sm:px-6 sm:py-5">
                    <p className="text-justify text-[18px] italic leading-[1.65] text-[#12304a]">
                      &ldquo;My team and I provide a safe, whole-body approach
                      to healing, prioritizing each patient&apos;s health and
                      wellness.&rdquo;
                    </p>
                    <p className="mt-2.5 text-justify text-[14px] font-bold text-[#0e7c86]">
                      Dr. Juliet Marvenko, Jachimek Chiropractic and Wellness
                      Center
                    </p>
                  </div>

                  <p className="text-justify text-[#26333d]">
                    Chiropractic care is among the whiplash aftercare options,
                    alongside massage and electrical nerve stimulation. In its
                    own{" "}
                    <InternalLink href="/the-wellness-journal/from-whiplash-to-back-pain-how-a-personal-injury-chiropractor-in-tampa-helps-you-heal">
                      auto accident guidance
                    </InternalLink>
                    , the clinic says it records range of motion and performs
                    orthopedic tests before giving a diagnosis. That is a fair
                    exam to ask any provider about. You can{" "}
                    <InternalLink href="/team">meet the team</InternalLink>{" "}
                    before you book.
                  </p>

                  {/* Bottom Evaluation CTA Banner (#12304a bg, #e8735a coral CTA button) */}
                  <div className="my-6 rounded-[8px] bg-[#12304a] px-5 py-6 sm:px-7 sm:py-6 text-white shadow-sm">
                    <p className="text-justify text-[20px] sm:text-[22px] font-bold leading-snug text-white">
                      Hurt in a crash in the Tampa area?
                    </p>
                    <p className="mt-2 text-justify text-[15px] leading-relaxed text-[#dce8ee]">
                      Book an evaluation at 5111 Ehrlich Rd. Ste 128, Tampa, FL
                      33624, or call{" "}
                      <a
                        href="tel:8139602225"
                        className="font-bold text-white underline decoration-[#e8735a] underline-offset-4 transition hover:text-[#ffd7ce]"
                      >
                        813.960.2225
                      </a>
                      .
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-[4px] bg-[#e8735a] px-5 py-2.5 text-sm sm:text-base font-bold text-white transition hover:bg-[#d46047]"
                      >
                        Book Your Evaluation
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href="tel:8139602225"
                        className="inline-flex items-center gap-2 rounded-[4px] border border-white/50 px-5 py-2.5 text-sm sm:text-base font-bold text-white transition hover:bg-white/10"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call 813.960.2225
                      </a>
                    </div>
                  </div>
                </section>

                {/* FAQ Section */}
                <section className="pt-2 space-y-4">
                  <h2 className="text-justify text-[22px] sm:text-[25px] font-bold leading-snug text-[#000000]">
                    FAQ
                  </h2>
                  <div className="space-y-4">
                    {faqs.map((faq, index) => (
                      <div
                        key={faq.question}
                        className="rounded-[8px] border border-[#d5e3e4] bg-[#f4fafa] p-5 shadow-2xs"
                      >
                        <h3 className="text-justify text-[16.5px] font-bold text-[#12304a]">
                          {faq.question}
                        </h3>
                        {index === 3 ? (
                          <p className="mt-2 text-justify text-[15px] leading-relaxed text-[#26333d]">
                            Patient.info suggests one firm, supportive pillow
                            rather than several. Our guide to{" "}
                            <InternalLink href="/the-wellness-journal/can-your-sleeping-position-contribute-to-neck-pain">
                              sleeping position and neck pain
                            </InternalLink>{" "}
                            goes deeper.
                          </p>
                        ) : (
                          <p className="mt-2 text-justify text-[15px] leading-relaxed text-[#26333d]">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Disclaimer Box (exact doc wording) */}
                <div className="mt-6 rounded-[6px] border border-gray-200 bg-gray-50 p-4 text-justify text-xs italic text-[#5e6e7b]">
                  <strong className="font-bold not-italic sm:italic">
                    Disclaimer.
                  </strong>{" "}
                  This article is for informational purposes and does not form a
                  professional relationship. Go to an emergency department for
                  any specific symptom.
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 h-fit">
            <div className="rounded-[8px] border border-[#d8dfd1] bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-4 text-2xl font-bold text-[#1B2639]">
                Recent Blogs
              </h2>

              <div className="mt-5 grid gap-4">
                {recentPosts.map((post) => {
                  const image =
                    post.featuredImage?.image?.url || "/images/blog/blog1.png";

                  return (
                    <Link
                      key={post.slug}
                      href={`/the-wellness-journal/${post.slug}`}
                      className="group grid grid-cols-[112px_minmax(0,1fr)] items-center gap-4 rounded-[8px] border border-gray-100 bg-[#fbfdf8] p-3 transition hover:border-[#b7caa8] hover:bg-[#f4faee]"
                    >
                      <div className="relative aspect-[1755/896] w-full overflow-hidden rounded-[6px] bg-[#f5f6f2]">
                        <Image
                          src={image}
                          alt={post.featuredImage?.altText || post.title || ""}
                          fill
                          sizes="112px"
                          className="object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 text-base font-bold leading-snug text-[#1B2639] group-hover:text-[#4E741E]">
                          {post.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-5 text-gray-600">
                          {getRecentDescription(post)}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
