import React from 'react'
import FaceExpression from '../../Expression/components/FaceExpression'
import Player from '../components/Player'
import BackgroundVideo from '../components/BackgroundVideo'
import './Home.scss'

const Home = () => {
  return (
    <div className="home-page">
      <BackgroundVideo />
      <div className="home-content">
        <FaceExpression />
        <Player />
      </div>
    </div>
  )
}

export default Home
