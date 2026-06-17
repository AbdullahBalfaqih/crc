"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";
import Image from "next/image";
import styles from "./list-item1.module.css";

export type ListItem1Type = {
  className?: string;
  imageStayInformed: string;
  stayInformed?: string;
  getTheLatestNewsUpdatesAnd?: string;
  followUsOnX?: string;
  imageStayInformed1: string;

  /** Style props */
  listItemBackground?: CSSProperties["background"];
  textWidth?: CSSProperties["width"];
  textPadding?: CSSProperties["padding"];
  followUsOnWidth?: CSSProperties["width"];
};

const ListItem1: NextPage<ListItem1Type> = ({
  className = "",
  listItemBackground,
  imageStayInformed,
  stayInformed,
  getTheLatestNewsUpdatesAnd,
  textWidth,
  textPadding,
  followUsOnX,
  followUsOnWidth,
  imageStayInformed1,
}) => {
  const listItemStyle: CSSProperties = useMemo(() => {
    return {
      background: listItemBackground,
    };
  }, [listItemBackground]);

  const text1Style: CSSProperties = useMemo(() => {
    return {
      width: textWidth,
      padding: textPadding,
    };
  }, [textWidth, textPadding]);

  const followUsOnStyle: CSSProperties = useMemo(() => {
    return {
      width: followUsOnWidth,
    };
  }, [followUsOnWidth]);

  return (
    <div
      className={[styles.listItem, className].join(" ")}
      style={listItemStyle}
    >
      <div className={styles.link}>
        <Image
          className={styles.imageStayInformed}
          loading="lazy"
          width={48}
          height={48}
          sizes="100vw"
          alt=""
          src={imageStayInformed}
        />
        <div className={styles.heading3}>
          <div className={styles.stayInformed}>{stayInformed}</div>
        </div>
        <div className={styles.paragraph}>
          <div className={styles.getTheLatest}>
            {getTheLatestNewsUpdatesAnd}
          </div>
        </div>
        <div className={styles.container}>
          <div className={styles.text} style={text1Style}>
            <div className={styles.followUsOn} style={followUsOnStyle}>
              {followUsOnX}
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
      </div>
      <Image
        className={styles.imageStayInformed2}
        width={288}
        height={275}
        sizes="100vw"
        alt=""
        src={imageStayInformed1}
      />
    </div>
  );
};

export default ListItem1;
