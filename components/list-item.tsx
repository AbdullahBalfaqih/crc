"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";
import Image from "next/image";
import styles from "./list-item.module.css";

export type ListItemType = {
  className?: string;
  image: string;
  sDKDevelopment?: string;
  empowerDevelopersWithReliable?: string;

  /** Style props */
  heading3Width?: CSSProperties["width"];
  sDKDevelopmentWidth?: CSSProperties["width"];
  inlineContentPadding?: CSSProperties["padding"];
};

const ListItem: NextPage<ListItemType> = ({
  className = "",
  image,
  heading3Width,
  sDKDevelopment,
  sDKDevelopmentWidth,
  empowerDevelopersWithReliable,
  inlineContentPadding,
}) => {
  const heading3Style: CSSProperties = useMemo(() => {
    return {
      width: heading3Width,
    };
  }, [heading3Width]);

  const sDKDevelopmentStyle: CSSProperties = useMemo(() => {
    return {
      width: sDKDevelopmentWidth,
    };
  }, [sDKDevelopmentWidth]);

  const inlineContentStyle: CSSProperties = useMemo(() => {
    return {
      padding: inlineContentPadding,
    };
  }, [inlineContentPadding]);

  return (
    <div className={[styles.listItem, className].join(" ")}>
      <div className={styles.container}>
        <Image
          className={styles.imageIcon}
          loading="lazy"
          width={24}
          height={24}
          sizes="100vw"
          alt=""
          src={image}
        />
        <div className={styles.heading3} style={heading3Style}>
          <div className={styles.sdkDevelopment} style={sDKDevelopmentStyle}>
            {sDKDevelopment}
          </div>
        </div>
      </div>
      <div className={styles.paragraph}>
        <div className={styles.empowerDevelopersWith}>
          {empowerDevelopersWithReliable}
        </div>
      </div>
      <div className={styles.inlineContent} style={inlineContentStyle}>
        <div className={styles.link}>
          <div className={styles.learnMore}>{`Learn more `}</div>
          <div className={styles.iconMargin}>
            <Image
              className={styles.icon}
              width={12}
              height={18}
              sizes="100vw"
              alt=""
              src="/Icon.svg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListItem;
