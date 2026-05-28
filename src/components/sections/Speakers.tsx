import React from 'react';
import { Card } from '../ui/Card';

interface Speaker {
  name: string;
  role: string;
  company: string;
  image: string;
  linkedin?: string;
}

export const Speakers: React.FC = () => {
  const speakersList: Speaker[] = [
    {
      name: 'Adm. Maycol Jesus Escobedo Pacheco',
      role: 'International Speaker & Business Innovation',
      company: 'LATAM / Europa',
      image: '/speakers/ponente1.jpg',
      linkedin: 'https://www.linkedin.com/in/maycol-jesus-escobedo-pacheco-9a2a45224/',
    },
    {
      name: 'Ing. Walter Edison Alanya Flores',
      role: 'Technology Specialist',
      company: 'TRANCONSULT',
      image: '/speakers/ponente2.png',
      linkedin: 'https://www.linkedin.com/in/walter-edison-alanya-flores-021121a8/',
    },
    {
      name: 'Alex Choquecahua A.',
      role: 'Criminal Law Director',
      company: 'Valladares & Choquecahua',
      image: '/speakers/ponente3.png',
      linkedin: 'https://www.linkedin.com/in/alex-choquecahua-a-43243578/',
    },
    {
      name: 'Dr. Renzo Alberto Taco Coayla',
      role: 'Cybersecurity & IT Specialist',
      company: 'Universidad Privada de Tacna',
      image: '/speakers/ponente4.png',
      linkedin: 'https://www.linkedin.com/in/drrenzotaco/',
    },
    {
      name: 'Ing. Juan Sebastián González Sanabria',
      role: 'AI & Data Science Researcher',
      company: 'UPTC Colombia',
      image: '/speakers/ponente5.png',
      linkedin: 'https://www.linkedin.com/in/juan-sebasti%C3%A1n-gonz%C3%A1lez-sanabria-69b3a542/',
    },
    {
      name: 'Ing. Alonso Godinez Salazar',
      role: 'Frontend Engineer II',
      company: 'Amazon',
      image: '/speakers/ponente6.png',
      linkedin: 'https://www.linkedin.com/in/alonso-g-0662299a/',
    },
    {
      name: 'Ing. Eduardo Francisco Lozano Zapata',
      role: 'Systems Engineer',
      company: 'Fortinet',
      image: '/speakers/ponente7.png',
      linkedin: 'https://www.linkedin.com/in/eduardo-francisco-lozano-zapata-b00a7196/',
    },
  ];

  return (
    <section id="speakers" className="speakers-section section-padding">
      <div className="container">
        <div className="section-header-center">
          <span className="section-tag label-mono text-purple">// LIDERAZGO TÉCNICO</span>
          <h2 className="section-title headline-lg">Ponentes de Élite</h2>
        </div>

        <div className="speakers-grid">
          {speakersList.map((speaker, index) => (
            <Card key={index} className="speaker-card" glowOnHover={true}>
              <div className="speaker-image-wrapper">
                <img 
                  src={`${import.meta.env.BASE_URL}${speaker.image.replace(/^\//, '')}`} 
                  alt={speaker.name} 
                  className="speaker-image" 
                  onError={(e) => {
                    // Fallback to a placeholder in case of load issues
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-${index === 0 ? '1573496359142-b8d87734a5a2' : index === 1 ? '1507003211169-0a1dd7228f2d' : index === 2 ? '1500648767791-00dcc994a43e' : '1534528741775-53994a69daeb'}?w=400&h=400&fit=crop&q=80`;
                  }}
                />
                <div className="speaker-image-overlay"></div>
              </div>
              <div className="speaker-info">
                <h3 className="speaker-name label-mono text-cyan">{speaker.name}</h3>
                <p className="speaker-role body-md">
                  {speaker.role} <span className="speaker-company text-muted">@ {speaker.company}</span>
                </p>
                {speaker.linkedin && (
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: '15px' }}>
                    <a
                      href={speaker.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="speaker-social-btn"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
