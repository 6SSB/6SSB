import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const audio = useRef(null);
  const toggle = async () => {
    if (enabled) {
      const current = audio.current;
      if (current) {
        current.oscillators.forEach((osc) => { try { osc.stop(); } catch { /* already stopped */ } });
        await current.context.close();
      }
      audio.current = null; setEnabled(false); return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    if (context.state === "suspended") await context.resume();
    const master = context.createGain(); master.gain.value = .012; master.connect(context.destination);
    const oscillators = [110, 164.81, 220].map((frequency, index) => {
      const osc = context.createOscillator(), gain = context.createGain();
      osc.type = index === 1 ? "sine" : "triangle"; osc.frequency.value = frequency;
      gain.gain.value = index === 0 ? .45 : .2;
      osc.connect(gain); gain.connect(master); osc.start(); return osc;
    });
    audio.current = { context, oscillators }; setEnabled(true);
  };
  return <button className="audio-toggle" type="button" onClick={toggle} aria-pressed={enabled}>
    {enabled ? <Volume2 size={15} /> : <VolumeX size={15} />}<span>{enabled ? "Sound on" : "Sound off"}</span>
  </button>;
}
