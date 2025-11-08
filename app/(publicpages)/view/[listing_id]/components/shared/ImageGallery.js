// components/shared/ImageGallery.js
"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "../../page.module.css";

export default function ImageGallery({ images, title }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <div className={`mb-4 ${styles.fadeIn}`}>
      <Image
        width={800}
        height={450}
        src={images[activeImageIndex]}
        alt="nothing"
        className={styles.galleryMain}
      />
      <div className={styles.galleryThumbnails}>
        {images.slice(0, 5).map((image, index) => (
          <Image
            width={120}
            height={90}
            key={index}
            src={image}
            alt={`${title} ${index + 1}`}
            className={`${styles.galleryThumbnail} ${
              index === activeImageIndex ? styles.active : ""
            }`}
            onClick={() => setActiveImageIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}