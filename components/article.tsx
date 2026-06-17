"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";
import Image from "next/image";
import styles from "./article.module.css";

export type ArticleType = {
  className?: string;
  k?: string;
  image1: string;
  reactNativeFirebase?: string;
  addFirebaseFeaturesToYourReact?: string;

  /** Style props */
  imageIconWidth?: CSSProperties["width"];
  imageIconHeight?: CSSProperties["height"];
  textWidth?: CSSProperties["width"];
  textPadding?: CSSProperties["padding"];
  reactNativeFirebaseWidth?: CSSProperties["width"];
};

const Article: NextPage<ArticleType> = ({
  className = "",
  k,
  image1,
  imageIconWidth,
  imageIconHeight,
  textWidth,
  textPadding,
  reactNativeFirebase,
  reactNativeFirebaseWidth,
  addFirebaseFeaturesToYourReact,
}) => {
  const imageIconStyle: CSSProperties = useMemo(() => {
    return {
      width: imageIconWidth,
      height: imageIconHeight,
    };
  }, [imageIconWidth, imageIconHeight]);

  const textStyle: CSSProperties = useMemo(() => {
    return {
      width: textWidth,
      padding: textPadding,
    };
  }, [textWidth, textPadding]);

  const reactNativeFirebaseStyle: CSSProperties = useMemo(() => {
    return {
      width: reactNativeFirebaseWidth,
    };
  }, [reactNativeFirebaseWidth]);

  return (
    <div className={[styles.article, className].join(" ")}>
      <div className={styles.link}>
        <div className={styles.text}>
          <Image
            className={styles.imageIcon}
            loading="lazy"
            width={24}
            height={24}
            sizes="100vw"
            alt=""
            src="/Image16@2x.png"
          />
          <div className={styles.k}>{k}</div>
        </div>
        <Image
          className={styles.imageIcon2}
          loading="lazy"
          width={120}
          height={120}
          sizes="100vw"
          alt=""
          src={image1}
          style={imageIconStyle}
        />
        <div className={styles.container}>
          <div className={styles.heading3}>
            <div className={styles.text2} style={textStyle}>
              <div
                className={styles.reactNativeFirebase}
                style={reactNativeFirebaseStyle}
              >
                {reactNativeFirebase}
              </div>
            </div>
            <Image
              className={styles.icon}
              loading="lazy"
              width={12}
              height={18}
              sizes="100vw"
              alt=""
              src="/Icon.svg"
            />
          </div>
          <div className={styles.paragraph}>
            <div className={styles.addFirebaseFeatures}>
              {addFirebaseFeaturesToYourReact}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Article;
