"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import { ProductCarousel } from "../components/ProductCarousel";

export default function Home() {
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
          <div className={styles.fis_head}>
            <p>CHUNK SUMMER</p>
            <p>2026</p>
          </div>
          <button className={`btn ${styles.btn_comprar}`}>COMPRAR</button>
        </section>
        <section className={styles.carousel}>
          <div className={styles.carousel_head}>
            <p className={styles.carousel_onsale}>on sale</p>
            {/* <button className={`btn ${styles.carousel_vermas}`}>Ver mas</button> */}
            <p className={styles.carousel_vermas}>colleccion</p>
          </div>

          <ProductCarousel />
        </section>
        <section className={styles.about_us}>
          <div className={styles.about_us_head}>
            <p>About us</p>
            <p>CHUNK.</p>
          </div>
          <div className={styles.about_us_center}>
            <p className={styles.about_us_title}>
              authentic lifestyle since 2025.
            </p>
            <p className={styles.about_us_text}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam cum
              enim expedita delectus deserunt dolore rerum dolores facilis
              assumenda deleniti nulla, harum porro beatae laboriosam sapiente
              vel. Totam, tenetur molestiae. Lorem ipsum dolor sit amet
              consectetur adipisicing elit. Nam cum enim expedita delectus
              deserunt dolore rerum dolores facilis assumenda deleniti nulla,
              harum porro beatae laboriosam sapiente vel. Totam, tenetur
              molestiae.
            </p>
          </div>
        </section>
        <section className={styles.new_release}>
          <Image
            src="/images/sec4_collar.png"
            alt="Collar"
            width={120}
            height={40}
            className={styles.nr_collar}
          ></Image>
          <Image
            src="/images/sec4_hand.png"
            alt="Model"
            width={120}
            height={40}
            className={styles.nr_hand}
          ></Image>
          <div className={styles.new_release_head}>
            <p>new release</p>
            <p>chunk n movies</p>
          </div>

          <button className={`btn ${styles.btn_comprar_blue}`}>COMPRAR</button>
        </section>
      </main>
      <footer className="footer">
        <div className="footer_left">
          <p>contacto</p>
          <div className="footer_left_bt">
            <div className="footer_instagram"></div>
            <p>chunk</p>
          </div>
        </div>

        <div className="footer_center">
          <div className="footer_img_container">
            <Image
              src="/images/footer_lemon.png"
              alt="Chunk footer lemon jewelry image"
              width={702}
              height={978}
              className="footer_img"
              loading="eager"
            />
            <button className="btn btn-leave_msg">leave us a message</button>
          </div>
          <p>
            EL MAXIMALISMO ES UN ESTILO O ENFOQUE ARTÍSTICO, ESTÉTICO O
            FILOSÓFICO QUE SE CARACTERIZA POR LA EXAGERACIÓN, LA ABUNDANCIA Y EL
            USO DE ELEMENTOS DE FORMA RECARGADA. ES LO CONTRARIO DEL
            MINIMALISMO, QUE BUSCA LA SIMPLICIDAD Y LA REDUCCIÓN A LO ESENCIAL.
            EN EL MAXIMALISMO, SE FAVORECE LA ACUMULACIÓN, LA MEZCLA DE COLORES,
            TEXTURAS Y FORMAS, CREANDO COMPOSICIONES QUE PUEDEN PARECER
            SATURADAS, PERO QUE BUSCAN TRANSMITIR UNA SENSACIÓN DE RIQUEZA,
            ENERGÍA Y COMPLEJIDAD.
          </p>
        </div>

        <div className="footer_right">
          <p>call us if you get lost</p>
          <div className="footer_right_bt">
            <div className="footer_tiktok"></div>
            <p>2026</p>
          </div>
        </div>
      </footer>
    </>
  );
}
