import { useState } from "react";
import styles from "./App.module.css";
import { CafeInfo } from "@/components/CafeInfo/CafeInfo";
import type { Votes } from "@/types";



const [votes:Votes, setVotes] = useState {
  
  good: {0};
  neutral: {0};
  bad: {0};


}

export function App() {
  return (
    <div className={styles.app}>
      <CafeInfo />
    </div>
  );
}
