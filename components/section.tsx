"use client";
import type { NextPage } from "next";
import { useState } from "react";
import Image from "next/image";
import ListItem from "./list-item";
import styles from "./section.module.css";

export type SectionType = {
  className?: string;
};

const Section: NextPage<SectionType> = ({ className = "" }) => {
  const [listItemItems] = useState([
    {
      image: "/Image7@2x.png",
      heading3Width: "150.3px" as const,
      sDKDevelopment: "SDK Development",
      sDKDevelopmentWidth: "144px" as const,
      empowerDevelopersWithReliable:
        "Empower developers with reliable, well-designed SDKs that integrate seamlessly into your platform, inspiring them to build amazing solutions.",
      inlineContentPadding: "16px 0px 2.5px" as const,
    },
    {
      image: "/Image20@2x.png",
      heading3Width: "150.3px" as const,
      sDKDevelopment: "SDK Maintenance",
      sDKDevelopmentWidth: "144px" as const,
      empowerDevelopersWithReliable:
        "Keep your SDKs up-to-date, secure, and efficient with our maintenance services, handling updates, fixes, and compatibility, so your team can focus.",
      inlineContentPadding: "16px 0px 3.5px" as const,
    },
    {
      image: "/Image1@2x.png",
      heading3Width: "240px" as const,
      sDKDevelopment: "Cross-Platform Development",
      sDKDevelopmentWidth: "223px" as const,
      empowerDevelopersWithReliable:
        "Accelerate development and time-to-market with a unified codebase. We migrate apps to Flutter or React Native, enabling faster builds and innovation.",
      inlineContentPadding: "16px 0px 2.5px" as const,
    },
  ]);
  return (
    <div className={[styles.section, className].join(" ")}>
      <Image
        className={styles.imageIcon}
        width={2842}
        height={1132}
        sizes="100vw"
        alt=""
        src="/Image17@2x.png"
      />
      <div className={styles.container}>
        <div className={styles.container2}>
          <div className={styles.heading1}>
            <h1 className={styles.empowerDevelopersEngineer}>
              Empower developers. Engineer excellence.
            </h1>
          </div>
          <div className={styles.paragraph}>
            <div className={styles.weHelpTechnology}>
              We help technology companies provide exceptional developer
              experiences. We make developer tools, SDKs, and libraries for the
              open-source ecosystem.
            </div>
          </div>
          <div className={styles.containerMargin}>
            <div className={styles.text}>
              <div className={styles.trustedByIndustry}>
                Trusted by industry leaders
              </div>
            </div>
            <div className={styles.containerMargin2}>
              <div className={styles.container3}>
                <div className={styles.container4}>
                  <Image
                    className={styles.imageGoogleIcon}
                    loading="lazy"
                    width={77}
                    height={44}
                    sizes="100vw"
                    alt=""
                    src="/Image-Google@2x.png"
                  />
                  <Image
                    className={styles.imageAmazonIcon}
                    loading="lazy"
                    width={78}
                    height={44}
                    sizes="100vw"
                    alt=""
                    src="/Image-Amazon@2x.png"
                  />
                  <Image
                    className={styles.imageCanonicalIcon}
                    loading="lazy"
                    width={105}
                    height={44}
                    sizes="100vw"
                    alt=""
                    src="/Image-Canonical@2x.png"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.containerMargin3}>
            <div className={styles.link}>
              <div className={styles.text2} />
              <div className={styles.text3} />
              <div className={styles.text4} />
              <div className={styles.text5} />
              <div className={styles.text6}>
                <div className={styles.bookAConsultation}>
                  Book a consultation
                </div>
              </div>
            </div>
            <div className={styles.link2}>
              <div className={styles.exploreOurServices}>
                Explore our services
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
        <Image
          className={styles.containerIcon}
          width={900}
          height={900}
          sizes="100vw"
          alt=""
          src="/Container3@2x.png"
        />
      </div>
      <div className={styles.container5}>
        <div className={styles.text}>
          <h1 className={styles.ourServices}>Our services</h1>
        </div>
        <div className={styles.listMargin}>
          <div className={styles.list}>
            {listItemItems.map((item, index) => (
              <ListItem
                key={index}
                image={item.image}
                heading3Width={item.heading3Width}
                sDKDevelopment={item.sDKDevelopment}
                sDKDevelopmentWidth={item.sDKDevelopmentWidth}
                empowerDevelopersWithReliable={
                  item.empowerDevelopersWithReliable
                }
                inlineContentPadding={item.inlineContentPadding}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;
