"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";
import Image from "next/image";
import styles from "./container.module.css";

export type ContainerType = {
  className?: string;
  empoweringDevelopersThrough?: string;
  ourOpenSourceSoftwareImproves?: string;
  exploreOpenSourceResources?: string;

  /** Style props */
  containerWidth?: CSSProperties["width"];
  containerPadding?: CSSProperties["padding"];
  heading2Width?: CSSProperties["width"];
  empoweringDevelopersThroughWidth?: CSSProperties["width"];
  paragraphWidth?: CSSProperties["width"];
  ourOpenSourceSoftwareWidth?: CSSProperties["width"];
};

const Container: NextPage<ContainerType> = ({
  className = "",
  containerWidth,
  containerPadding,
  heading2Width,
  empoweringDevelopersThrough,
  empoweringDevelopersThroughWidth,
  paragraphWidth,
  ourOpenSourceSoftwareImproves,
  ourOpenSourceSoftwareWidth,
  exploreOpenSourceResources,
}) => {
  const containerStyle: CSSProperties = useMemo(() => {
    return {
      width: containerWidth,
      padding: containerPadding,
    };
  }, [containerWidth, containerPadding]);

  const heading2Style: CSSProperties = useMemo(() => {
    return {
      width: heading2Width,
    };
  }, [heading2Width]);

  const empoweringDevelopersThroughStyle: CSSProperties = useMemo(() => {
    return {
      width: empoweringDevelopersThroughWidth,
    };
  }, [empoweringDevelopersThroughWidth]);

  const paragraphStyle: CSSProperties = useMemo(() => {
    return {
      width: paragraphWidth,
    };
  }, [paragraphWidth]);

  const ourOpenSourceSoftwareStyle: CSSProperties = useMemo(() => {
    return {
      width: ourOpenSourceSoftwareWidth,
    };
  }, [ourOpenSourceSoftwareWidth]);

  return (
    <div
      className={[styles.container, className].join(" ")}
      style={containerStyle}
    >
      <div className={styles.heading2} style={heading2Style}>
        <h1
          className={styles.empoweringDevelopersThrough}
          style={empoweringDevelopersThroughStyle}
        >
          {empoweringDevelopersThrough}
        </h1>
      </div>
      <div className={styles.paragraphMargin}>
        <div className={styles.paragraph} style={paragraphStyle}>
          <div
            className={styles.ourOpenSourceSoftware}
            style={ourOpenSourceSoftwareStyle}
          >
            {ourOpenSourceSoftwareImproves}
          </div>
        </div>
      </div>
      <div className={styles.inlineContent}>
        <div className={styles.link}>
          <div className={styles.exploreOpenSourceResources}>
            {exploreOpenSourceResources}
          </div>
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

export default Container;
