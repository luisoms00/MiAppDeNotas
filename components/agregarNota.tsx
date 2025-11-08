const agregarNota = () => {
  if (textoNota.trim() === "") {
    return;
  }

  const nuevaNota: Nota = {
    id: Date.now().toString(),
    texto: textoNota,
    fecha: new Date().toLocaleString("es-ES", {
      dateStyle: "short",
      timeStyle: "short",
    }),
  };

  setNotas([nuevaNota, ...notas]);
  setTextoNota("");
  Keyboard.dismiss();
};

export default agregarNota;
