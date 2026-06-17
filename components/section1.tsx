import type { NextPage } from "next";
import Image from "next/image";
import styles from "./section1.module.css";

export type Section1Type = {
  className?: string;
};

const Section1: NextPage<Section1Type> = ({ className = "" }) => {
  return (
    <div className={[styles.section, className].join(" ")}>
      <Image
        className={styles.imageIcon}
        width={1920}
        height={1218}
        sizes="100vw"
        alt=""
        src="/Image31@2x.png"
      />
      <div className={styles.container}>
        <div className={styles.heading2}>
          <h1 className={styles.successStories}>Success stories</h1>
        </div>
        <div className={styles.paragraphMargin}>
          <div className={styles.paragraph}>
            <div className={styles.exploreHowWeve}>
              Explore how we’ve transformed developer experiences.
            </div>
          </div>
        </div>
      </div>
      <div className={styles.container2}>
        <div className={styles.heading22}>
          <h1 className={styles.joinOurGrowing}>Join our growing team</h1>
        </div>
        <div className={styles.paragraphMargin2}>
          <div className={styles.paragraph2}>
            <div className={styles.obsessedWithDeveloper}>
              Obsessed with developer experience? So are we. Come shape the
              future with us.
            </div>
          </div>
        </div>
        <div className={styles.linkMargin}>
          <div className={styles.link}>
            <div className={styles.text} />
            <div className={styles.text2} />
            <div className={styles.text3} />
            <div className={styles.text4} />
            <div className={styles.text5}>
              <div className={styles.seeOpenPositions}>See open positions</div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.list}>
        <div className={styles.listItem}>
          <Image
            className={styles.imageIcon2}
            width={672}
            height={397.8}
            sizes="100vw"
            alt=""
            src="/Image9@2x.png"
          />
          <Image
            className={styles.imageIcon3}
            loading="lazy"
            width={158}
            height={52}
            sizes="100vw"
            alt=""
            src="/Image6@2x.png"
          />
          <div className={styles.container3}>
            <div className={styles.heading2}>
              <div className={styles.container4}>
                <div className={styles.heading3}>
                  <h2 className={styles.transformingFlutterfireThe}>
                    Transforming FlutterFire: The Official Firebase SDK for
                    Flutter
                  </h2>
                </div>
                <div className={styles.container5}>
                  <div className={styles.text6}>
                    <div className={styles.readCaseStudy}>Read case study</div>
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
            </div>
            <div className={styles.container6}>
              <div className={styles.container7} />
            </div>
          </div>
        </div>
        <div className={styles.listItem2}>
          <Image
            className={styles.imageIcon4}
            width={672}
            height={397.8}
            sizes="100vw"
            alt=""
            src="/Image26@2x.png"
          />
          <div className={styles.container8}>
            <Image
              className={styles.imageIcon5}
              loading="lazy"
              width={158}
              height={52}
              sizes="100vw"
              alt=""
              src="/Image21@2x.png"
            />
          </div>
          <div className={styles.link3} />
        </div>
        <div className={styles.listItem2}>
          <Image
            className={styles.imageIcon6}
            width={672}
            height={397.8}
            sizes="100vw"
            alt=""
            src="/Image5@2x.png"
          />
          <div className={styles.container9}>
            <Image
              className={styles.imageIcon5}
              loading="lazy"
              width={184}
              height={52}
              sizes="100vw"
              alt=""
              src="/Image18@2x.png"
            />
          </div>
          <div className={styles.link4} />
        </div>
      </div>
    </div>
  );
};

export default Section1;
