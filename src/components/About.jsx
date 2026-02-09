import React from 'react'
import image from "../assets/ip-creative-0UNmY_jnABo-unsplash.jpg"

export default function About() {
    return (
        <div id='About'>
            <div className="about">
                <p className="length">
                    About Me
                </p>
                <p className='name'>Hello There! I am Deepak Kumar.
                    I am a passionate full-stack developer with a strong foundation in both front-end and back-end technologies. My expertise lies  particularly in front-end development, where I excel at creating  engaging, responsive, and user-friendly interfaces. I am  committed to delivering high-quality code, staying updated  with the latest industry trends, and continuously improving my  skills to build outstanding web applications. I am constantly  seeking for opportunities to grow further and improve myself  as developer. My free time habits are to read books.
                    <br />
                    <br />
                    <i>"Innovation isn’t just about coding; it’s about connecting people, ideas, and possibilities."</i></p>
            </div>

            <img src={image} alt="" />
        </div>
    )
}
