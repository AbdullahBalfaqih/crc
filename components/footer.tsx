import type { NextPage } from "next";
import Image from "next/image";
import styles from "./footer.module.css";

export type FooterType = {
  className?: string;
};

const Footer: NextPage<FooterType> = ({ className = "" }) => {
  return (
    <div className={[styles.footer, className].join(" ")}>
      <div className={styles.containerMargin}>
        <div className={styles.container}>
          <Image
            className={styles.linkIcon}
            loading="lazy"
            width={128}
            height={24}
            sizes="100vw"
            alt=""
            src="/Link@2x.png"
          />
          <div className={styles.list}>
            <div className={styles.listItem}>
              <div className={styles.link} />
            </div>
            <div className={styles.listItem}>
              <div className={styles.link} />
            </div>
            <div className={styles.listItem}>
              <div className={styles.link} />
            </div>
            <div className={styles.listItem}>
              <div className={styles.link} />
            </div>
          </div>
        </div>
        <div className={styles.navigation}>
          <div className={styles.container2}>
            <div className={styles.container}>
              <div className={styles.services}>Services</div>
            </div>
            <div className={styles.listMargin}>
              <div className={styles.list2}>
                <div className={styles.link5}>
                  <div
                    className={styles.sdkDevelopment}
                  >{`SDK development & maintenance`}</div>
                </div>
                <div className={styles.link5}>
                  <div className={styles.sdkDevelopment}>
                    Cross-platform development
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.container2}>
            <div className={styles.container}>
              <div className={styles.services}>Products</div>
            </div>
            <div className={styles.listMargin}>
              <div className={styles.list3}>
                <div className={styles.link7}>
                  <div className={styles.docspage}>Docs.page</div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.container2}>
            <div className={styles.container}>
              <div className={styles.services}>Resources</div>
            </div>
            <div className={styles.listMargin}>
              <div className={styles.list4}>
                <div className={styles.listItem5}>
                  <div className={styles.link8}>
                    <div className={styles.openSource}>Open source</div>
                  </div>
                </div>
                <div className={styles.listItem5}>
                  <div className={styles.link9}>
                    <div className={styles.blog}>Blog</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.container5}>
            <div className={styles.container}>
              <div className={styles.services}>Company</div>
            </div>
            <div className={styles.listMargin}>
              <div className={styles.list5}>
                <div className={styles.listItem7}>
                  <div className={styles.link10}>
                    <div className={styles.aboutUs}>About us</div>
                  </div>
                </div>
                <div className={styles.link11}>
                  <div className={styles.brandAssets}>Brand assets</div>
                </div>
                <div className={styles.listItem7}>
                  <div className={styles.link12}>
                    <div className={styles.careers}>Careers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className={styles.containerMargin2}>
        <div className={styles.paragraph}>
          <div className={styles.copyright2026}>
            Copyright © 2026 Invertase Limited. All rights reserved.
          </div>
        </div>
        <div className={styles.list6}>
          <div className={styles.listItem5}>
            <div className={styles.link13}>
              <div className={styles.privacyPolicy}>Privacy Policy</div>
            </div>
          </div>
          <div className={styles.listItem5}>
            <div className={styles.link14}>
              <div className={styles.cookiePolicy}>Cookie Policy</div>
            </div>
          </div>
          <div className={styles.listItem5}>
            <div className={styles.link15}>
              <div className={styles.termsOfService}>Terms of Service</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
