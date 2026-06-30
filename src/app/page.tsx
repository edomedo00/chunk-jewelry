"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "./page.module.css";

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

export default function Home() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: direction === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  return (
    <>
      <header className="header">
        <button className="btn btn-menu">Menu</button>
        <div className="logo-container">
          <Image
            src="/images/chunk_logo.svg"
            alt="Chunk Jewelry logo"
            width={120}
            height={40}
            className="logo"
          ></Image>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.hero}>
          <Image
            src="/images/hero_chaos.svg"
            alt="Chunk Jewelry logo"
            width={120}
            height={40}
            className={styles.hero_chaos}
          ></Image>
          <div className={styles.hero_bottom}>
            <Image
              src="/images/chunk_figure.svg"
              alt="Chunk Jewelry logo"
              width={120}
              height={40}
              className={styles.hero_figure}
            ></Image>
            <p className={styles.hero_text}>
              EL MAXIMALISMO ES UN ESTILO O ENFOQUE ARTÍSTICO, ESTÉTICO O
              FILOSÓFICO QUE SE CARACTERIZA POR LA EXAGERACIÓN, LA ABUNDANCIA Y
              EL USO DE ELEMENTOS DE FORMA RECARGADA. ES LO CONTRARIO DEL
              MINIMALISMO, QUE BUSCA LA SIMPLICIDAD Y LA REDUCCIÓN A LO
              ESENCIAL. EN EL MAXIMALISMO, SE FAVORECE LA ACUMULACIÓN, LA MEZCLA
              DE COLORES, TEXTURAS Y FORMAS, CREANDO COMPOSICIONES QUE PUEDEN
              PARECER SATURADAS, PERO QUE BUSCAN TRANSMITIR UNA SENSACIÓN DE
              RIQUEZA, ENERGÍA Y COMPLEJIDAD.
            </p>
          </div>
        </section>
        <section className={styles.first_images_section}>
          <Image
            src="/images/sec1_jewl.png"
            alt="Collar"
            width={120}
            height={40}
            className={styles.fis_jewl}
          ></Image>
          <Image
            src="/images/sec1_model.png"
            alt="Model"
            width={120}
            height={40}
            className={styles.fis_model}
          ></Image>
          <p className={styles.fis_chunk_summer}>CHUNK SUMMER</p>
          <p className={styles.fis_2026}>2026</p>
          <button className={`btn ${styles.btn_comprar}`}>COMPRAR</button>
        </section>
        <section className={styles.carousel}>
          <div className={styles.carousel_head}>
            <p className={styles.carousel_onsale}>on sale</p>
            <button className={`btn ${styles.carousel_vermas}`}>Ver mas</button>
          </div>
          <div className={styles.carousel_track} ref={carouselRef}>
            {carouselItems.map((item) => (
              <div className={styles.carousel_item} key={item.name}>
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
              </div>
            ))}
          </div>

          <button
            className={`btn ${styles.carousel_arrow} ${styles.carousel_arrow_left}`}
            aria-label="Previous item"
            onClick={() => scrollCarousel("left")}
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
            onClick={() => scrollCarousel("right")}
          >
            <Image
              src="/images/right_arrow.svg"
              alt="Next item"
              width={40}
              height={40}
              className={styles.arrow_svg}
            ></Image>
          </button>
        </section>
      </main>
    </>
  );
}
