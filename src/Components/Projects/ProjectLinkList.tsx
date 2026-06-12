import { FiArrowUpRight } from 'react-icons/fi';
import styles from './ProjectLinkList.module.scss';
import { projects } from '../../data/projects';

/** Compact, animation-free project list for the deep-link bottom drawer. */
const ProjectLinkList = () => {
  return (
    <ul className={styles.list}>
      {projects.map((project, i) => (
        <li key={project.name}>
          <a
            className={styles.item}
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.main}>
              <span className={styles.name}>{project.name}</span>
              <span className={styles.tagline}>{project.tagline}</span>
            </span>
            <FiArrowUpRight aria-hidden className={styles.arrow} />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default ProjectLinkList;
