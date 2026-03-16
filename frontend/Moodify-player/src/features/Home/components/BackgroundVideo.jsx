import React from 'react';
import backgroundVideo from '../../shared/125618-733814655_medium.mp4';
import './BackgroundVideo.scss';

const BackgroundVideo = () => {
  return (
    <video
      className="background-video"
      autoPlay
      loop
      muted
      playsInline
    >
      <source src={backgroundVideo} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

export default BackgroundVideo;