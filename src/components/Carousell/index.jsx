import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Virtual } from "swiper/modules";
import { Link } from "@tanstack/react-router";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./styles.module.css";

function Carousel({ slides, to = "" }) {
  return (
    <div className={styles.carouselContainer}>
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        slidesPerView={"auto"}
        spaceBetween={36}
        breakpoints={{
          600: {
            centeredSlides: false,
          },
          0: {
            centeredSlides: true,
          },
        }}
        className={styles.carousel}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <Link to={to} className={styles.slideContainer}>
              <h3>{slide.name}</h3>
              <img
                className={styles.slide}
                src={`/api/images/${slide.imageKey}`}
                alt={slide.alt || `Taggi ${index + 1}`}
              />
              <p>{slide.description}</p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Carousel;
