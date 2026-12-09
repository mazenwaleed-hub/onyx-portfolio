
import { books } from "../data/books";
import "./BooksLibrary.css";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, UserRound } from "lucide-react";

export function BooksLibrary() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const whatsappNumber = "201207785201";

  // Scroll Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // WhatsApp
  const getBook = (book) => {
    const message = `Hello! I'm interested in getting the "${book.title}" book (Version ${book.version}).`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="Books"
      ref={sectionRef}
      className={visible ? "books-visible" : ""}
    >
      <div className="text books-animate">
        <div className="small-header">
          <div className="line"></div>
          <h4>Our Library</h4>
          <div className="line"></div>
        </div>

        <div className="header">
          <h2>Explore Our Books</h2>
          <p>
            Discover educational resources and carefully structured
            guides designed to support your learning journey.
          </p>
        </div>
      </div>

      <div className="books-container">
        {books.map((book, index) => (
          <div
            className="book-card book-card-animate"
            key={book.id}
            style={{ "--delay": `${index * 150}ms` }}
          >
            {/* Book Image */}

            <div className="book-image">
              <img
                src={book.image}
                alt={`${book.title} book cover`}
                loading="lazy"
              />
            </div>

            {/* Book Content */}

            <div className="book-content">
              <div className="book-top-info">
                <span className="book-category">
                  {book.category}
                </span>

                <span className="book-version">
                  Version {book.version}
                </span>
              </div>

              <h3>{book.title}</h3>

              <p className="book-description">
                {book.description}
              </p>

              <div className="book-details">
                <div>
                  <UserRound size={16} />
                  <span>{book.author}</span>
                </div>

                <div>
                  <Globe size={16} />
                  <span>{book.language}</span>
                </div>
              </div>

              {/* Get It Button */}

              <button
                type="button"
                className="book-get-btn"
                onClick={() => getBook(book)}
              >
                Get it
                <ArrowUpRight size={19} />
              </button>

              <div className="book-footer">
                <span>ONYX Digital Library</span>
                <span>Digital Book</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
