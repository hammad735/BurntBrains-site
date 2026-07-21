import styles from "./ServiceHeading.module.css";

export default function MulesoftServices() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.maxContainer}>
        <p className={styles.eyebrow}>Services</p>
        <h1 className={styles.mainTitle}>MuleSoft</h1>
      </div>
    </section>
  );
}
