import React, { useState } from "react";

function Contador({ inicial = 0, paso = 1, min = null, max = null }) {
  const [valor, setValor] = useState(inicial);

  const incrementar = () => {
    setValor((v) => {
      const next = v + paso;
      return max !== null ? Math.min(next, max) : next;
    });
  };

  const decrementar = () => {
    setValor((v) => {
      const next = v - paso;
      return min !== null ? Math.max(next, min) : next;
    });
  };

  return (
    <div style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "12px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "12px 16px",
      userSelect: "none"
    }}>
      <button onClick={decrementar} style={{ padding: "6px 12px" }}>−</button>
      <span style={{ minWidth: 40, textAlign: "center", fontWeight: 600 }}>
        {valor}
      </span>
      <button onClick={incrementar} style={{ padding: "6px 12px" }}>＋</button>
    </div>
  );
}

export default Contador;