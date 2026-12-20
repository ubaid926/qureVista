import type { Testimonial } from "./testimonialsConfig";

type ReviewStructuredDataProps = {
  review: Testimonial;
  businessName: string;
  publisherControlsReviews: boolean;
  // Supply the genuine rating only when the same rating is visible alongside the review.
  visibleRating?: number;
};

// Render once on an independently published page that features a single review.
export default function ReviewStructuredData({
  review,
  businessName,
  publisherControlsReviews,
  visibleRating,
}: ReviewStructuredDataProps) {
  // Google excludes reviews that the reviewed business publishes about itself.
  if (publisherControlsReviews || review.approved !== true ||
    visibleRating === undefined || !Number.isFinite(visibleRating) || visibleRating < 1 || visibleRating > 5) {
    return null;
  }

  const reviewObject = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@type": "LocalBusiness", name: businessName },
    author: { "@type": "Person", name: review.fullName },
    reviewBody: review.quote,
    reviewRating: { "@type": "Rating", ratingValue: visibleRating },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewObject).replace(/</g, "\\u003c") }}
    />
  );
}
