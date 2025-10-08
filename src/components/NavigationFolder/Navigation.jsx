import styles from "./Navigation.module.css";

function Navigation() {
  return (
    <nav className={styles.navigation}>
      <div>
        <img src="/images/coding.png" alt="Coding Logo" />
      </div>
      <h1>Welcome to All Time HelpDesk</h1>
      <ul className = "home_nav">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navigation;
