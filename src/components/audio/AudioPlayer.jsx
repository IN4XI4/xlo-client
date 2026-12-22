import ReactH5AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import './AudioPlayer.css';

export function AudioPlayer({ src, className = '' }) {
  if (!src) return null;

  return (
    <div className={`audio-player ${className}`}>
      <ReactH5AudioPlayer
        src={src}
        showJumpControls={false}
        customAdditionalControls={[]}
        layout="horizontal"
      />
    </div>
  );
}
