import "./reviews.css";
import { FaStar, FaCheckCircle } from "react-icons/fa";

export default function Reviews({ reviews = [] }) {

  const totalReviews = reviews.length;

  const avgRating =
    totalReviews === 0
      ? 0
      : (
          reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
        ).toFixed(1);

  const starCount = (star) =>
    reviews.filter((r) => r.rating === star).length;

  return (
    <section className="reviews-section">

      <div className="reviews-header">
        <h2>Customer Reviews</h2>
        <p>Trusted by collectors worldwide</p>
      </div>

      <div className="rating-summary">

        <div className="rating-score">
          <h1>{avgRating}</h1>
          <p>Out of 5</p>
        </div>

        <div className="rating-bars">
          {[5,4,3,2,1].map(star => {

            const count = starCount(star);
            const percentage =
              totalReviews === 0
                ? 0
                : (count / totalReviews) * 100;

            return (
              <div key={star} className="bar-row">

                <span>{star} ★</span>

                <div className="bar">
                  <div
                    className="fill"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

              </div>
            );

          })}
        </div>

      </div>

      <div className="reviews-grid">

        {reviews.length === 0 && (
          <p className="no-review">No reviews yet.</p>
        )}

        {reviews.map((review, index) => (
          <div key={index} className="review-card">

            <div className="review-top">
              <h4>{review.name}</h4>
              <span className="verified">
                <FaCheckCircle /> Verified Buyer
              </span>
            </div>

            <div className="stars">
              {[...Array(review.rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <p className="comment">{review.comment}</p>

            <span className="date">{review.date}</span>

          </div>
        ))}

      </div>

    </section>
  );
}