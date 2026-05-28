import React from 'react';
import { Chip } from '../ui/Chip';
import { Button } from '../ui/Button';
import { CATEC_REGISTRATION_FORM_URL } from '../../constants/registration';

type Modality = 'presencial' | 'virtual';

interface Talk {
  number: number;
  time: string;
  title: string;
  speaker: string;
  modality: Modality;
  image: string;
}

interface ScheduleDay {
  weekday: string;
  date: string;
  dayModality: string;
  talks: Talk[];
}

const scheduleDays: ScheduleDay[] = [
  {
    weekday: 'Lunes',
    date: '1 de junio',
    dayModality: 'Presencial',
    talks: [
      {
        number: 1,
        time: '6:00 pm – 7:00 pm',
        title: 'Arquitectura Estructural para Simulaciones a Escala de un Millón de Agentes',
        speaker: 'Dr. Renzo Alberto Taco Coayla',
        modality: 'presencial',
        image: '/schedule/ponencia-1.jpg',
      },
      {
        number: 2,
        time: '7:00 pm – 8:00 pm',
        title: 'Marca Personal y LinkedIn para Estudiantes',
        speaker: 'Adm. Maycol Jesus Escobedo Pacheco',
        modality: 'presencial',
        image: '/schedule/ponencia-2.jpg',
      },
    ],
  },
  {
    weekday: 'Martes',
    date: '2 de junio',
    dayModality: 'Virtual',
    talks: [
      {
        number: 3,
        time: '10:00 am – 11:00 am',
        title: 'Ética y Responsabilidad en el Desarrollo de Algoritmos de I.A.',
        speaker: 'Ing. Juan Sebastián González Sanabria 🇨🇴',
        modality: 'virtual',
        image: '/schedule/ponencia-3.jpg',
      },
    ],
  },
  {
    weekday: 'Miércoles',
    date: '3 de junio',
    dayModality: 'Virtual',
    talks: [
      {
        number: 4,
        time: '3:00 pm – 4:00 pm',
        title: 'SASE: Acceso Seguro, desde Cualquier Lugar',
        speaker: 'Ing. Eduardo Lozano Zapata 🇵🇪',
        modality: 'virtual',
        image: '/schedule/ponencia-4.jpg',
      },
      {
        number: 5,
        time: '6:00 pm – 7:00 pm',
        title: 'Uso de IDEs con Inteligencia Artificial Embebida para el Desarrollo de Software',
        speaker: 'Mag. Ing. Eduardo Nicolas Campazzo 🇦🇷',
        modality: 'virtual',
        image: '/schedule/ponencia-5.jpg',
      },
    ],
  },
  {
    weekday: 'Jueves',
    date: '4 de junio',
    dayModality: 'Virtual y presencial',
    talks: [
      {
        number: 6,
        time: '11:00 am – 12:00 pm',
        title: 'Agentes de IA en Producción: Hype, Realidad y Lecciones Difíciles',
        speaker: 'Ing. Alonso Godinez Salazar 🇵🇪',
        modality: 'virtual',
        image: '/schedule/ponencia-6.jpg',
      },
      {
        number: 7,
        time: '6:00 pm – 7:00 pm',
        title: 'Responsabilidad Legal en el Uso de Datos Personales por Sistemas de IA e Implicancias Legales',
        speaker: 'Dr. Alex Francisco Choquecahua Ayna 🇵🇪',
        modality: 'presencial',
        image: '/schedule/ponencia-7.jpg',
      },
    ],
  },
  {
    weekday: 'Viernes',
    date: '5 de junio',
    dayModality: 'Presencial',
    talks: [
      {
        number: 8,
        time: '5:00 pm – 6:00 pm',
        title: 'Transformación Digital: Alineando Estrategia y Tecnología para una Gestión Eficiente',
        speaker: 'Ing. Walter Edison Alanya Flores 🇵🇪',
        modality: 'presencial',
        image: '/schedule/ponencia-8.jpg',
      },
    ],
  },
];

const modalityLabel: Record<Modality, string> = {
  presencial: 'Presencial',
  virtual: 'Virtual',
};

export const Schedule: React.FC = () => {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section id="schedule" className="schedule-section section-padding">
      <div className="container">
        <div className="section-header-center schedule-header">
          <span className="section-tag label-mono text-purple">// AGENDA CATEC 2026-I</span>
          <h2 className="section-title headline-lg">Cronograma</h2>
          <p className="schedule-intro body-md">
            Del 1 al 5 de junio. Ponencias presenciales y virtuales con especialistas nacionales e internacionales.
          </p>
          <Button
            variant="primary"
            href={CATEC_REGISTRATION_FORM_URL}
            external
            className="schedule-register-btn"
          >
            Inscríbete aquí
          </Button>
        </div>

        <div className="schedule-agenda">
          {scheduleDays.map((day) => (
            <section key={day.date} className="schedule-day" aria-labelledby={`schedule-day-${day.date.replace(/\s/g, '-')}`}>
              <header className="schedule-day-header" id={`schedule-day-${day.date.replace(/\s/g, '-')}`}>
                <div className="schedule-day-heading">
                  <span className="schedule-day-weekday label-mono text-cyan">{day.weekday}</span>
                  <h3 className="schedule-day-date">{day.date}</h3>
                </div>
                <Chip variant="edition">{day.dayModality}</Chip>
              </header>

              <ul className="schedule-talks">
                {day.talks.map((talk) => (
                  <li key={talk.number}>
                    <article className="schedule-talk">
                      <div className="schedule-talk-thumb">
                        <img
                          src={`${assetBase}${talk.image.replace(/^\//, '')}`}
                          alt={`Ponencia ${talk.number}: ${talk.title}`}
                          className="schedule-talk-image"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <div className="schedule-talk-thumb-fallback" aria-hidden="true">
                          <span className="label-mono">Ponencia {talk.number}</span>
                        </div>
                      </div>

                      <div className="schedule-talk-content">
                        <div className="schedule-talk-meta">
                          <span className="schedule-talk-badge label-mono">Ponencia {talk.number}</span>
                          <time className="schedule-talk-time">{talk.time}</time>
                          <Chip variant={talk.modality === 'presencial' ? 'cyan' : 'purple'}>
                            {modalityLabel[talk.modality]}
                          </Chip>
                        </div>
                        <h4 className="schedule-talk-title">{talk.title}</h4>
                        <p className="schedule-talk-speaker">
                          <span className="schedule-talk-speaker-label">Ponente:</span> {talk.speaker}
                        </p>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};
