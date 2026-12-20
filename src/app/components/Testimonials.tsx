import ReviewStructuredData from "./ReviewStructuredData";
import SectionDivider from "./SectionDivider";
import TestimonialsSlider from "./TestimonialsSlider";
import { approvedTestimonials, getGoogleReviewsUrl, testimonialsConfig } from "./testimonialsConfig";

export default function Testimonials() {
  if (!testimonialsConfig.enabled) return null;

  const approved = approvedTestimonials.filter((review) => review.approved === true);
  const googleReviewsUrl = getGoogleReviewsUrl(testimonialsConfig.googleReviewsUrl);
  const cards = approved.slice(0, 6);
  if (cards.length < 3) return null;

  return (
    <>
      <TestimonialsSlider cards={cards} googleReviewsUrl={googleReviewsUrl} />
      {approved.length > 0 && (
        <ReviewStructuredData review={approved[0]} businessName="Qure Vista" publisherControlsReviews />
      )}
      <SectionDivider paddingClassName="py-0.5 sm:py-[3px] lg:py-1" />
    </>
  );
}
