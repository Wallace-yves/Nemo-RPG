import styles from './Input.module.css';

export function Input({ type = 'text', value, onChange, placeholder, className = '', ...rest }) {
  return (
    <input
      className={`${styles.input} ${className}`.trim()}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      {...rest}
    />
  );
}