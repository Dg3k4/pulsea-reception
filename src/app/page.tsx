import styles from "./page.module.css";
import Reception from "@/components/reception/Reception";

export default function Home() {
    return (
        <div className={styles.page}>
            <Reception />
        </div>
    );
}
