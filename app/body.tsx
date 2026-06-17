import type { NextPage } from "next";
import Image from "next/image";
import Footer from "../components/footer";
import Section from "../components/section";
import Container1 from "../components/container1";
import Section1 from "../components/section1";
import Container2 from "../components/container2";
import Header from "../components/header";
import styles from "./body.module.css";

const Body: NextPage = () => {
  return (
    <div className={styles.body}>
      <main className={styles.container}>
        <section className={styles.placeholderForMainContent} />
        <section className={styles.container2}>
          <Image
            className={styles.imageIcon}
            width={1920}
            height={1158}
            sizes="100vw"
            alt=""
            src="/Image24@2x.png"
          />
          <Footer />
          <div className={styles.containerMargin}>
            <div className={styles.container3}>
              <div className={styles.text} />
              <Image
                className={styles.imageInvertaseLogo}
                loading="lazy"
                width={140}
                height={140}
                sizes="100vw"
                alt=""
                src="/Image-Invertase-logo@2x.png"
              />
            </div>
            <div className={styles.heading2Margin}>
              <div className={styles.heading2}>
                <h1 className={styles.transformYourDeveloper}>
                  Transform your developer experience
                </h1>
              </div>
            </div>
            <div className={styles.paragraphMargin}>
              <div className={styles.paragraph}>
                <div className={styles.driveDeveloperAdoption}>
                  Drive developer adoption and accelerate product growth with
                  Invertase.
                </div>
              </div>
            </div>
            <div className={styles.containerMargin2}>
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
          </div>
        </section>
        <section className={styles.mainContent}>
          <Section />
          <Container1 />
          <Section1 />
          <Container2 />
        </section>
        <Header />
      </main>
      <div className={styles.container4} />
    </div>
  );
};

export default Body;
