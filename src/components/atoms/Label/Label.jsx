import styles from './Label.module.css';

export function Label({ children, htmlFor }) {
  return (
    <label className={styles.label} htmlFor={htmlFor}>
      {children}
    </label>
  );
}