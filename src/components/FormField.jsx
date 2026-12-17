import { useField } from "formik";
import styles from "./Contacts.module.css";

function FormField({ name, type = "text", placeholder }) {
  const [field, meta] = useField({ name, type });
  const hasError = meta.touched && Boolean(meta.error);

  return (
    <div className={styles.field}>
      <input
        {...field}
        type={type}
        placeholder={placeholder}
        className={hasError ? styles.invalid : undefined}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${name}-error` : undefined}
      />
      <p className={styles.error} id={`${name}-error`}>
        {hasError ? meta.error : ""}
      </p>
    </div>
  );
}

export default FormField;
