//A custom hook is a reusable function that contains React logic
import { useEffect, useState } from "react";

/*
  useDebounce is a CUSTOM HOOK.

  A custom hook:
  - is a function
  - usually starts with "use"
  - can use React hooks inside it
  - lets us reuse React logic in multiple components
*/

function useDebounce<T>(value: T, delay: number): T {
  /*
    We keep a separate piece of state for the "debounced" value.

    Initially, it is the value that was passed to the hook.
  */
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    /*
      setTimeout waits for the specified amount of time
      before updating the debounced value.

      Example:

      delay = 500

      User types:
      "c"    → timer starts
      "ca"   → previous timer is cancelled, new timer starts
      "car"  → previous timer is cancelled, new timer starts
      "cars" → previous timer is cancelled, new timer starts

      If the user stops typing for 500ms,
      debouncedValue becomes "cars".
    */

    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    /*
      CLEANUP FUNCTION

      If value changes before the timer finishes,
      React runs this cleanup and cancels the old timer.

      This is what makes debouncing work.
    */
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  // Return the delayed/debounced value to the component.
  return debouncedValue;
}

export default useDebounce;