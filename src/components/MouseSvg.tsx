"use client";

import { useEffect, useRef } from "react";
import styles from "./MouseSvg.module.css";
import Image from "next/image";

export default function MouseSVG() {
  const svgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let currentX = mouseX;
    let currentY = mouseY;

    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      if (svgRef.current) {
        svgRef.current.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={svgRef} className={styles.cursorSvg}>
      <Image
        src="/images/cursor.svg"
        alt="cursor"
        width={48}
        height={48}
        className={styles.cursorSvg_img}
      />
    </div>
  );
}
