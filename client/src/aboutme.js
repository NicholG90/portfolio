import React from 'react';
import styles from './aboutme.module.scss'
import profileimage from "./assets/profile.JPG";
import Heading from "./heading"


function AboutMe() {

    return(
        <div className={styles.aboutMe} id="aboutme">
            <div className='wrapper'>
                <div className={styles.imageContainer}>
                    <img src={profileimage} alt="Nick Gourlay Headshot" className={styles.profileImage} />
                </div>
                <Heading title="about me" id="aboutmesection" />
                <div className={styles.aboutMePara}>
                    <p>
                    I'm a Full Stack Software Developer with 4+ years of experience building production SaaS, web and mobile products. I work mainly in TypeScript/Node.js and C#/.NET, with a focus on architecture, APIs, relational data, testing and reliable delivery. I also build production AI features and use agentic AI workflows, including Claude Code and Codex, in my day-to-day development.
                    </p>
                    <p>
                    I founded and solo-built Trofie, an award-show prediction app with 1,000+ users across iOS, Android and web. Before moving into software, I spent several years in operations, including as Director of Operations at Orchard Labs, and graduated from the University of Toronto with a BA.
                    </p>
                    <p>
                    Outside of software development I enjoy home automation (Home Assistant) and self-hosting, which has given me a good introduction to DevOps, especially Docker. I also thoroughly enjoy running and triathlon, having completed the Toronto Marathon and the Muskoka Half Ironman.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AboutMe
