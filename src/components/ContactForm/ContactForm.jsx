import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRef, useState } from "react";
import {
  DELIVERY_POSTCODES,
  DELIVERY_WEEKS,
  SHIPPING_FEE,
  VIPPS_NUMBER,
} from "../../config/delivery";
import { sendContactEmail } from "../../config/emailJsConfig";
import useContactFormValidation from "../../hooks/useFormValidation";
import useTreePrice, {
  HEIGHT_SURCHARGE,
  TREE_PRICES,
} from "../../hooks/useTreePrice";
import Button from "../Button/Button";
import Spinner from "../Spinner/Spinner";
import styles from "./ContactForm.module.css";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  address: "",
  postalNumber: "",
  postalCity: "",
  treeType: "",
  treeForm: "",
  branchDensity: "",
  treeHeight: "",
  message: "",
};

const RADIO_GROUPS = [
  {
    name: "treeType",
    legend: "Type juletre",
    options: [
      { id: "fjelledelgran", value: "Fjelledelgran" },
      { id: "norsk-gran", value: "Norsk gran" },
    ],
  },
  {
    name: "treeForm",
    legend: "Form",
    options: [
      { id: "narrow", value: "Smalt tre", label: "Smalt tre" },
      { id: "wide", value: "Bredt tre", label: "Bredt tre" },
    ],
  },
  {
    name: "branchDensity",
    legend: "Tetthet på kvistene",
    options: [
      { id: "thick", value: "Tette kvister", label: "Tett med kvister" },
      {
        id: "open",
        value: "Åpent mellom kvistene",
        label: "Åpent mellom kvistene",
      },
    ],
  },
];

const formatHeight = (height) => String(height).replace(".", ",");

const ContactForm = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const formRef = useRef(null);
  const confirmationRef = useRef(null);

  const { errors, validate, validateField } = useContactFormValidation();

  // Price calculation
  const { basePrice, heightExtra, totalPrice } = useTreePrice(formData);
  const shippingFee = basePrice ? SHIPPING_FEE : 0;
  const price = shippingFee + totalPrice;

  const outsideDeliveryArea =
    formData.postalNumber.length === 4 &&
    !DELIVERY_POSTCODES.includes(formData.postalNumber);

  // ---------------------

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "postalNumber") {
      newValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Radio buttons have no blur worth waiting for – clear their error right away
    if (submitted && e.target.type === "radio") validateField(name, newValue);
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (submitted) validateField(name, value);
  };

  // Submit logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    setErrorMessage("");
    setSubmitted(true);

    const isValid = validate(formData);
    if (!isValid) {
      // Move focus to the first field that needs fixing
      requestAnimationFrame(() => {
        formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    // Set default height if not filled
    const updatedFormData = {
      ...formData,
      treeHeight: formData.treeHeight ? formData.treeHeight : 2.3,
    };

    try {
      setIsLoading(true);
      await sendContactEmail({
        ...updatedFormData,
        basePrice,
        heightExtra: heightExtra || 0,
        shippingFee,
        price,
      });
      setConfirmedOrder({ ...updatedFormData, price, heightExtra });
      setFormData(EMPTY_FORM);
      setSubmitted(false);
      requestAnimationFrame(() => {
        confirmationRef.current?.focus();
        confirmationRef.current?.scrollIntoView({ block: "start" });
      });
    } catch {
      setErrorMessage(
        "Beklager, bestillingen ble ikke sendt. Prøv igjen, eller ring oss på 970 88 994."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const fieldProps = (name) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const errorFor = (name) =>
    errors[name] ? (
      <p id={`${name}-error`} className={styles.errorMessage}>
        {errors[name]}
      </p>
    ) : null;

  // -------------------- Confirmation --------------------
  if (confirmedOrder) {
    return (
      <section
        className={styles.confirmation}
        ref={confirmationRef}
        tabIndex={-1}
        aria-live="polite"
      >
        <FontAwesomeIcon icon={faCircleCheck} className={styles.checkIcon} />
        <h2>Takk for bestillingen, {confirmedOrder.name.split(" ")[0]}!</h2>
        <p>
          Vi har sendt en bekreftelse til <strong>{confirmedOrder.email}</strong>{" "}
          og tar kontakt så fort som mulig.
        </p>

        <div className={styles.payBox}>
          <p className={styles.payLabel}>Bestillingen er gyldig når betaling er mottatt</p>
          <p className={styles.payAmount}>
            Vipps <strong>{confirmedOrder.price} kr</strong> til{" "}
            <strong>{VIPPS_NUMBER}</strong>
          </p>
        </div>

        <dl className={styles.summary}>
          <div>
            <dt>Juletre</dt>
            <dd>
              {confirmedOrder.treeType}, {confirmedOrder.treeForm.toLowerCase()}
            </dd>
          </div>
          <div>
            <dt>Kvister</dt>
            <dd>{confirmedOrder.branchDensity}</dd>
          </div>
          <div>
            <dt>Høyde</dt>
            <dd>{formatHeight(confirmedOrder.treeHeight)} m</dd>
          </div>
          <div>
            <dt>Levering</dt>
            <dd>
              {confirmedOrder.address}, {confirmedOrder.postalNumber}{" "}
              {confirmedOrder.postalCity} – uke {DELIVERY_WEEKS}
            </dd>
          </div>
        </dl>

        <Button variant="secondary" onClick={() => setConfirmedOrder(null)}>
          Bestill et tre til
        </Button>
      </section>
    );
  }

  // -------------------- Form --------------------
  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Contact info */}
      <fieldset className={styles.section}>
        <legend className={styles.legend}>Kontaktinfo</legend>

        <div className={styles.field}>
          <label htmlFor="name">Navn</label>
          <input
            type="text"
            maxLength={50}
            autoComplete="name"
            {...fieldProps("name")}
          />
          {errorFor("name")}
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="email">E-post</label>
            <input type="email" autoComplete="email" {...fieldProps("email")} />
            {errorFor("email")}
          </div>
          <div className={styles.field}>
            <label htmlFor="phone">Telefon</label>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              {...fieldProps("phone")}
            />
            {errorFor("phone")}
          </div>
        </div>
      </fieldset>

      {/* Delivery */}
      <fieldset className={styles.section}>
        <legend className={styles.legend}>Levering</legend>

        <div className={styles.field}>
          <label htmlFor="address">Leveringsadresse</label>
          <input
            type="text"
            autoComplete="street-address"
            {...fieldProps("address")}
          />
          {errorFor("address")}
        </div>

        <div className={`${styles.row} ${styles.postalRow}`}>
          <div className={styles.field}>
            <label htmlFor="postalNumber">Postnummer</label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={4}
              {...fieldProps("postalNumber")}
            />
            {errorFor("postalNumber")}
          </div>
          <div className={styles.field}>
            <label htmlFor="postalCity">By/Sted</label>
            <input
              type="text"
              autoComplete="address-level2"
              {...fieldProps("postalCity")}
            />
            {errorFor("postalCity")}
          </div>
        </div>

        {outsideDeliveryArea && (
          <p className={styles.notice} role="status">
            Vi leverer vanligvis ikke til {formData.postalNumber}. Du kan
            fortsatt sende bestillingen, så tar vi kontakt – eller ring oss på
            970 88 994.
          </p>
        )}
      </fieldset>

      {/* Tree */}
      <fieldset className={styles.section}>
        <legend className={styles.legend}>Velg juletre</legend>

        {RADIO_GROUPS.map((group) => (
          <fieldset
            key={group.name}
            className={styles.choiceGroup}
            aria-describedby={
              errors[group.name] ? `${group.name}-error` : undefined
            }
          >
            <legend className={styles.choiceLegend}>{group.legend}</legend>
            <div className={styles.choices}>
              {group.options.map((option) => (
                <label
                  key={option.id}
                  htmlFor={option.id}
                  className={styles.choice}
                >
                  <input
                    type="radio"
                    id={option.id}
                    name={group.name}
                    value={option.value}
                    checked={formData[group.name] === option.value}
                    onChange={handleChange}
                    aria-invalid={errors[group.name] ? "true" : undefined}
                  />
                  <span className={styles.choiceText}>
                    {option.label ?? option.value}
                  </span>
                  {group.name === "treeType" && (
                    <span className={styles.choicePrice}>
                      {TREE_PRICES[option.value]} kr
                    </span>
                  )}
                </label>
              ))}
            </div>
            {errorFor(group.name)}
          </fieldset>
        ))}

        {/* Tree Height */}
        <div className={styles.field}>
          <label htmlFor="treeHeight">Høyde på treet</label>
          <div className={styles.heightInputWrap}>
            <input
              type="text"
              inputMode="decimal"
              placeholder="2,3"
              className={styles.heightInput}
              {...fieldProps("treeHeight")}
            />
            <span className={styles.heightUnit}>meter</span>
          </div>
          <p className={styles.hint}>
            Standard er 2,3 m om du lar feltet stå tomt. Tillegg for høye trær:
            Fjelledelgran fra {formatHeight(HEIGHT_SURCHARGE["Fjelledelgran"].limit)}{" "}
            m (+{HEIGHT_SURCHARGE["Fjelledelgran"].extra} kr), Norsk gran fra{" "}
            {formatHeight(HEIGHT_SURCHARGE["Norsk gran"].limit)} m (+
            {HEIGHT_SURCHARGE["Norsk gran"].extra} kr).
          </p>
          {errorFor("treeHeight")}
        </div>
      </fieldset>

      {/* Comment */}
      <fieldset className={styles.section}>
        <legend className={styles.legend}>Kommentar / ønsker</legend>
        <div className={styles.field}>
          <label htmlFor="message" className={styles.visuallyHidden}>
            Kommentar / ønsker
          </label>
          <textarea
            maxLength={300}
            rows={4}
            placeholder="Valgfritt – f.eks. ønsker om treet eller levering"
            {...fieldProps("message")}
          />
          <p
            className={`${styles.characterCount} ${
              formData.message.length >= 300 ? styles.characterCountWarning : ""
            }`}
          >
            {formData.message.length}/300 tegn
          </p>
          {errorFor("message")}
        </div>
      </fieldset>

      {/* Summary */}
      <div className={styles.summaryBox}>
        <dl className={styles.priceList}>
          <div>
            <dt>Trepris</dt>
            <dd>{basePrice} kr</dd>
          </div>
          <div>
            <dt>Høydetillegg</dt>
            <dd>{heightExtra || 0} kr</dd>
          </div>
          <div>
            <dt>Levering</dt>
            <dd>{shippingFee} kr</dd>
          </div>
          <div className={styles.totalRow}>
            <dt>Total</dt>
            <dd>{price} kr</dd>
          </div>
        </dl>

        <p className={styles.payNote}>
          Du betaler med Vipps til <strong>{VIPPS_NUMBER}</strong> etter at du
          har sendt bestillingen.
        </p>

        {errorMessage && (
          <p className={styles.sendError} role="alert">
            {errorMessage}
          </p>
        )}

        <Button
          type="submit"
          classname={styles.submitButton}
          disabled={isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <Spinner
                wrapperClassName={styles.spinnerWrap}
                spinnerClassName={styles.loadingCircle}
              />
              Sender …
            </>
          ) : (
            "Send bestilling"
          )}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
