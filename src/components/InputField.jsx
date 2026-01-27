import React from 'react';
import styles from './InputField.module.css';

const InputField = ({ type = "text", placeholder, value, onChange, error, name, required }) => {
  return (
    <div className={styles.container}>
      <input
        className={`${styles.input} ${error ? styles.error : ''}`}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={!!error}
      />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default InputField;
