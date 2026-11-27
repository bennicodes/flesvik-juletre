import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import useScrollToTop from "../../hooks/useScrollToTop";
import useSeo from "../../hooks/useSeo";
import styles from "./NotFound.module.css";

const NotFound = () => {
  const navigate = useNavigate();
  useScrollToTop(); // Auto scroll to top

  useSeo({
    title: "Fant ikke siden | Flesvik Juletre",
    description:
      "Siden du leter etter finnes ikke. Gå til forsiden eller bestill juletre fra Flesvik Juletre.",
  });

  return (
    <div className={styles.rootContainer}>
      <header>
        <Navbar />
      </header>

      <main className={styles.main}>
        <section className={styles.content}>
          <p className={styles.code}>404</p>
          <h1 className={styles.title}>Her var det ingen juletrær</h1>
          <p className={styles.text}>
            Siden du leter etter finnes ikke, eller har flyttet. Kanskje du
            finner det du trenger på en av sidene under?
          </p>

          <div className={styles.buttons}>
            <Button onClick={() => navigate("/")}>Til forsiden</Button>
            <Button variant="secondary" onClick={() => navigate("/bestill")}>
              Bestill juletre
            </Button>
          </div>
        </section>

        <img
          className={styles.image}
          src="/assets/images/juletrær-solnedgang.jpg"
          alt="Snødekte juletrær i solnedgang på Flesvik gård i Feiring"
        />
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
