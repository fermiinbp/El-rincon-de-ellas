import { createContext, useContext, useState } from "react";

// Consentimiento de cookies. El mapa de Google solo se carga si se acepta
// (o si el visitante lo pide expresamente desde el propio mapa).
const CLAVE = "rincon-cookies";
const Ctx = createContext(null);

const leer = () => {
  try {
    return localStorage.getItem(CLAVE); // "aceptadas" | "rechazadas" | null
  } catch {
    return null;
  }
};

export function ConsentimientoProvider({ children }) {
  const [estado, setEstado] = useState(leer);

  const guardar = (valor) => {
    setEstado(valor);
    try {
      localStorage.setItem(CLAVE, valor);
    } catch {
      /* navegador sin almacenamiento: se queda en memoria */
    }
  };

  return (
    <Ctx.Provider
      value={{
        estado,
        decidido: estado !== null,
        aceptadas: estado === "aceptadas",
        aceptar: () => guardar("aceptadas"),
        rechazar: () => guardar("rechazadas"),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useConsentimiento = () => useContext(Ctx);
