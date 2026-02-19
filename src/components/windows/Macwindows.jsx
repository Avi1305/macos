import React from 'react'
import { Rnd } from 'react-rnd'
import './window.scss'
const Macwindows = ({children,width='35vw',height='70vh',windowName,setWindowsState}) => {
  return (
      <Rnd bounds="parent" default={{
          width: width,
          height: height,
          x:300,
          y:50
      }}>
          <div className="window">
              <div className="nav">
                  <div className="dots">
                      <div onClick={()=>setWindowsState(state=> ({...state,[windowName]:false}))} className="dot red"></div>
                      <div className="dot yellow"></div>
                      <div className="dot green"></div>
                  </div>
                  <div className="title">
                      <p>avinashsutar - zsh</p>
                  </div>
            </div>
            <div className="main-content">
                {children}
            </div>  
          </div>
            
        </Rnd>
  )
}

export default Macwindows