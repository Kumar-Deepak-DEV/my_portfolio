import React from 'react'
import photo from '../assets/photo.jpg'

export default function Home() {
    return (
        <div id='Home'>
            <div className="text">
                <h1>Hello there! I'm <span>Deepak</span></h1>  {/*add h1-> 2.8 span 3.2 rem */}
                <br />
                <p>Crafting exceptional digital experiences with modern technologies. Specialized in React, Node.js, and creating scalable web applications that users love.</p>
            </div>
            <img src={photo} alt="" />
        </div>
    )
}
