import React from 'react'
import Macwindows from './Macwindows'
import './resume.scss'

const Resume = ({windowName,setWindowsState}) => {
  return (
      <Macwindows  windowName={windowName} setWindowsState={setWindowsState}>
          <div className="resume-window">
            <iframe src="/resume.pdf" frameBorder="0"></iframe>
              
          </div>
    </Macwindows>
  )
}

export default Resume