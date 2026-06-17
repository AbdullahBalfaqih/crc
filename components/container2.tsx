"use client";
import type { NextPage } from "next";
import { useState } from "react";
import Image from "next/image";
import Container from "./container";
import ListItem1 from "./list-item1";
import styles from "./container2.module.css";

export type Container2Type = {
  className?: string;
};

const Container2: NextPage<Container2Type> = ({ className = "" }) => {
  const [listItem1Items] = useState([
    {
      listItemBackground:
        "radial-gradient(148.09% 49.56% at 12.11% 113.82%, #414555, rgba(55, 59, 74, 0.47) 30.69%, rgba(43, 49, 72, 0.21) 58.5%, rgba(0, 0, 0, 0) 98.35%), radial-gradient(150.05% 95.84% at 70.24% -9.09%, #414555, rgba(55, 59, 74, 0.47) 23%, rgba(44, 50, 72, 0.24) 48.93%, rgba(0, 0, 0, 0) 82.42%), linear-gradient(#121317, #121317)" as const,
      imageStayInformed: "/Image-Stay-informed1@2x.png",
      stayInformed: "Stay informed",
      getTheLatestNewsUpdatesAnd:
        "Get the latest news, updates and announcements.",
      textWidth: "100.5px" as const,
      textPadding: "0px 0px 1px 0px" as const,
      followUsOnX: "Follow us on X",
      followUsOnWidth: "103px" as const,
      imageStayInformed1: "/Image-Stay-informed@2x.png",
    },
    {
      listItemBackground:
        "radial-gradient(148.09% 49.56% at 12.11% 113.82%, #9b7f78, rgba(99, 76, 71, 0.36) 30.69%, rgba(102, 69, 62, 0.15) 58.5%, rgba(0, 0, 0, 0) 98.35%), linear-gradient(#121317, #121317)" as const,
      imageStayInformed: "/Image-Learn-and-discover1@2x.png",
      stayInformed: "Learn and discover",
      getTheLatestNewsUpdatesAnd: "Watch tutorials, demos, and deep dives.",
      textWidth: "130.2px" as const,
      textPadding: "0px 0px 1px" as const,
      followUsOnX: "Watch on YouTube",
      followUsOnWidth: "129px" as const,
      imageStayInformed1: "/Image-Learn-and-discover@2x.png",
    },
    {
      listItemBackground:
        "radial-gradient(165.39% 55.38% at 11.42% 119.64%, #9896ce, rgba(103, 106, 161, 0.36) 30.69%, rgba(64, 66, 119, 0.15) 58.5%, rgba(0, 0, 0, 0) 98.35%), linear-gradient(#121317, #121317)" as const,
      imageStayInformed: "/Image-Connect-with-developers@2x.png",
      stayInformed: "Connect with developers",
      getTheLatestNewsUpdatesAnd:
        "Get real-time support, discuss ideas, and connect with fellow developers.",
      textWidth: "113.8px" as const,
      textPadding: "0px 0px 1px 0px" as const,
      followUsOnX: "Join our Discord",
      followUsOnWidth: "115px" as const,
      imageStayInformed1: "/Image-Connect-with-developers1@2x.png",
    },
    {
      listItemBackground:
        "radial-gradient(165.39% 55.38% at 11.42% 119.64%, #489698, rgba(66, 128, 123, 0.36) 27.54%, rgba(54, 140, 126, 0.15) 47.86%, rgba(0, 0, 0, 0) 98.35%), linear-gradient(#121317, #121317)" as const,
      imageStayInformed: "/Image-Contribute-to-open-source@2x.png",
      stayInformed: "Contribute to open source",
      getTheLatestNewsUpdatesAnd:
        "Access our open-source resources and give back to the community.",
      textWidth: "153.4px" as const,
      textPadding: "0px 0px 1px 0px" as const,
      followUsOnX: "Collaborate on GitHub",
      followUsOnWidth: "154px" as const,
      imageStayInformed1: "/Image-Contribute-to-open-source1@2x.png",
    },
  ]);
  return (
    <div className={[styles.container, className].join(" ")}>
      <Image
        className={styles.imageIcon}
        width={358}
        height={1533}
        sizes="100vw"
        alt=""
        src="/Image29@2x.png"
      />
      <Image
        className={styles.imageIcon2}
        loading="lazy"
        width={358}
        height={1170}
        sizes="100vw"
        alt=""
        src="/Image11@2x.png"
      />
      <div className={styles.section}>
        <Container
          containerWidth="1918px"
          containerPadding="0px 447px"
          heading2Width="500px"
          empoweringDevelopersThrough="Access developer insights and resources"
          empoweringDevelopersThroughWidth="500px"
          paragraphWidth="500px"
          ourOpenSourceSoftwareImproves="Stay informed and inspired with the latest insights, tutorials, and best practices from the Invertase team."
          ourOpenSourceSoftwareWidth="500px"
          exploreOpenSourceResources="Read the Blog"
        />
        <div className={styles.containerMargin}>
          <div className={styles.containerMargin2}>
            <div className={styles.container2}>
              <div className={styles.container3}>
                <div className={styles.link}>
                  <Image
                    className={styles.containerIcon}
                    loading="lazy"
                    width={512}
                    height={288}
                    sizes="100vw"
                    alt=""
                    src="/Container@2x.png"
                  />
                  <div className={styles.containerMargin3}>
                    <div className={styles.text}>
                      <div className={styles.elliotHesp}>Elliot Hesp</div>
                    </div>
                    <div className={styles.time}>
                      <div className={styles.feb52025}>Feb 5, 2025</div>
                    </div>
                  </div>
                  <div className={styles.heading1}>
                    <div className={styles.devex101Developer}>
                      DevEx 101: Developer Experience Explained
                    </div>
                  </div>
                </div>
                <div className={styles.link2}>
                  <Image
                    className={styles.containerIcon}
                    loading="lazy"
                    width={512}
                    height={288}
                    sizes="100vw"
                    alt=""
                    src="/Container2@2x.png"
                  />
                  <div className={styles.containerMargin3}>
                    <div className={styles.text2}>
                      <div className={styles.annaLeushchenko}>
                        Anna Leushchenko
                      </div>
                    </div>
                    <div className={styles.time2}>
                      <div className={styles.feb52025}>Feb 2, 2023</div>
                    </div>
                  </div>
                  <div className={styles.heading12}>
                    <div className={styles.assertionsInDart}>
                      Assertions in Dart and Flutter tests: an ultimate cheat
                      sheet
                    </div>
                  </div>
                </div>
                <div className={styles.link}>
                  <Image
                    className={styles.containerIcon}
                    width={512}
                    height={288}
                    sizes="100vw"
                    alt=""
                    src="/Container1@2x.png"
                  />
                  <div className={styles.containerMargin3}>
                    <div className={styles.text3}>
                      <div className={styles.darrenAckers}>Darren Ackers</div>
                    </div>
                    <div className={styles.time3}>
                      <div className={styles.oct62022}>Oct 6, 2022</div>
                    </div>
                  </div>
                  <div className={styles.heading1}>
                    <div className={styles.devex101Developer}>
                      Sending emails using Firestore and Firebase Extensions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.containerMargin6}>
        <div className={styles.heading2}>
          <h1 className={styles.joinTheInvertase}>
            Join the Invertase community
          </h1>
        </div>
        <div className={styles.paragraphMargin}>
          <div className={styles.paragraph}>
            <div className={styles.engageWithDevelopers}>
              Engage with developers, share insights, and stay up-to-date.
            </div>
          </div>
        </div>
        <div className={styles.listMargin}>
          <div className={styles.list}>
            {listItem1Items.map((item, index) => (
              <ListItem1
                key={index}
                listItemBackground={item.listItemBackground}
                imageStayInformed={item.imageStayInformed}
                stayInformed={item.stayInformed}
                getTheLatestNewsUpdatesAnd={item.getTheLatestNewsUpdatesAnd}
                textWidth={item.textWidth}
                textPadding={item.textPadding}
                followUsOnX={item.followUsOnX}
                followUsOnWidth={item.followUsOnWidth}
                imageStayInformed1={item.imageStayInformed1}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container2;
