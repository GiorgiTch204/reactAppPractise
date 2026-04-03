"use client";

import styles from "./Button.module.css";

type Props={
    title:string;
}

export default (props:Props) =>{
    return(
        <div className={styles.container}>
            {props.title}
        </div>
    )
}