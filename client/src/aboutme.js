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
                    I founded and solo-built Trofie, an award-show prediction app with 1,000+ users across iOS, Android and web. Before moving into software, I spent several years in operations, including as Director of Operations at Orchard Labs, and graduated from the University of Toronto with a BA. At U of T I was President of the Woodsworth College Students' Association and received the Gordon Cressy Student Leadership Award.
                    </p>
                    <p>
                    I run a multi-machine self-hosted homelab and manage the Oracle VPS that serves this site. I build, deploy and operate the stack myself using Docker and Docker Compose, reverse proxies, backups, monitoring and Tailscale for secure remote access, with Home Assistant for home automation. It's hands-on DevOps end to end — containers, networking, deployments and recovery.
                    </p>
                    <p>
                    Away from the keyboard, I'm a keen runner, cyclist and triathlete — I've completed the Toronto Marathon and the Muskoka Half Ironman — and I'm working my way through Scotland's Munros. I'm also a regular at the cinema and a big film fan. After several years in Toronto, I now live in Edinburgh.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AboutMe
