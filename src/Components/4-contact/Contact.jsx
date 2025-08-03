import "./contact.css";
import Lottie from "lottie-react";
import { useForm, ValidationError } from "@formspree/react";
import { useState, useEffect } from "react";

export default function Contact() {
  const [state, handleSubmit] = useForm("xyzpkgdd");
  const [showModal, setShowModal] = useState(false);
  const [localSuccess, setLocalSuccess] = useState(false);
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    if (state.succeeded && !localSuccess) {
      setShowModal(true);
      setLocalSuccess(true);
    }
  }, [state.succeeded, localSuccess]);

  useEffect(() => {
    // تحميل ملف JSON بشكل ديناميكي بدون تعديل عليه
    import("../../assets/animation/TTA_Contact_Us.json")
      .then((module) => {
        setAnimationData(module.default || module);
      })
      .catch((err) => {
        console.error("Error loading animation:", err);
      });
  }, []);

  const SuccessModal = ({ onClose }) => (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Message Sent!</h2>
        <p>Your message has been sent successfully.</p>
        <button onClick={onClose} className="close-btn">
          Close
        </button>
      </div>
    </div>
  );

  const handleModalClose = () => {
    setShowModal(false);
    setLocalSuccess(false);
    window.location.reload();
  };

  return (
    <section className="contact-us">
      <h1 className="title">
        <span className="icon-envelope" />
        Contact Us
      </h1>
      <p className="sub-title">
        Contact us for more information and get notified when I publish
        something new.
      </p>

      <div className="flex" style={{ justifyContent: "space-between", gap: "30px" }}>
        <form onSubmit={handleSubmit}>
          <div className="flex">
            <label htmlFor="email">Email Address:</label>
            <input type="email" autoComplete="off" name="email" id="email" required />
            <ValidationError prefix="Email" field="email" errors={state.errors} />
          </div>

          <div style={{ marginTop: "24px" }} className="flex">
            <label htmlFor="message">Your message:</label>
            <textarea name="message" id="message" required></textarea>
            <ValidationError prefix="Message" field="message" errors={state.errors} />
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button type="submit" disabled={state.submitting} className="submit">
              {state.submitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>

        <div className="animation">
          {animationData && (
            <Lottie
              className="contact-animation"
              style={{ height: 355}}
              animationData={animationData}
            />
          )}
        </div>
      </div>

      {showModal && <SuccessModal onClose={handleModalClose}/>}
    </section>
  );
}
