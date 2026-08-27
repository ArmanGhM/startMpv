import { useCallback, useState } from "react";

export default function UseContent(userValue = 0) {
  const [num, setNum] = useState(userValue);
  const increment = useCallback(() => {
    return setNum((per) => per + 1);
  });
  const decrement = useCallback(() => {
    return setNum((per) => per - 1);
  });
  const Reset = useCallback(() => {
    return setNum(userValue);
  }, [userValue]);
  return { num, Reset, decrement, increment };
}
