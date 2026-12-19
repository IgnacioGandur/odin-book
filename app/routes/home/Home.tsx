import { useSocketIo } from "~/contexts/socketIoContext";
import styles from "./Home.module.css";

export default function Home() {
  const { isConnected } = useSocketIo();

  console.log("The content of isConnected is: ", isConnected);

  return (
    <main className={styles.home}>
      <h1>This is the home page.</h1>
    </main>
  );
}
