"use client";

import useEmblaCarousel from "embla-carousel-react";
import styles from "./ProductCarousel.module.css";
import Image from "next/image";
import { useState } from "react";

const carouselItems = [
  {
    image: "/images/jewl_1.png",
    name: "CHUNK NO. 87",
  },
  {
    image: "/images/jewl_2.png",
    name: "CHUNK NO. 60",
  },
  {
    image: "/images/jewl_3.png",
    name: "CHUNK NO. 55",
  },
  {
    image: "/images/jewl_1.png",
    name: "CHUNK NO. 87",
  },
  {
    image: "/images/jewl_2.png",
    name: "CHUNK NO. 60",
  },
  {
    image: "/images/jewl_3.png",
    name: "CHUNK NO. 55",
  },
];

export function ProductCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  const [selectedItem, setSelectedItem] = useState<null | {
    image: string;
    name: string;
  }>(null);

  return (
    <>
      <div className={styles.carousel_viewport} ref={emblaRef}>
        <div className={styles.carousel_track}>
          {carouselItems.map((item, index) => (
            <div className={styles.carousel_item} key={`${item.name}-${index}`}>
              <button
                className={styles.carousel_image_button}
                onClick={() => setSelectedItem(item)}
                aria-label={`Open ${item.name}`}
              >
                <div className={styles.carousel_image_wrap}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={500}
                    height={500}
                    className={styles.carousel_item_img}
                  ></Image>
                </div>
                <p className={styles.carousel_item_description}>{item.name}</p>
              </button>
            </div>
          ))}
        </div>
      </div>
      <button
        className={`btn ${styles.carousel_arrow} ${styles.carousel_arrow_left}`}
        aria-label="Previous item"
        onClick={() => emblaApi?.scrollPrev()}
      >
        <Image
          src="/images/left_arrow.svg"
          alt="Previous item"
          width={40}
          height={40}
          className={styles.arrow_svg}
        ></Image>
      </button>

      <button
        className={`btn ${styles.carousel_arrow} ${styles.carousel_arrow_right}`}
        aria-label="Next item"
        onClick={() => emblaApi?.scrollNext()}
      >
        <Image
          src="/images/right_arrow.svg"
          alt="Next item"
          width={40}
          height={40}
          className={styles.arrow_svg}
        ></Image>
      </button>

      {selectedItem && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <button
            className={styles.lightbox_close}
            onClick={() => setSelectedItem(null)}
            aria-label="Close image"
          >
            <Image
              src="/images/close.svg"
              alt=""
              width={40}
              height={40}
            ></Image>
          </button>

          <div
            className={styles.lightbox_image_wrap}
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selectedItem.image}
              alt={selectedItem.name}
              width={1000}
              height={1000}
              className={styles.lightbox_image}
            ></Image>
          </div>
        </div>
      )}
    </>
  );
}
