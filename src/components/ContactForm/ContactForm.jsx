import styles from "./Contact.module.css";
import Button from "../Button/Button";
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

function ContactForm() {
  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_btn}>
          <Button txt="VIA SUPPORT CHAT" icon={<MdMessage fontSize="24px" />} />
          <Button txt="VIA CALL" icon={<FaPhoneAlt fontSize="24px" />} />
        </div>
        <Button
          isOutline={true}
          txt="VIA EMAIL"
          icon={<HiMail fontSize="24px" />}
        />

        <form>
          <div className={styles.form_controler}>
            <label htmlFor="name">Name</label>
            <input type="text" name="name" />
          </div>
          <div className={styles.form_controler}>
            <label htmlFor="Email">Email</label>
            <input type="text" Email="Email" />
          </div>

          <div className={styles.form_controler}>
            <label htmlFor="Text">Text</label>
            <textarea name="text" rows = "10" />
          </div>
          <div style = {{
            display : "flex",
            justifyContent : "end",
            marginTop: "30px",

          }}>
          <Button txt="SUBMIT BUTTON"/>
          </div>
        </form>
      </div>
      <div className = {styles.contact_image}>
        <img src = "/images/services.png" alt = "Services"/>
      </div>
    </section>
  );
}

export default ContactForm;
