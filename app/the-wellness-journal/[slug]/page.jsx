import BlogSection from "@/components/shared/Blog";
import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import parse from "html-react-parser";
import GetAllPostData from "@/lib/GetPostData";
import PainRelief from "@/components/shared/CallToAction";
import BenefitsOfRegularChiropracticCare, {
  benefitsOfRegularChiropracticCareBlog,
} from "@/components/static-blogs/blogs/benefits-of-regular-chiropractic-care";
import TheRoleOfChiropracticCare, {
  theRoleOfChiropracticCareBlog,
} from "@/components/static-blogs/blogs/the-role-of-chiropractic-care";
import WhatCausesSciaticNervePain, {
  whatCausesSciaticNervePainBlog,
} from "@/components/static-blogs/blogs/what-causes-sciatic-nerve-pain";
import HowChiropracticTreatmentHelpsReduceInflammationAndImproveMobility, {
  howChiropracticTreatmentHelpsReduceInflammationAndImproveMobilityBlog,
} from "@/components/static-blogs/blogs/how-chiropractic-treatment-helps-reduce-inflammation-and-improve-mobility";
import CanChiropracticCareImproveSleepQualityAndReduceNighttimePain, {
  canChiropracticCareImproveSleepQualityAndReduceNighttimePainBlog,
} from "@/components/static-blogs/blogs/can-chiropractic-care-improve-sleep-quality-and-reduce-nighttime-pain";
import WhatSupplementsHelpWithWeightLoss, {
  whatSupplementsHelpWithWeightLossBlog,
} from "@/components/static-blogs/blogs/what-supplements-help-with-weight-loss";
import HowChiropracticTherapySupportsRecoveryAfterSlipAndFallInjuries, {
  chiropracticTherapySlipFallRecoveryBlog,
} from "@/components/static-blogs/blogs/How Chiropractic Therapy Supports Recovery After Slip and Fall Injuries";
import MythsAboutChiropracticCareDebunked, {
  chiropracticCareMythsDebunkedBlog,
} from "@/components/static-blogs/blogs/Myths About Chiropractic Care Debunked";
import IsChiropracticCareEffectiveForDeskWorkersWithBackAndNeckPain, {
  chiropracticCareDeskWorkersBlog,
} from "@/components/static-blogs/blogs/is-chiropractic-care-effective-for-desk-workers-with-back-and-neck-pain";
import WhatIsTheDifferenceBetweenSciaticaAndLowerBackPain, {
  whatIsTheDifferenceBetweenSciaticaAndLowerBackPainBlog,
} from "@/components/static-blogs/blogs/what-is-the-difference-between-sciatica-and-lower-back-pain";
import WhenShouldYouSeeAChiropractorForBackPainSymptoms, {
  whenShouldYouSeeAChiropractorForBackPainSymptomsBlog,
} from "@/components/static-blogs/blogs/when-should-you-see-a-chiropractor-for-back-pain-symptoms";
import WhatIsTheBestSleepingPositionToReduceLowerBackPainAtNight, {
  whatIsTheBestSleepingPositionToReduceLowerBackPainAtNightBlog,
} from "@/components/static-blogs/blogs/what-is-the-best-sleeping-position-to-reduce-lower-back-pain-at-night";
import WhyDoesBackPainGetWorseAfterSittingAllDay, {
  whyDoesBackPainGetWorseAfterSittingAllDayBlog,
} from "@/components/static-blogs/blogs/why-does-back-pain-get-worse-after-sitting-all-day";
import CanYourSleepingPositionContributeToNeckPain, {
  canYourSleepingPositionContributeToNeckPainBlog,
} from "@/components/static-blogs/blogs/can-your-sleeping-position-contribute-to-neck-pain";
import WhyDoesLookingDownAtYourPhoneMakeYourNeckHurt, {
  whyDoesLookingDownAtYourPhoneMakeYourNeckHurtBlog,
} from "@/components/static-blogs/blogs/why-does-looking-down-at-your-phone-make-your-neck-hurt";
import WhatIsSpinalDecompressionAndWhoMayBenefitFromIt, {
  whatIsSpinalDecompressionAndWhoMayBenefitFromItBlog,
} from "@/components/static-blogs/blogs/what-is-spinal-decompression-and-who-may-benefit-from-it";
import SimpleDailyHabitsThatCanHelpYouMaintainBetterMobility, {
  simpleDailyHabitsThatCanHelpYouMaintainBetterMobilityBlog,
} from "@/components/static-blogs/blogs/simple-daily-habits-that-can-help-you-maintain-better-mobility";
import WhyDoesYourBackHurtMoreAtTheEndOfTheWorkday, {
  whyDoesYourBackHurtMoreAtTheEndOfTheWorkdayBlog,
} from "@/components/static-blogs/blogs/why-does-your-back-hurt-more-at-the-end-of-the-workday";
import HowWhiplashSymptomsCanChangeInTheDaysAfterAnAccident, {
  howWhiplashSymptomsCanChangeInTheDaysAfterAnAccidentBlog,
} from "@/components/static-blogs/blogs/how-whiplash-symptoms-can-change-in-the-days-after-an-accident";



const css = `
 h1, h2, p, br, nav {
  padding-top: 10px;
  padding-bottom: 10px;
  line-height: normal;
}

h1, h2 {
  font-style: blog;
}

h1 {
  font-size: 40px;
}

h2 {
  font-size: 25px;
}

p {
  font-size: 17px;
  padding-top: 6px;
  padding-bottom: 6px;
}

ul {
  list-style-type: disc;
}

`;

function extractTextFromHtml(htmlString) {
  // Use regex to strip HTML tags and extract plain text
  const plainText = htmlString.replace(/<\/?[^>]+(>|$)/g, "");
  return plainText;
}

function truncateText(text, wordLimit) {
  const words = text.split(/\s+/);
  if (words.length > wordLimit) {
    return words.slice(0, wordLimit).join(" ") + "...";
  }
  return text;
}

//Social Blog Share

export async function generateMetadata({ params }) {
  const staticBlog = [
    howWhiplashSymptomsCanChangeInTheDaysAfterAnAccidentBlog,
    whyDoesYourBackHurtMoreAtTheEndOfTheWorkdayBlog,
    simpleDailyHabitsThatCanHelpYouMaintainBetterMobilityBlog,
    whatIsSpinalDecompressionAndWhoMayBenefitFromItBlog,
    howChiropracticTreatmentHelpsReduceInflammationAndImproveMobilityBlog,
    benefitsOfRegularChiropracticCareBlog,
    whatCausesSciaticNervePainBlog,
    theRoleOfChiropracticCareBlog,
    canChiropracticCareImproveSleepQualityAndReduceNighttimePainBlog,
    whatSupplementsHelpWithWeightLossBlog,
    chiropracticTherapySlipFallRecoveryBlog,
    chiropracticCareMythsDebunkedBlog,
    chiropracticCareDeskWorkersBlog,
    whatIsTheDifferenceBetweenSciaticaAndLowerBackPainBlog,
    whenShouldYouSeeAChiropractorForBackPainSymptomsBlog,
    whatIsTheBestSleepingPositionToReduceLowerBackPainAtNightBlog,
    whyDoesBackPainGetWorseAfterSittingAllDayBlog,
    canYourSleepingPositionContributeToNeckPainBlog,
    whyDoesLookingDownAtYourPhoneMakeYourNeckHurtBlog,
  ].find((blog) => blog.slug === params.slug);

  if (staticBlog) {
    return {
      title: staticBlog.metaTitle || staticBlog.title,
      description: staticBlog.metaDescription || staticBlog.shortDescription,
      alternates: {
        canonical:
          staticBlog.canonicalPath ||
          `https://www.jachimekchiro.com/the-wellness-journal/${staticBlog.slug}`,
      },
      openGraph: {
        title: staticBlog.metaTitle || staticBlog.title,
        description: staticBlog.metaDescription || staticBlog.shortDescription,
        images: [
          {
            url: staticBlog.featuredImage.image.url,
            alt: staticBlog.featuredImage.altText,
          },
        ],
        url: `https://www.jachimekchiro.com/the-wellness-journal/${staticBlog.slug}`,
        type: "article",
        site_name: "Jachimek Chiropractic & Wellness Center",
      },
    };
  }

  const blogPostData = await GetAllPostData();

  const blogDetails = blogPostData?.data?.find(
    (blogs) => blogs.slug === params.slug
  );

  if (!blogDetails) {
    return {
      title: "Blog not found",
      description: "No blog post available.",
    };
  }

  const rawDescription = blogDetails?.body || "";
  const plainTextDescription = extractTextFromHtml(rawDescription);
  const shortDescription = truncateText(plainTextDescription, 120);

  return {
    title: blogDetails?.title,
    description: shortDescription,
    alternates: {
      canonical: `/the-wellness-journal/${blogDetails?.slug}`,
    },
    openGraph: {
      title: blogDetails?.title,
      description: shortDescription,
      images: blogDetails?.featuredImage?.image?.url,
      url: `https://www.jachimekchiro.com/the-wellness-journal/${blogDetails?.slug}`,
      type: "article",
      site_name: "Jachimek Chiropractic & Wellness Center",
    },
  };
}

// Main Code

const page = async ({ params }) => {
  const blogPostData = await GetAllPostData();
  const recentBlogs = [
    howWhiplashSymptomsCanChangeInTheDaysAfterAnAccidentBlog,
    whyDoesYourBackHurtMoreAtTheEndOfTheWorkdayBlog,
    simpleDailyHabitsThatCanHelpYouMaintainBetterMobilityBlog,
    whatIsSpinalDecompressionAndWhoMayBenefitFromItBlog,
    whyDoesLookingDownAtYourPhoneMakeYourNeckHurtBlog,
    canYourSleepingPositionContributeToNeckPainBlog,
    whyDoesBackPainGetWorseAfterSittingAllDayBlog,
    whatIsTheBestSleepingPositionToReduceLowerBackPainAtNightBlog,
    whenShouldYouSeeAChiropractorForBackPainSymptomsBlog,
    canChiropracticCareImproveSleepQualityAndReduceNighttimePainBlog,
    howChiropracticTreatmentHelpsReduceInflammationAndImproveMobilityBlog,
    benefitsOfRegularChiropracticCareBlog,
    whatCausesSciaticNervePainBlog,
    theRoleOfChiropracticCareBlog,
    whatSupplementsHelpWithWeightLossBlog,
    chiropracticTherapySlipFallRecoveryBlog,
    chiropracticCareMythsDebunkedBlog,
    chiropracticCareDeskWorkersBlog,
    whatIsTheDifferenceBetweenSciaticaAndLowerBackPainBlog,
    ...(blogPostData?.data || []),
  ].filter((blog) => blog?.published !== false);
  const staticBlogComponents = {
    [howWhiplashSymptomsCanChangeInTheDaysAfterAnAccidentBlog.slug]:
      HowWhiplashSymptomsCanChangeInTheDaysAfterAnAccident,
    [whyDoesYourBackHurtMoreAtTheEndOfTheWorkdayBlog.slug]:
      WhyDoesYourBackHurtMoreAtTheEndOfTheWorkday,
    [simpleDailyHabitsThatCanHelpYouMaintainBetterMobilityBlog.slug]:
      SimpleDailyHabitsThatCanHelpYouMaintainBetterMobility,
    [whatIsSpinalDecompressionAndWhoMayBenefitFromItBlog.slug]:
      WhatIsSpinalDecompressionAndWhoMayBenefitFromIt,
    [howChiropracticTreatmentHelpsReduceInflammationAndImproveMobilityBlog.slug]:
      HowChiropracticTreatmentHelpsReduceInflammationAndImproveMobility,
    [benefitsOfRegularChiropracticCareBlog.slug]:
      BenefitsOfRegularChiropracticCare,
    [whatCausesSciaticNervePainBlog.slug]: WhatCausesSciaticNervePain,
    [theRoleOfChiropracticCareBlog.slug]: TheRoleOfChiropracticCare,
    [canChiropracticCareImproveSleepQualityAndReduceNighttimePainBlog.slug]:
      CanChiropracticCareImproveSleepQualityAndReduceNighttimePain,
    [whatSupplementsHelpWithWeightLossBlog.slug]:
      WhatSupplementsHelpWithWeightLoss,
    [chiropracticTherapySlipFallRecoveryBlog.slug]:
      HowChiropracticTherapySupportsRecoveryAfterSlipAndFallInjuries,
    [chiropracticCareMythsDebunkedBlog.slug]:
      MythsAboutChiropracticCareDebunked,
    [chiropracticCareDeskWorkersBlog.slug]:
      IsChiropracticCareEffectiveForDeskWorkersWithBackAndNeckPain,
    [whatIsTheDifferenceBetweenSciaticaAndLowerBackPainBlog.slug]:
      WhatIsTheDifferenceBetweenSciaticaAndLowerBackPain,
    [whenShouldYouSeeAChiropractorForBackPainSymptomsBlog.slug]:
      WhenShouldYouSeeAChiropractorForBackPainSymptoms,
    [whatIsTheBestSleepingPositionToReduceLowerBackPainAtNightBlog.slug]:
      WhatIsTheBestSleepingPositionToReduceLowerBackPainAtNight,
    [whyDoesBackPainGetWorseAfterSittingAllDayBlog.slug]:
      WhyDoesBackPainGetWorseAfterSittingAllDay,
    [canYourSleepingPositionContributeToNeckPainBlog.slug]:
      CanYourSleepingPositionContributeToNeckPain,
    [whyDoesLookingDownAtYourPhoneMakeYourNeckHurtBlog.slug]:
      WhyDoesLookingDownAtYourPhoneMakeYourNeckHurt,
  };
  const StaticBlogComponent = staticBlogComponents[params.slug];

  if (StaticBlogComponent) {
    return (
      <>
        <BreadcrumbSection
          subtitle="Get Pain Relief Today With Tampa Bays Chiropractor"
          title="My Blog"
          items={[{ label: "Home", href: "/" }, { label: "My Blog" }]}
        />
        <StaticBlogComponent recentBlogs={recentBlogs} />
        <PainRelief />
      </>
    );
  }

  const blogDetails = blogPostData?.data?.filter(
    (blogs) => blogs.slug === params.slug
  );

  const postDate = (date) => {
    const formattedDate = new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    return formattedDate;
  };

  // console.log("check data", blogDetails);
  if (!blogDetails || blogDetails.length === 0) {
    return (
      <>
        <style>{css}</style>
        <BreadcrumbSection
          title="Transform Your Body with Medical Weight Loss Tampa"
          items={[
            { label: "Home", href: "/" },
            { label: "The Wellness Journal" }, // current page (no href)
          ]}
        />
        <div className="max-w-[1640px] mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            No Blog Found
          </h2>
          <p className="text-lg text-gray-600">
            The requested blog post could not be found.
          </p>
        </div>
      </>
    );
  }
  return (
    <>
      <style>{css}</style>
      <BreadcrumbSection
        subtitle="Get Pain Relief Today With Tampa Bays Chiropractor"
        title="My Blog"
        items={[
          { label: "Home", href: "/" },
          { label: "My Blog" }, // current page (no href)
        ]}
      />

      <div className="grid gap-12 mb-10 gird-col-1 sm:grid-cols-3 max-w-[1640px] mx-auto">
        {blogDetails?.map((blogs, index) => (
          <div key={index} className="col-span-2">
            <div className="flex items-center justify-between">
              <p className="text-[.9rem] md:text-[1rem] text-black text-left italic mt-4 ">
                {blogs?.category || "Blog Post"}
              </p>
              {/* <p className="text-[.9rem] md:text-[1rem] text-black text-left italic mt-4 ">
                {postDate(blogs?.createdAt)}
              </p> */}
            </div>

            <Image
              width={1000}
              height={300}
              src={blogs?.featuredImage?.image?.url}
              alt={blogs?.featuredImage?.altText}
              className="w-full h-auto bg-center bg-cover rounded-2xl"
            />
            <p className="text-[.9rem] md:text-[1rem] text-black text-left italic mt-4 ">
              {postDate(blogs?.createdAt)}
            </p>
            <h2
              className={`mb-0 md:mb-4 text-2xl md:text-4xl font-bold tracking-normal text-left text-[#1B2639] my-8`}
            >
              {blogs?.title}
            </h2>
            <div className="mt-2 text-md">{parse(blogs?.body)}</div>
          </div>
        ))}

        <div className="col-span-2 sm:col-span-1 h-[100%] md:h-[1000px] overflow-y-scroll overflow-x-hidden  p-3 rounded-lg">
          <h2 className="font-medium text-4xl text-black border-b-2 border-gray-500 pb-4 mb-6">
            Recent Blogs
          </h2>
          {recentBlogs
            ?.filter((pub, no) => pub.published === true)
            ?.map((blogs, index) => (
              <Link
                className="flex items-start gap-2 ps-3 py-3 drop-shadow-lg bg-white my-3"
                key={index}
                href={`/the-wellness-journal/${blogs?.slug}`}
              >
                <Image
                  width={180}
                  height={180}
                  src={blogs?.featuredImage?.image?.url}
                  alt={blogs?.featuredImage?.altText}
                  className="w-[100px] h-auto bg-center bg-cover"
                />
                <div>
                  <div className="text-md font-bold text-black text-left line-clamp-2">
                    {blogs?.title}
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>

      <PainRelief />
    </>
  );
};

export default page;
