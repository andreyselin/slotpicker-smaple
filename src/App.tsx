import { useState } from 'react';

import { TimeslotPicker } from './TimeslotPicker.tsx';

export const App = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <>
      {isVisible && <TimeslotPicker />}
      <button onClick={() => setIsVisible(!isVisible)}>Toggle visibility</button>
    </>
  );
}
