import './App.css'
import Navigation from "./components/NavigationFolder/Navigation";
import styles from "./components/NavigationFolder/Navigation.module.css";
import Contact from "./components/ContactHeader/Contact";
import ContactForm from "./components/ContactForm/ContactForm";

function App() {

  return (
    <div>
      <div className={styles.container}></div>
      <Navigation/>
      <Contact/>
      <ContactForm/>
      
      
      

    </div>
  
  )
}

export default App
