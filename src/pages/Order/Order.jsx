import ContactForm from "../../components/ContactForm/ContactForm.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";
import {
  DELIVERY_POSTCODES,
  DELIVERY_WEEKS,
  SHIPPING_FEE,
  VIPPS_NUMBER,
} from "../../config/delivery.js";
import useScrollToTop from "../../hooks/useScrollToTop.js";
import useSeo from "../../hooks/useSeo.js";

import styles from "./Order.module.css";

const Order = () => {
  useScrollToTop(); // Auto scroll to top

  useSeo({
    title: "Bestill juletre | Flesvik Juletre",
    description:
      "Bestill juletre fra Flesvik Juletre – velg type, høyde og form. Trygg betaling med Vipps og levering i Eidsvoll-området.",
  });

  return (
    <div className={styles.container}>
      <header>
        <Navbar />
      </header>
      <main className={styles.main}>
        <section className={styles.formSection}>
          <aside className={styles.formDescription}>
            <h1>Bestill juletre</h1>
            <p className={styles.lead}>
              Fyll ut skjemaet for å bestille juletre. Huk av for ønsket type,
              form og høyde – eller legg til en melding med dine preferanser.
            </p>

            <h2 className={styles.stepsHeading}>Slik fungerer det</h2>
            <ol className={styles.steps}>
              <li>Send bestillingen via skjemaet.</li>
              <li>Du mottar en bekreftelse på e-post.</li>
              <li>
                Betal med Vipps til <strong>{VIPPS_NUMBER}</strong>. Bestillingen
                er gyldig når betalingen er mottatt.
              </li>
              <li>
                Vi leverer treet hjem til deg i uke{" "}
                <strong>{DELIVERY_WEEKS}</strong>.
              </li>
            </ol>

            <div className={styles.deliveryInfo}>
              <h2>Levering</h2>
              <p>
                Levering koster <strong>{SHIPPING_FEE} kr</strong> og skjer til
                disse postnumrene:
              </p>
              <ul className={styles.postcodes}>
                {DELIVERY_POSTCODES.map((code) => (
                  <li key={code}>{code}</li>
                ))}
              </ul>
              <p className={styles.muted}>
                Ta kontakt for eventuell levering utenom disse postnumrene.
              </p>
              <br />
              <p>
                Levering skjer i uke{" "}
                <span>
                  <strong>49, 50, 51 og 52 </strong>
                </span>
                til disse postnumrene:{" "}
                <span>
                  <strong>2093, 2092, 2080, 2074, 2072, 2070.</strong>
                </span>
              </p>
              <p>Ta kontakt for eventuell levering utenom disse postnumrene.</p>
            </div>
          </aside>

          <div className={styles.formContainer}>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Order;
