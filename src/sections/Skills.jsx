import React from 'react';
import '../styles/Skills.css';
import { skillGroups, learning } from '../data';

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-container">
        {skillGroups.map((group) => (
          <div className="skill-category" key={group.category}>
            <h3>{group.category}</h3>
            <div className="skill-chips">
              {group.skills.map((skill) => (
                <span className="skill-chip" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="skills-learning">
        <span className="skills-learning-label">Currently learning:</span>
        {learning.map((item) => (
          <span className="skill-chip outline" key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
