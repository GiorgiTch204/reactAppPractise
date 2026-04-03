"use client";

import Image from "next/image";
import style from "./page.module.css";
import Link from "next/link";
import styles from "./page.module.css"
import Footer from "./components/Footer/Footer";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.description}>
        <div className={styles.menu}>
          This is main page
        </div>
      </div>
    </main>
  );
}
