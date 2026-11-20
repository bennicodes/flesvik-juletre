import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import useScrollToTop from "../../hooks/useScrollToTop";
import useSeo from "../../hooks/useSeo";
import styles from "./AboutUs.module.css";

const AboutUs = () => {
  useScrollToTop(); // Auto scroll to top on load

  useSeo({
    title: "Om oss | Flesvik Juletre",
    description:
      "Les om Flesvik Juletre – en familiebedrift ved Mjøsa som dyrker ekte, norske juletrær med tradisjon og kjærlighet til naturen.",
  });

  return (
    <div className={styles.rootContainer}>
      <header>
        <Navbar />
      </header>

      <main>
        {/* Intro */}
        <section className={styles.intro}>
          <h1 className={styles.title}>Om Flesvik Juletre</h1>
          <p className={styles.lead}>
            Flesvik Juletre holder til langs Mjøsa, nærmere bestemt i Feiring
            nord i Eidsvoll kommune. Gården heter Flesvik og ligger midt mellom
            Gjøvik og Oslo.
          </p>
        </section>

        {/* Wide farm photo */}
        <figure className={styles.panorama}>
          <img
            src="/assets/images/juletre-sommer.jpg"
            alt="Juletrefeltet på Flesvik gård om sommeren, med utsikt over Mjøsa"
          />
        </figure>

        {/* Story */}
        <section className={styles.story}>
          <div className={styles.storyText}>
            <h2>Familien på gården</h2>
            <p>
              På Flesvik gård bor Anett og Knut-Harald Flesvik med sine tre
              barn. Knut-Harald er sjette generasjon på gården. Sommeren 2012 ble
              de første juletreplantene satt ned i jorda – og siden den gang har
              plantingen fortsatt jevnlig.
            </p>
          </div>
          <img
            className={styles.storyImage}
            src="/assets/images/juletrær-solnedgang.jpg"
            alt="Snødekte juletrær i solnedgang på Flesvik gård i Feiring"
          />
        </section>

        {/* Contact */}
        <section className={styles.contact}>
          <h2>Ta gjerne kontakt for en hyggelig juletreprat</h2>
          <ul className={styles.contactList}>
            <li>
              <a className={styles.contactLink} href="tel:+4797088994">
                <FontAwesomeIcon icon={faPhone} />
                <span>
                  <span className={styles.contactName}>Anett</span>
                  970 88 994
                </span>
              </a>
            </li>
            <li>
              <a className={styles.contactLink} href="tel:+4792094713">
                <FontAwesomeIcon icon={faPhone} />
                <span>
                  <span className={styles.contactName}>Knut-Harald</span>
                  920 94 713
                </span>
              </a>
            </li>
          </ul>
          <p className={styles.address}>
            <FontAwesomeIcon icon={faLocationDot} /> Feiringvegen 1346, 2093
            Feiring
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;
