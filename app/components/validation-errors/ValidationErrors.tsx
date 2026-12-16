import type { $ZodIssue } from "zod/v4/core";
import styles from "./ValidationErrors.module.css";

interface ValidationErrorsProps {
    message: string;
    errors?: $ZodIssue[] | undefined;
}

export default function ValidationErrors({
    message,
    errors,
}: ValidationErrorsProps) {
    return (
        <section className={styles.validationErrors}>
            <h2 className={styles.title}>{message}</h2>
            {errors && errors.length > 0 ? (
                <ul className={styles.errors}>
                    {errors.map((e, i) => {
                        return (
                            <li key={i} className={styles.error}>
                                <p>{e.message}</p>
                            </li>
                        );
                    })}
                </ul>
            ) : null}
        </section>
    );
}
