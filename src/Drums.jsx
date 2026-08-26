import { useEffect, useState } from "react";
import Drum from "./Drum";
import drumsList from "./drumsList.js";

export default function Drums() {
  const [pressedKey, setPressedKey] = useState(null);

  function handleDrumPress(key) {
    //---- Check if key is valid ----
    const drum = drumsList.find((d) => d.key === key);
    if (!drum) return;
    //---- Play the audio -----
    const audio = new Audio(`./sounds/${drum.name}.mp3`);
    audio.play();
    //---- Make the button pressed --------
    setPressedKey(key);
    //---- Make the button unpressed --------
    setTimeout(() => {
      setPressedKey(null);
    }, 100);
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key.toLowerCase();
      handleDrumPress(key);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="set">
      {drumsList.map((drumItem) => (
        <Drum
          key={drumItem.key}
          drumKey={drumItem.key}
          isPressed={drumItem.key === pressedKey}
          handleDrumPress={handleDrumPress}
        />
      ))}
    </div>
  );
}
