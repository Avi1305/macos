import React from 'react'
import Macwindows from './Macwindows'
import './spotify.scss'

const Spotify = ({windowName,setWindowsState}) => {
  return (
      <Macwindows width='max(30vw,30rem)' height='70vh'  windowName={windowName} setWindowsState={setWindowsState}>
          <div className="spotify-window">
              <iframe data-testid="embed-iframe" style={{borderRadius:"12px" }}src="https://open.spotify.com/embed/playlist/37i9dQZF1DX14CbVHtvHRB?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
          </div>
    </Macwindows>
  )
}

export default Spotify