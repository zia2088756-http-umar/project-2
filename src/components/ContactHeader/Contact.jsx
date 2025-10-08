import styles from "./ContactHeader.module.css";

function contact () {
    return (
        <div className = {`container ${styles.contact_section}`}>
            <h1>Contact Us</h1>
            <p>We value your connection with us and are always here to listen, support, and guide you. Whether you have a question, need assistance, want to share feedback, or are interested in our services, our team is just a message away.</p>
        </div>
    );
}

export default contact;