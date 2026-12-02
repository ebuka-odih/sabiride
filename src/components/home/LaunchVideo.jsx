import { useRef, useState } from 'react';

const SRC = '/videos/sabi-ride-launch.mp4';
const POSTER = '/videos/sabi-ride-launch-poster.jpg';

/** The launch film, right after the hero. Loads only when played; plays with sound on click. */
export default function LaunchVideo() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => setStarted(false));
  };

  return (
    <section className="launch-video" id="watch">
      <div className="wrap">
        <div className="lv-head">
          <div>
            <span className="kicker kicker-cyan">Watch</span>
            <h2 className="h2">A Sabi trip in <span className="lv-accent">40 seconds.</span></h2>
          </div>
          <p className="lede">Name your fare, pick your driver and ride with safety built in. Here's how it works in the app.</p>
        </div>
        <div className="lv-frame">
          <video
            ref={ref}
            src={SRC}
            poster={POSTER}
            preload="none"
            playsInline
            controls={started}
            onEnded={() => setStarted(false)}
            aria-label="Sabi Ride launch film"
          />
          {!started && (
            <button type="button" className="lv-play" onClick={play} aria-label="Play the Sabi Ride launch film">
              <span className="lv-ring" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
              </span>
              <span className="lv-label"><b>Watch the film</b><small>0:43 · sound on</small></span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
