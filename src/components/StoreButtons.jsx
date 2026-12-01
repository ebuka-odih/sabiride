import { useState } from 'react';
import { AppleIcon, PlayIcon } from './Icons.jsx';
import { APP_STORE_URL, PLAY_STORE_URL, useDevice } from '../lib/device.js';

/** App Store + Google Play buttons. On a phone, only the matching store shows. */
export function StoreButtons({ className = 'hero-actions', style }) {
  const { isiOS, isAndroid } = useDevice();
  return (
    <div className={className} style={style}>
      {!isAndroid && (
        <a className="store" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
          <AppleIcon />
          <span><small>Download on the</small><b>App Store</b></span>
        </a>
      )}
      {!isiOS && (
        <a className="store" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
          <PlayIcon />
          <span><small>Get it on</small><b>Google Play</b></span>
        </a>
      )}
    </div>
  );
}

/** QR code for desktop visitors; hidden on phones and if the image fails. */
export function QrDownload() {
  const { isMobile } = useDevice();
  const [failed, setFailed] = useState(false);
  if (isMobile || failed) return null;
  return (
    <div className="qr">
      <img
        src="https://www.sabiride.net/images/sections/qr-code.png"
        alt="QR code to download Sabi Ride"
        loading="lazy"
        onError={() => setFailed(true)}
      />
      <span>On a computer? Scan with your<br />phone camera to download.</span>
    </div>
  );
}
