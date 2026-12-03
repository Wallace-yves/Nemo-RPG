import styles from './Bar.module.css';

export function Bar({ current, max, color = '#8b0000', label }) {
  const percentage = max > 0 ? Math.min(Math.max((current / max) * 100, 0), 100) : 0;

  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.barContainer}>
        <div
          className={styles.fill}
          style={{ width: `${percentage}%`, backgroundColor: color }}
        ></div>
        <span className={styles.text}>
          {current} / {max}
        </span>
      </div>
    </div>
  );
}