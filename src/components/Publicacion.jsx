// src/ejemplo/Publicacion.jsx
import React from "react";

function Publicacion({ autor, contenido }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "12px",
      marginBottom: "10px",
      maxWidth: "400px"
    }}>
      <p><strong>{autor}</strong></p>
      <p>{contenido}</p>
    </div>
  );
}

export default Publicacion;
