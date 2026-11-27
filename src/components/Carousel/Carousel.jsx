// src/components/Carousel/Carousel.jsx
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import styles from "./Carousel.module.css";

const Carousel = ({ images = [], autoPlay = true, interval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Landscape photos fill the frame; portrait ones are shown whole on a blurred backdrop
  const [landscape, setLandscape] = useState({});
  const count = images?.length ?? 0;

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % count);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + count) % count);

  // Restarts the timer whenever the slide changes, so manual navigation isn't cut short
  useEffect(() => {
    if (!autoPlay || count < 2) return;
    const id = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % count),
      interval
    );
    return () => clearInterval(id);
  }, [currentIndex, autoPlay, interval, count]);

  // Guard against empty array
  if (count === 0) return null;

  return (
    <div
      className={styles.carouselRoot}
      role="region"
      aria-roledescription="karusell"
      aria-label="Bilder fra Flesvik Juletre"
    >
      {images.map((image, i) => (
        <div
          key={i}
          className={`${styles.slideWrap} ${
            i === currentIndex ? styles.show : ""
          }`}
          aria-hidden={i === currentIndex ? "false" : "true"}
        >
          {/* Blurred copy fills the frame behind portrait/odd-sized photos */}
          <img
            src={image.src}
            alt=""
            className={styles.slideBackdrop}
            loading={i === 0 ? "eager" : "lazy"}
          />
          <img
            src={image.src}
            alt={image.alt || `Bilde ${i + 1} fra Flesvik Juletre`}
            className={`${styles.slideImg} ${
              landscape[i] ? styles.slideImgCover : ""
            }`}
            onLoad={(e) => {
              const { naturalWidth, naturalHeight } = e.currentTarget;
              const isLandscape = naturalWidth > naturalHeight;
              setLandscape((prev) => ({ ...prev, [i]: isLandscape }));
            }}
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      <button
        type="button"
        className={styles.prevBtn}
        onClick={prevSlide}
        aria-label="Forrige bilde"
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <button
        type="button"
        className={styles.nextBtn}
        onClick={nextSlide}
        aria-label="Neste bilde"
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>

      <div className={styles.dots}>
        {images.map((_, i) => (
          <button
            type="button"
            key={i}
            aria-label={`Gå til bilde ${i + 1}`}
            aria-current={i === currentIndex}
            className={`${styles.dot} ${
              i === currentIndex ? styles.dotActive : ""
            }`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
