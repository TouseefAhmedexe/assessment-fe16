import { useRef, useState } from 'react';

function VideoControl() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  function togglePlay() {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  }

  function toggleMute() {
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  }

  function restart() {
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setPlaying(true);
  }

  return (
    <div className="demo-box">
      <h2>Video Media Control</h2>
      <p>Play, pause, mute, and restart are all driven by calling methods directly on the video element via a ref.</p>
      <video
        ref={videoRef}
        width="320"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        onEnded={() => setPlaying(false)}
      />
      <div className="media-controls">
        <button type="button" onClick={togglePlay}>{playing ? 'Pause' : 'Play'}</button>
        <button type="button" onClick={toggleMute}>{muted ? 'Unmute' : 'Mute'}</button>
        <button type="button" onClick={restart}>Restart</button>
      </div>
    </div>
  );
}

export default VideoControl;
