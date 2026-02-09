import React from 'react'
import "./Nav.css"

export default function Nav() {
  return (
    <div className='NavCont'>
      <h1>D Kumar</h1>
      <div className="nav-menu">
        <a href="#Home">Home</a>
        <a href="#About">About</a>
        <a href="#Skills">Skills</a>
          <a href="#Project">Project</a>
          <a href="#Contact">Contact </a>
      </div>
    </div>
  )
}
