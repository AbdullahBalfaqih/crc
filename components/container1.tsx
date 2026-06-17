"use client";
import type { NextPage } from "next";
import { useState } from "react";
import Image from "next/image";
import Container from "./container";
import Article from "./article";
import styles from "./container1.module.css";

export type Container1Type = {
  className?: string;
};

const Container1: NextPage<Container1Type> = ({ className = "" }) => {
  const [articleItems] = useState([
    {
      k: "12.3k",
      image1: "/Image25@2x.png",
      imageIconWidth: "120px" as const,
      imageIconHeight: "120px" as const,
      textWidth: "161.7px" as const,
      textPadding: "0px 0px 1px" as const,
      reactNativeFirebase: "React Native Firebase",
      reactNativeFirebaseWidth: "161px" as const,
      addFirebaseFeaturesToYourReact:
        "Add Firebase features to your React Native projects.",
    },
    {
      k: "2.2k",
      image1: "/Image15@2x.png",
      imageIconWidth: "120px" as const,
      imageIconHeight: "120px" as const,
      textWidth: "54.3px" as const,
      textPadding: "0px 0px 1px" as const,
      reactNativeFirebase: "Notifee",
      reactNativeFirebaseWidth: "53px" as const,
      addFirebaseFeaturesToYourReact:
        "Add engaging notifications to your React Native projects.",
    },
    {
      k: "1.5k",
      image1: "/Image12@2x.png",
      imageIconWidth: "120px" as const,
      imageIconHeight: "120px" as const,
      textWidth: "45.3px" as const,
      textPadding: "0px 0px 1px" as const,
      reactNativeFirebase: "Melos",
      reactNativeFirebaseWidth: "45px" as const,
      addFirebaseFeaturesToYourReact:
        "Organise your Dart & Flutter projects with multiple packages.",
    },
    {
      k: "1k",
      image1: "/Image22@2x.png",
      imageIconWidth: "120px" as const,
      imageIconHeight: "120px" as const,
      textWidth: "237.9px" as const,
      textPadding: "0px 0px 1px" as const,
      reactNativeFirebase: "React Native Google Mobile Ads",
      reactNativeFirebaseWidth: "236px" as const,
      addFirebaseFeaturesToYourReact:
        "Monetize your React Native apps with Google Ads.",
    },
    {
      k: "193",
      image1: "/Image27@2x.png",
      imageIconWidth: "240px" as const,
      imageIconHeight: "115.3px" as const,
      textWidth: "104px" as const,
      textPadding: "0px 0px 1px 0px" as const,
      reactNativeFirebase: "FlutterFire CLI",
      reactNativeFirebaseWidth: "105px" as const,
      addFirebaseFeaturesToYourReact:
        "Add Firebase features to your Flutter projects.",
    },
  ]);
  return (
    <div className={[styles.container, className].join(" ")}>
      <Image
        className={styles.imageIcon}
        width={358}
        height={1702}
        sizes="100vw"
        alt=""
        src="/Image19@2x.png"
      />
      <Image
        className={styles.imageIcon2}
        width={358}
        height={1702}
        sizes="100vw"
        alt=""
        src="/Image30@2x.png"
      />
      <Image
        className={styles.imageIcon3}
        width={340}
        height={328}
        sizes="100vw"
        alt=""
        src="/Image23@2x.png"
      />
      <Image
        className={styles.imageIcon4}
        width={340}
        height={328}
        sizes="100vw"
        alt=""
        src="/Image13@2x.png"
      />
      <Image
        className={styles.imageIcon5}
        width={340}
        height={328}
        sizes="100vw"
        alt=""
        src="/Image14@2x.png"
      />
      <Image
        className={styles.imageIcon6}
        width={340}
        height={328}
        sizes="100vw"
        alt=""
        src="/Image8@2x.png"
      />
      <Image
        className={styles.imageIcon7}
        width={340}
        height={328}
        sizes="100vw"
        alt=""
        src="/Image28@2x.png"
      />
      <Container
        empoweringDevelopersThrough="Empowering developers through open source"
        ourOpenSourceSoftwareImproves="Our open-source software improves the developer experience for developers in 175 countries, empowering them to build better applications."
        exploreOpenSourceResources="Explore open-source resources"
      />
      <div className={styles.container2}>
        <div className={styles.list}>
          <div className={styles.listItem}>
            <div className={styles.text}>
              <div className={styles.million}>90 million</div>
            </div>
            <div className={styles.paragraphMargin}>
              <div className={styles.paragraph}>
                <div className={styles.monthlyDownloads}>Monthly downloads</div>
              </div>
            </div>
          </div>
          <div className={styles.listItem}>
            <div className={styles.text}>
              <div className={styles.million}>33.8k</div>
            </div>
            <div className={styles.paragraphMargin}>
              <div className={styles.paragraph}>
                <div className={styles.monthlyDownloads}>GitHub stars</div>
              </div>
            </div>
          </div>
          <div className={styles.listItem}>
            <div className={styles.text}>
              <div className={styles.million}>4.7k</div>
            </div>
            <div className={styles.paragraphMargin}>
              <div className={styles.paragraph}>
                <div className={styles.monthlyDownloads}>Discord members</div>
              </div>
            </div>
          </div>
          <div className={styles.listItem}>
            <div className={styles.text}>
              <div className={styles.million}>2.5k</div>
            </div>
            <div className={styles.paragraphMargin}>
              <div className={styles.paragraph}>
                <div className={styles.monthlyDownloads}>Code contributors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.container3}>
        <div className={styles.containerMargin}>
          <div className={styles.container4}>
            <div className={styles.container5}>
              {articleItems.map((item, index) => (
                <Article
                  key={index}
                  k={item.k}
                  image1={item.image1}
                  imageIconWidth={item.imageIconWidth}
                  imageIconHeight={item.imageIconHeight}
                  textWidth={item.textWidth}
                  textPadding={item.textPadding}
                  reactNativeFirebase={item.reactNativeFirebase}
                  reactNativeFirebaseWidth={item.reactNativeFirebaseWidth}
                  addFirebaseFeaturesToYourReact={
                    item.addFirebaseFeaturesToYourReact
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.containerMargin2}>
        <div className={styles.heading2}>
          <h1 className={styles.developerToolsReimagined}>
            Developer tools, reimagined
          </h1>
        </div>
        <div className={styles.paragraph5}>
          <div className={styles.weUnderstandThe}>
            We understand the challenges developers face. That’s why we build
            products that streamline workflows, eliminate friction, and empower
            developers to focus on what they do best: making great products.
          </div>
        </div>
        <div className={styles.containerMargin3}>
          <div className={styles.container6}>
            <Image
              className={styles.imagePartnerIcon}
              width={356}
              height={356}
              sizes="100vw"
              alt=""
              src="/Image-partner@2x.png"
            />
            <div className={styles.container7}>
              <div className={styles.heading3}>
                <h1 className={styles.buildBetterSoftware}>
                  Build Better Software, Faster
                </h1>
              </div>
              <div className={styles.containerMargin4}>
                <Image
                  className={styles.canvasIcon}
                  loading="lazy"
                  width={100}
                  height={20}
                  sizes="100vw"
                  alt=""
                  src="/Canvas@2x.png"
                />
              </div>
            </div>
          </div>
          <div className={styles.link}>
            <Image
              className={styles.videoIcon}
              loading="lazy"
              width={356}
              height={356}
              sizes="100vw"
              alt=""
              src="/Video@2x.png"
            />
            <div className={styles.container8}>
              <div className={styles.heading4}>
                <div className={styles.docspage}>Docs.page</div>
              </div>
              <div className={styles.paragraph6}>
                <div className={styles.shipDocumentationLike}>
                  Ship documentation, like you ship code.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container1;
