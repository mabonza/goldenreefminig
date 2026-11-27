import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";

type Interest = "investment" | "careers" | "suppliers" | "media" | "general";

const INTEREST_OPTIONS: { value: Interest; label: string }[] = [
  { value: "general", label: "General enquiry" },
  { value: "investment", label: "Investment" },
  { value: "careers", label: "Careers" },
  { value: "suppliers", label: "Suppliers" },
  { value: "media", label: "Media" },
];

interface FormState {
  name: string;
  email: string;
  organisation: string;
  interest: Interest;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const WEB3FORMS_ACCESS_KEY = "0872e3d2-ce1c-44b2-a082-a19e410139e8";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function Contact() {
  const [searchParams] = useSearchParams();

  const initialInterest = useMemo<Interest>(() => {
    const param = searchParams.get("interest");
    const match = INTEREST_OPTIONS.find((option) => option.value === param);
    return match ? match.value : "general";
  }, [searchParams]);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    organisation: "",
    interest: initialInterest,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  function handleChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Please enter a message.";
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formElement = event.currentTarget;
    setStatus("submitting");
    setSubmitError(null);

    try {
      const formData = new FormData(formElement);
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setForm({
          name: "",
          email: "",
          organisation: "",
          interest: initialInterest,
          message: "",
        });
      } else {
        setStatus("error");
        setSubmitError(
          result.message || "We couldn't send your message. Please try again, or contact us directly."
        );
      }
    } catch {
      setStatus("error");
      setSubmitError(
        "We couldn't reach the server. Please check your connection and try again, or contact us directly."
      );
    }
  }

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with Golden Reef Mining about investment, careers, suppliers, media or a general enquiry."
      />

      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        lede="Send us a message and let us know what you're interested in - We’ll make sure your enquiry is directed to the appropriate team."
        imageReplaceWith="gallery/site-excavator.webp"
        imageAlt="Close view of an excavator bucket dumping earth against a clear blue sky"
        imageIsFinal
        imageFocalPoint="25% 85%"
      />

      <section className="section">
        <div className="container grid grid--2">
          <Reveal>
            {status === "success" ? (
              <div className="form-success" role="status">
                Thank you — your message has been sent to Golden Reef Mining. We'll be in touch
                as soon as possible.
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input
                  type="checkbox"
                  name="botcheck"
                  aria-hidden="true"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: "none" }}
                />

                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => handleChange("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span className="field-error" id="name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => handleChange("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span className="field-error" id="email-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="organisation">Organisation (optional)</label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    value={form.organisation}
                    onChange={(event) => handleChange("organisation", event.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="interest">Area of interest</label>
                  <select
                    id="interest"
                    name="interest"
                    value={form.interest}
                    onChange={(event) => handleChange("interest", event.target.value as Interest)}
                  >
                    {INTEREST_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field field--full">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={(event) => handleChange("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <span className="field-error" id="message-error">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="field field--full">
                  <button type="submit" className="btn btn--primary" disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending…" : "Send Enquiry"}
                  </button>
                  {status === "error" && submitError && (
                    <p className="form-note form-note--error" role="alert">
                      {submitError}
                    </p>
                  )}
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={120}>
            <div className="section--dark" style={{ padding: "var(--space-lg)", borderRadius: "var(--radius-md)" }}>
              <p className="eyebrow">Contact Details</p>
              <dl className="contact-detail-list">
                <div>
                  <dt>Physical address</dt>
                  <dd>
                    3 Candy Close
                    <br />
                    Mount Pleasant
                    <br />
                    Harare
                    <br />
                    Zimbabwe
                  </dd>
                </div>
                <div>
                  <dt>Telephone</dt>
                  <dd>
                    <a href="tel:+2638677000692">+263 8677 000 692</a>
                    <br />
                    <a href="tel:+2638677102418">+263 8677 102 418</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:info@grmining.co.zw">info@grmining.co.zw</a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="container">
          <Reveal delay={200}>
            <div className="map-embed">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d4596.585860000801!2d31.031929075173277!3d-17.745757983203767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDQ0JzQ0LjciUyAzMcKwMDInMDQuMiJF!5e1!3m2!1sen!2sza!4v1786552594037!5m2!1sen!2sza"
                title="Golden Reef Mining location"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
