import type { NextPage } from "next";
import Image from "next/image";
import styles from "./header.module.css";

export type HeaderType = {
  className?: string;
};

const Header: NextPage<HeaderType> = ({ className = "" }) => {
  return (
    <header className={[styles.header, className].join(" ")}>
      <Image
        className={styles.linkIcon}
        loading="lazy"
        width={128}
        height={24}
        sizes="100vw"
        alt=""
        src="/Link@2x.png"
      />
      <div className={styles.container}>
        <nav className={styles.list}>
          <div className={styles.button}>
            <div className={styles.text}>
              <div className={styles.services}>Services</div>
            </div>
            <Image
              className={styles.imageIcon}
              width={14}
              height={14}
              sizes="100vw"
              alt=""
              src="/Image.svg"
            />
          </div>
          <div className={styles.link}>
            <div className={styles.openSource}>Open source</div>
          </div>
          <div className={styles.button}>
            <div className={styles.text2}>
              <div className={styles.products}>Products</div>
            </div>
            <Image
              className={styles.imageIcon}
              width={14}
              height={14}
              sizes="100vw"
              alt=""
              src="/Image.svg"
            />
          </div>
          <div className={styles.link}>
            <div className={styles.blog}>Blog</div>
          </div>
          <div className={styles.button}>
            <div className={styles.text3}>
              <div className={styles.company}>Company</div>
            </div>
            <Image
              className={styles.imageIcon}
              width={14}
              height={14}
              sizes="100vw"
              alt=""
              src="/Image.svg"
            />
          </div>
        </nav>
      </div>
      <div className={styles.container2}>
        <div className={styles.link3}>
          <Image
            className={styles.icon}
            width={20}
            height={20}
            sizes="100vw"
            alt=""
            src="/Icon1.svg"
          />
          <div className={styles.text4}>
            <div className={styles.k}>33.8k</div>
          </div>
        </div>
        <div className={styles.link4}>
          <div className={styles.text5} />
          <div className={styles.text6} />
          <div className={styles.text7} />
          <div className={styles.text8}>
            <div className={styles.getInTouch}>Get in touch</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
