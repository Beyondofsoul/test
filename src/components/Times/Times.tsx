import React, { useState, useEffect, useRef } from 'react';
import styles from './Times.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import gsap from 'gsap';

const points = [
  { value: 6, label: 'Наука' },
  { value: 4, label: 'Техника' },
  { value: 5, label: 'Культура' },
  { value: 3, label: 'Спорт' },
  { value: 2, label: 'Политика' },
  { value: 1, label: 'Общество' },
];

const eventsData = [
  [
    {
      year: 2015,
      title: '13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды',
    },
    {
      year: 2016,
      title:
        'Телескоп «Хаббл» обнаружил самую удалённую из всех обнаруженных галактик, получившую обозначение GN-z11',
    },
    {
      year: 2017,
      title:
        'Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi',
    },
  ],
  [
    { year: 2018, title: 'Событие по технике 1' },
    { year: 2019, title: 'Событие по технике 2' },
  ],
  [
    { year: 2020, title: 'Событие по культуре 1' },
    { year: 2021, title: 'Событие по культуре 2' },
  ],
  [{ year: 2022, title: 'Событие по спорту 1' }],
  [{ year: 2023, title: 'Событие по политике 1' }],
  [{ year: 2024, title: 'Событие по обществу 1' }],
];

function Times() {
  const [activeIdx, setActiveIdx] = useState(0);
  const circleRef = useRef<HTMLDivElement>(null);
  const pointsRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const eventsListRef = useRef<HTMLDivElement>(null);

  const getPointStyle = (idx: number) => {
    const count = points.length;
    const angle = (360 / count) * idx - 90;
    const rad = (angle * Math.PI) / 180;
    const r = 265;
    const centerX = 268;
    const centerY = 265;
    const x = r * Math.cos(rad) + centerX - 3;
    const y = r * Math.sin(rad) + centerY - 3;
    return { left: `${x}px`, top: `${y}px` };
  };

  useEffect(() => {
    if (circleRef.current) {
      gsap.fromTo(
        circleRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
      );
    }
  }, []);

  useEffect(() => {
    const activeBtn = pointsRefs.current[activeIdx];
    if (activeBtn) {
      gsap.fromTo(
        activeBtn,
        { scale: 0.8, boxShadow: '0 0 0 #b43cff00' },
        { scale: 1, boxShadow: '0 0 12px #b43cff33', duration: 0.3 },
      );
    }
  }, [activeIdx]);

  useEffect(() => {
    if (eventsListRef.current) {
      gsap.fromTo(
        eventsListRef.current.querySelectorAll(`.${styles.event}`),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1 },
      );
    }
  }, [activeIdx]);

  return (
    <div className={styles.historicalBlock}>
      <div className={styles.title}>
        <span className={styles.titleLine}></span>
        <h2>Исторические даты</h2>
      </div>
      <div className={styles.circleArea}>
        <div className={styles.circleArea}>
          <div className={styles.circle} ref={circleRef}>
            <div className={styles.lineVertical}></div>
            <div className={styles.lineHorizontal}></div>
            {points.map((point, idx) => {
              const isActive = activeIdx === idx;
              return (
                <React.Fragment key={idx}>
                  <button
                    ref={(el) => {
                      pointsRefs.current[idx] = el;
                    }}
                    className={`${styles.point} ${isActive ? styles.pointActive : ''}`}
                    style={getPointStyle(idx)}
                    onClick={() => setActiveIdx(idx)}
                  >
                    {isActive && <span className={styles.pointValue}>{point.value}</span>}
                  </button>
                  {isActive && (
                    <span
                      className={styles.pointLabel}
                      style={{
                        position: 'absolute',
                        left: `calc(${getPointStyle(idx).left} + 40px)`,
                        top: `calc(${getPointStyle(idx).top} + 2px)`,
                      }}
                    >
                      {point.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          <div className={styles.years}>
            <span className={styles.yearLeft}>2015</span>
            <span className={styles.yearRight}>2022</span>
          </div>
        </div>
      </div>
      <div className={styles.eventsArea}>
        <div className={styles.eventsHeader}>
          <span>
            {String(activeIdx + 1).padStart(2, '0')}/{String(points.length).padStart(2, '0')}
          </span>
          <button
            className={styles.arrowLeft}
            onClick={() => setActiveIdx((prev) => (prev === 0 ? points.length - 1 : prev - 1))}
          >
            {'<'}
          </button>
          <button
            className={styles.arrowRight}
            onClick={() => setActiveIdx((prev) => (prev === points.length - 1 ? 0 : prev + 1))}
          >
            {'>'}
          </button>
        </div>
        <div className={styles.eventsList} ref={eventsListRef}>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={40}
            slidesPerView={3}
            style={{ width: '100%' }}
          >
            {eventsData[activeIdx].map((event, i) => (
              <SwiperSlide key={i}>
                <div className={styles.event}>
                  <div className={styles.eventYear}>{event.year}</div>
                  <div className={styles.eventTitle}>{event.title}</div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

export default Times;
