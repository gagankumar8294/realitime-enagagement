'use client';

import { useEffect, useState } from "react";
import styles from "./mai.module.css";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

export default function Home() {
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");

  // Hardcoded password (change this!)
  const PASSWORD = "gaga123";

  // State for Firestore
  const [subscribers, setSubscribers] = useState([]);
  const [commenters, setCommenters] = useState([]);
  const [likes, setLikes] = useState([]);
  const [category, setCategory] = useState("Subscribers");
  const [name, setName] = useState("");

  // Firestore listeners
  useEffect(() => {
    if (!authenticated) return; // only fetch if logged in

    const fetchData = (col, setState) => {
      const q = query(collection(db, col), orderBy("createdAt", "desc"));
      return onSnapshot(q, (snapshot) => {
        setState(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      });
    };

    const unsub1 = fetchData("Subscribers", setSubscribers);
    const unsub2 = fetchData("Commenters", setCommenters);
    const unsub3 = fetchData("Likes", setLikes);

    return () => {
      unsub1();
      unsub2();
      unsub3();
    };
  }, [authenticated]);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return;

    await addDoc(collection(db, category), {
      name,
      createdAt: serverTimestamp()
    });
    setName("");
  };

  // Password check
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === PASSWORD) {
      setAuthenticated(true);
    } else {
      alert("Wrong password!");
    }
  };

  // Render login if not authenticated
  if (!authenticated) {
    return (
      <div className={styles.loginContainer}>
        <h1 className={styles.title}>Enter Password</h1>
        <form onSubmit={handleLogin} className={styles.form}>
          <input
            type="password"
            placeholder="Password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.button}>
            Login
          </button>
        </form>
      </div>
    );
  }

  // Render main page after login
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Community Wall</h1>

      <div className={styles.boxContainer}>
        <div className={styles.box}>
          <h2>Subscribers</h2>
          {subscribers.map((item) => (
            <p key={item.id} className={styles.subscriberName}>
              {item.name}
            </p>
          ))}
        </div>

        <div className={styles.box}>
          <h2>Commenters</h2>
          {commenters.map((item) => (
            <p key={item.id} className={styles.commenterName}>
              {item.name}
            </p>
          ))}
        </div>

        <div className={styles.box}>
          <h2>Likes</h2>
          {likes.map((item) => (
            <p key={item.id} className={styles.likeName}>
              {item.name}
            </p>
          ))}
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={styles.select}
        >
          <option>Subscribers</option>
          <option>Commenters</option>
          <option>Likes</option>
        </select>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Add
        </button>
      </form>
    </div>
  );
}
