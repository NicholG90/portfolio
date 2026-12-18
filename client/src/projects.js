import React from "react";
import styles from "./projects.module.scss";
import { projectsData } from "./projectsData";

function Projects() {
    return (
        <div className={styles.projectsGrid}>
            {projectsData.map((project) => (
                <article className={styles.projectCard} key={project.id}>
                    <div className={styles.imageWrap}>
                        <img
                            src={project.projectImage}
                            alt={project.projectImageAlt}
                            className={styles.projectImage}
                            width={project.projectImageWidth}
                            height={project.projectImageHeight}
                            decoding="async"
                        />
                    </div>
                    <div className={styles.projectContent}>
                        <p className={styles.projectRole}>{project.projectRole}</p>
                        <h3 className={styles.projectTitle}>{project.projectName}</h3>
                        <ul className={styles.techList}>
                            {project.projectTech.map((tech) => (
                                <li className={styles.techItem} key={tech}>{tech}</li>
                            ))}
                        </ul>
                        <p className={styles.projectDescription}>{project.projectDescription}</p>
                        <div className={styles.projectLinks}>
                            {project.projectLinks.map((link, index) => (
                                <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={index === 0 ? styles.primaryLink : styles.secondaryLink}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default Projects;
