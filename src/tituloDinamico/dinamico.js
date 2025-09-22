import React, { useState, useEffect } from "react";

function TituloDinamico() {
  const [input, setInput] = useState("");

  useEffect(() => {
    document.title = input;
  }, [input]);

  const mudarValorInput = (event) => {
    setInput(event.target.value);
  };

  return (
    <div>
      <h1>Digite Algo:</h1>
      <input
        type="text"
        value={input}
        onChange={mudarValorInput}
        placeholder="Digite aqui..."
      />
      <p>Texto digitado: {input}</p>
    </div>
  );
}

export default TituloDinamico;