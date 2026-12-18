import React from "react";
import About from "./about";
import Skills from "./skills";
import Contact from "./contact";
import styles from './main.module.scss';
import AboutMe from './aboutme';
import Heading from "./heading";
import Projects from "./projects";
import { Fade } from "react-awesome-reveal";



function Main() {

    return (
        <div>
            <About />
            <Fade bottom>
                <AboutMe />
            </Fade>
            <Fade bottom>
                <Skills />
            </Fade>
            <Fade bottom>
                <div className="wrapper">
                    <Heading title="projects" id="projects" />
                </div>
                <div className={styles.projectsFull}>
                    <div className="wrapper">
                        <Projects />
                    </div>
                </div>
            </Fade>
            <Fade bottom>
                <Contact />
                <footer className={styles.footer}>Nick Gourlay ©{new Date().getFullYear()}</footer>
            </Fade>

        </div>
    );
}

export default Main;
