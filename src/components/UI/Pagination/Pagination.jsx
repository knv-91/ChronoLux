import "./pagination.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Pagination({ totalPages, currentPage, onPageChange }) {

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (totalPages <= 1) return null;

  return (
    <div className="lux-pagination">

      {/* Previous */}
      <button
        className="nav-btn"
        disabled={currentPage === 1}
        onClick={() => {
          onPageChange(currentPage - 1);
          document.getElementById("products-top")?.scrollIntoView({
            behavior:"smooth",
            block:"start"
          });
        }}
      >
        <FaChevronLeft />
      </button>

      {/* Page numbers */}
      {pages.map(page => (
        <button
          key={page}
          className={`page-btn ${currentPage === page ? "active" : ""}`}
          onClick={() => {
            onPageChange(page);
            document.getElementById("products-top")?.scrollIntoView({
            behavior:"smooth",
            block:"start"
          });
          }}
        >
          {page}
        </button>
      ))}

      {/* Next */}
      <button
        className="nav-btn"
        disabled={currentPage === totalPages}
        onClick={() => {
          onPageChange(currentPage + 1);
          document.getElementById("products-top")?.scrollIntoView({
            behavior:"smooth",
            block:"start"
          });
        }}
      >
        <FaChevronRight />
      </button>

    </div>
  );
}