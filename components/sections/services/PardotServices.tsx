import styles from "./ServiceHeading.module.css";

export default function PardotServices() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.maxContainer}>
        <p className={styles.eyebrow}>Services</p>
        <h1 className={styles.mainTitle}>Pardot</h1>
      </div>
    </section>
  );
}
