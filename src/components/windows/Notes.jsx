import React, { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import notes from '../../../public/note.txt'
import Macwindows from './Macwindows'
import './notes.scss'
import SyntaxHighlighter from 'react-syntax-highlighter'
import {} from 'react-syntax-highlighter'
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { atelierDuneDark } from 'react-syntax-highlighter/dist/cjs/styles/hljs'

const Notes = ({windowName,setWindowsState}) => {

    const [markdown, setMarkdown] = useState(null)
    
    useEffect(() => {
        fetch('/note.txt')
            .then(res => res.text())
            .then(text => setMarkdown(text))
    },[])

  return (
        <Macwindows windowName={windowName} setWindowsState={setWindowsState}>
          <div className="note-window">
              
              {markdown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark}>{ markdown}</SyntaxHighlighter>:"Laoding..."}
              
              
              
            </div>
        </Macwindows>
  )
}

export default Notes