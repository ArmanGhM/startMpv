import { useEffect, useState } from "react";

const UseLocalStorge = (LocalValue, LocalName) => {
  const [Local, setLocal] = useState(() => {
    try {
      let seved = localStorage.getItem(LocalName);
      return seved ? JSON.parse(seved) : LocalValue;
    } catch (err) {
      console.error("useLocalStorage error:", err);
      return LocalValue;
    }
    
  });
  useEffect(() => {
    try {
      localStorage.setItem(LocalName, JSON.stringify(Local));
    } catch (err) {
      console.error("useLocalStorage error:", err);
    }
  }, [Local, LocalName]);
  return [Local, setLocal];
};
export default UseLocalStorge;
