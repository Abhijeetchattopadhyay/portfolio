import React from 'react';
import { Award, Eye, Download } from 'lucide-react';

const certificatesData = [
  { 
    id: 1,
    title: "Data Structures & Algorithms (CSE343)", 
    type: "Course Certificate",
    link: "/certificates/cse343 certificate.jpg"
  },
  { 
    id: 2,
    title: "Computer Networks (CSE202)", 
    type: "Student Certificate",
    link: "/certificates/https___s3.amazonaws.com_exams-media_2027_Student certificate for CSE202 Updated_12316238@neocolab.ai.pdf"
  },
  { 
    id: 3,
    title: "Professional Achievement", 
    type: "Official Document",
    link: "/certificates/certificate.pdf"
  },
  { 
    id: 4,
    title: "Skill Certification", 
    type: "Verification Reference",
    link: "/certificates/Screenshot%202026-03-23%20004910.png"
  }
];

const Certificates = () => {
  return (
      <section id="certificates" className="certificates-ref-section">
        <h2 className="certificates-ref-title">Certifications</h2>
        
        <div className="certificates-grid-ref">
          {certificatesData.map(cert => (
            <div key={cert.id} className="cert-card-ref">
              <div className="cert-icon-ref">
                <Award size={24} />
              </div>
              <span className="cert-type-ref">{cert.type}</span>
              <h3 className="cert-title-ref">{cert.title}</h3>
              <div className="cert-actions">
                <a href={cert.link} target="_blank" rel="noreferrer" className="cert-btn view-btn">
                  <Eye size={16} /> View
                </a>
                <a href={cert.link} download className="cert-btn download-btn">
                  <Download size={16} /> Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
  );
};

export default Certificates;
