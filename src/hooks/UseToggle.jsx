import { useState } from "react";

const useToggle = (value) => {
  const [state, setState] = useState(value);
  const Toggle = () => {
    return setState((prev) => !prev);
  };
  return [state, Toggle];
};
export default useToggle;
