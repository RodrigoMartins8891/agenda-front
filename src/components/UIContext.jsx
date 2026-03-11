import { createContext, useState } from "react";

export const UIContext = createContext();

export function UIProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  return (
    <UIContext.Provider value={{ loading, setLoading, message, setMessage }}>
      {children}
    </UIContext.Provider>
  );
}