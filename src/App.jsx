import React, { useState } from "react";

export default function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);

  function isPrime(n) {
    if (n <= 1) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;

    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function handleCheck() {
    const n = parseInt(number, 10);

    if (isNaN(n)) {
      setResult({ type: "error", message: "Please enter a valid number." });
      return;
    }

    if (n < 0) {
      setResult({ type: "error", message: "Please enter a positive number." });
      return;
    }

    if (isPrime(n)) {
      setResult({ type: "prime", message: `${n} is a Prime Number` });
    } else {
      setResult({ type: "notprime", message: `${n} is NOT a Prime Number` });
    }
  }

  function handleClear() {
    setNumber("");
    setResult(null);
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Prime Number Checker</h1>
        <p style={styles.subtitle}>
          Enter a number to check
        </p>

        <div style={styles.inputBox}>
          <input
            style={styles.input}
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />

          <button style={styles.button} onClick={handleCheck}>
            Check
          </button>
        </div>

        <div style={styles.actions}>
          <button style={styles.clearBtn} onClick={handleClear}>
            Clear
          </button>
        </div>

        {result && (
          <div
            style={{
              ...styles.resultBox,
              ...(result.type === "prime"
                ? styles.primeBox
                : result.type === "notprime"
                ? styles.notPrimeBox
                : styles.errorBox),
            }}
          >
            {result.message}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #ff3d00, #ff9100)",
    padding: "20px",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "440px",
    backgroundColor: "#121212",
    borderRadius: "18px",
    padding: "28px",
    boxShadow: "0px 12px 30px rgba(0,0,0,0.35)",
    border: "2px solid rgba(255, 145, 0, 0.35)",
  },

  title: {
    margin: 0,
    fontSize: "26px",
    color: "#ff9100",
    letterSpacing: "0.5px",
  },

  subtitle: {
    marginTop: "8px",
    marginBottom: "18px",
    color: "#f2f2f2",
    opacity: 0.85,
    fontSize: "14px",
    lineHeight: 1.4,
  },

  inputBox: {
    display: "flex",
    gap: "10px",
    marginTop: "14px",
  },

  input: {
    flex: 1,
    padding: "12px 14px",
    borderRadius: "12px",
    border: "2px solid rgba(255, 61, 0, 0.45)",
    outline: "none",
    fontSize: "15px",
    backgroundColor: "#1f1f1f",
    color: "#ffffff",
  },

  button: {
    padding: "12px 16px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#ff3d00",
    color: "#fff",
    fontWeight: 700,
    fontSize: "14px",
    boxShadow: "0px 8px 18px rgba(255, 61, 0, 0.35)",
    transition: "transform 0.15s ease",
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "12px",
  },

  clearBtn: {
    padding: "8px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255, 145, 0, 0.5)",
    cursor: "pointer",
    backgroundColor: "#1a1a1a",
    color: "#ffb74d",
    fontWeight: 600,
    fontSize: "13px",
  },

  resultBox: {
    marginTop: "18px",
    padding: "14px 14px",
    borderRadius: "14px",
    fontSize: "15px",
    fontWeight: 700,
    textAlign: "center",
    border: "2px solid transparent",
  },

  primeBox: {
    backgroundColor: "rgba(255, 145, 0, 0.18)",
    color: "#ffcc80",
    borderColor: "rgba(255, 145, 0, 0.55)",
  },

  notPrimeBox: {
    backgroundColor: "rgba(255, 61, 0, 0.18)",
    color: "#ff8a80",
    borderColor: "rgba(255, 61, 0, 0.55)",
  },

  errorBox: {
    backgroundColor: "rgba(255, 0, 0, 0.14)",
    color: "#ff5252",
    borderColor: "rgba(255, 0, 0, 0.5)",
  },
};