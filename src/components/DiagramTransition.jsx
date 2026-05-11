// DiagramTransition.jsx — Animated WITHOUT/WITH KASPIX diagram
import { useState, useEffect, useRef } from 'react';

export default function DiagramTransition() {
  const [isWithKaspix, setIsWithKaspix] = useState(false);
  const [pulsePhase, setPulsePhase] = useState(0);
  const sectionRef = useRef(null);
  const animationStarted = useRef(false);
  const animationFrameRef = useRef(null);

  // Continuous pulse animation
  useEffect(() => {
    let startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      setPulsePhase((elapsed / 3000) % 1); // 3s cycle for full flow
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Scroll-triggered transition
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animationStarted.current) {
          animationStarted.current = true;
          // Trigger transition after a brief delay
          const timeout = setTimeout(() => {
            setIsWithKaspix(true);
          }, 1200);
          return () => clearTimeout(timeout);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Handle manual toggle
  const handleToggle = () => {
    setIsWithKaspix(prev => !prev);
  };

  // Respect prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#0E0E10',
        padding: '100px 0',
        borderTop: '1px solid rgba(199,203,209,0.06)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle grid texture */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: 0.02,
        backgroundImage: 'linear-gradient(rgba(199,203,209,1) 1px, transparent 1px), linear-gradient(90deg, rgba(199,203,209,1) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', position: 'relative' }}>
        {/* Title and subtitle */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <h2 style={{
            fontFamily: "'Karla', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(32px, 4vw, 56px)',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#F5F7FA',
            marginBottom: 16,
            transition: 'all 1s cubic-bezier(0,0,0.2,1)',
          }}>
            {isWithKaspix ? 'WITH KASPIX' : 'WITHOUT KASPIX'}
          </h2>
          <p style={{
            fontFamily: "'Open Sans', sans-serif",
            fontSize: 16,
            color: '#666A73',
            lineHeight: 1.75,
            maxWidth: 700,
            margin: '0 auto',
            transition: 'all 1s cubic-bezier(0,0,0.2,1)',
          }}>
            {isWithKaspix 
              ? 'Selected intelligence happens upstream, before digitization.'
              : 'All raw sensor data must be digitized and processed downstream.'}
          </p>
        </div>

         {/* Toggle button */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 64,
        }}>
          <button
            onClick={handleToggle}
            style={{
              fontFamily: "'Karla', sans-serif",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              background: isWithKaspix ? '#870000' : '#1A1B1F',
              color: isWithKaspix ? '#F5F7FA' : '#666A73',
              border: `1px solid ${isWithKaspix ? '#870000' : 'rgba(199,203,209,0.2)'}`,
              borderRadius: 3,
              padding: '10px 24px',
              cursor: 'pointer',
              transition: 'all 200ms cubic-bezier(0,0,0.2,1)',
            }}
            onMouseEnter={e => {
              if (!isWithKaspix) {
                e.target.style.borderColor = 'rgba(199,203,209,0.4)';
                e.target.style.color = '#C7CBD1';
              }
            }}
            onMouseLeave={e => {
              if (!isWithKaspix) {
                e.target.style.borderColor = 'rgba(199,203,209,0.2)';
                e.target.style.color = '#666A73';
              }
            }}
          >
            {isWithKaspix ? 'Show without Kaspix' : 'Show with Kaspix'}
          </button>
        </div>

        {/* Diagram container */}
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: 1100,
          margin: '0 auto 80px',
          minHeight: 320,
        }}>
          {/* Sensors - positioned absolutely on left */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            zIndex: 10,
          }}>
            {['Sensor 1', 'Sensor 2', 'Sensor 3', 'Sensor 4'].map((sensor, i) => {
              const sensorActivity = Math.sin((pulsePhase + i * 0.15) * Math.PI * 2) * 0.5 + 0.5;
              return (
                <div key={i} style={{
                  background: '#1A1B1F',
                  border: '1px solid rgba(199,203,209,0.15)',
                  borderRadius: 4,
                  padding: '14px 20px',
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#C7CBD1',
                  minWidth: 140,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  boxShadow: `0 0 ${8 + sensorActivity * 6}px rgba(199,203,209,${0.1 + sensorActivity * 0.1})`,
                  transition: 'box-shadow 0.3s ease-out',
                }}>
                  {/* Sensor icon */}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="5" stroke="#666A73" strokeWidth="1" fill="none"/>
                    <circle cx="8" cy="8" r="2" fill="#666A73" opacity={0.5 + sensorActivity * 0.5}/>
                    <path d="M8 3v2M8 11v2M3 8h2M11 8h2" stroke="#666A73" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                  {sensor}
                </div>
              );
            })}
          </div>

          {/* Peripheral AI Layer - positioned absolutely in center (WITH KASPIX only) - ENHANCED */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) scale(${isWithKaspix ? 1 : 0.85})`,
            opacity: isWithKaspix ? 1 : 0,
            transition: 'all 1.2s cubic-bezier(0,0,0.2,1)',
            pointerEvents: isWithKaspix ? 'auto' : 'none',
            zIndex: 10,
          }}>
            {(() => {
              const aiActivity = Math.sin((pulsePhase + 0.3) * Math.PI * 2) * 0.5 + 0.5;
              return (
                <div style={{
                  background: 'linear-gradient(135deg, rgba(135,0,0,0.18) 0%, rgba(135,0,0,0.12) 100%)',
                  border: '2px solid rgba(135,0,0,0.8)',
                  borderRadius: 6,
                  padding: '28px 36px',
                  minWidth: 240,
                  textAlign: 'center',
                  boxShadow: `0 0 ${32 + aiActivity * 20}px rgba(135,0,0,${0.35 + aiActivity * 0.25}), 0 4px 16px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`,
                  transition: 'box-shadow 0.3s ease-out',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {/* Internal activity particles */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                  }}>
                    {[0, 1, 2, 3, 4].map(i => {
                      const particlePhase = (pulsePhase + i * 0.2) % 1;
                      const x = 10 + i * 25 + '%';
                      const y = particlePhase * 100 + '%';
                      return (
                        <div
                          key={i}
                          style={{
                            position: 'absolute',
                            left: x,
                            top: y,
                            width: 2,
                            height: 2,
                            borderRadius: '50%',
                            background: 'rgba(135,0,0,0.5)',
                            opacity: Math.sin(particlePhase * Math.PI) * 0.6,
                          }}
                        />
                      );
                    })}
                  </div>
                  
                  {/* Subtle grid overlay */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                    pointerEvents: 'none',
                  }} />
                  
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      fontFamily: "'Karla', sans-serif",
                      fontSize: 17,
                      fontWeight: 800,
                      color: '#F5F7FA',
                      marginBottom: 14,
                      letterSpacing: '0.04em',
                      lineHeight: 1.2,
                      textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                    }}>
                      PERIPHERAL<br/>AI LAYER
                    </div>
                    <div style={{
                      fontFamily: "'Open Sans', sans-serif",
                      fontSize: 10,
                      color: 'rgba(199,203,209,0.8)',
                      letterSpacing: '0.04em',
                      lineHeight: 1.6,
                    }}>
                      fusion · anomaly · prediction<br/>classification · trigger logic
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* ADC - positioned absolutely */}
          <div style={{
            position: 'absolute',
            right: 220,
            top: '50%',
            transform: `translateY(-50%) translateX(${isWithKaspix ? 0 : -80}px)`,
            transition: 'transform 1s cubic-bezier(0,0,0.2,1)',
            zIndex: 10,
          }}>
            {(() => {
              const adcPhase = isWithKaspix ? (pulsePhase + 0.6) % 1 : (pulsePhase + 0.3) % 1;
              const adcActivity = Math.sin(adcPhase * Math.PI * 2) * 0.5 + 0.5;
              const adcIntensity = isWithKaspix ? 0.6 : 1;
              return (
                <div style={{
                  background: 'rgba(180,130,60,0.12)',
                  border: '1px solid rgba(180,130,60,0.3)',
                  borderRadius: 4,
                  padding: '28px 32px',
                  minWidth: 110,
                  textAlign: 'center',
                  boxShadow: `0 0 ${(12 + adcActivity * 10) * adcIntensity}px rgba(180,130,60,${(0.25 + adcActivity * 0.2) * adcIntensity})`,
                  transition: 'box-shadow 0.3s ease-out',
                }}>
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" style={{ margin: '0 auto 10px' }}>
                    <rect x="4" y="4" width="24" height="24" stroke="#B4823C" strokeWidth="1" fill="none" rx="2"/>
                    <path d="M8 16h4M12 12v8M20 12v8M16 12h8" stroke="#B4823C" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                  <div style={{
                    fontFamily: "'Karla', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: '#C7CBD1',
                  }}>
                    ADC
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Central processor - positioned absolutely on right */}
          <div style={{
            position: 'absolute',
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
          }}>
            {(() => {
              const procPhase = isWithKaspix ? (pulsePhase + 0.8) % 1 : (pulsePhase + 0.6) % 1;
              const procActivity = Math.sin(procPhase * Math.PI * 2) * 0.5 + 0.5;
              const procIntensity = isWithKaspix ? 0.5 : 1;
              return (
                <div style={{
                  background: '#1A1B1F',
                  border: '1px solid rgba(199,203,209,0.2)',
                  borderRadius: 4,
                  padding: '28px 32px',
                  minWidth: 140,
                  textAlign: 'center',
                  boxShadow: `0 0 ${(10 + procActivity * 8) * procIntensity}px rgba(199,203,209,${(0.15 + procActivity * 0.15) * procIntensity})`,
                  transition: 'box-shadow 0.3s ease-out',
                }}>
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" style={{ margin: '0 auto 10px' }}>
                    <rect x="6" y="6" width="20" height="20" stroke="#666A73" strokeWidth="1" fill="none" rx="1"/>
                    <path d="M11 11h10M11 16h10M11 21h6" stroke="#666A73" strokeWidth="1" strokeLinecap="round"/>
                    <circle cx="16" cy="16" r="3" stroke="#666A73" strokeWidth="1" fill="none"/>
                  </svg>
                  <div style={{
                    fontFamily: "'Karla', sans-serif",
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#C7CBD1',
                    lineHeight: 1.3,
                  }}>
                    Central<br/>processor
                  </div>
                </div>
              );
            })()}
          </div>

          {/* SVG for animated signal paths - full flow */}
          <svg
            width="100%"
            height="320"
            viewBox="0 0 1100 320"
            fill="none"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
          >
            <defs>
              {/* Gradients for animated pulses */}
              <linearGradient id="pulseGradientNoise" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#666A73" stopOpacity="0"/>
                <stop offset="50%" stopColor="#666A73" stopOpacity="0.6"/>
                <stop offset="100%" stopColor="#666A73" stopOpacity="0"/>
              </linearGradient>
              
              <linearGradient id="pulseGradientClean" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00B7C7" stopOpacity="0"/>
                <stop offset="50%" stopColor="#00B7C7" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#00B7C7" stopOpacity="0"/>
              </linearGradient>
              
              <linearGradient id="pulseGradientFiltered" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#870000" stopOpacity="0"/>
                <stop offset="50%" stopColor="#870000" stopOpacity="1"/>
                <stop offset="100%" stopColor="#870000" stopOpacity="0"/>
              </linearGradient>
            </defs>

            {/* WITHOUT KASPIX flow: Sensors → ADC → Processor */}
            {!isWithKaspix && (
              <g opacity={isWithKaspix ? 0 : 1} style={{ transition: 'opacity 1s cubic-bezier(0,0,0.2,1)' }}>
                {/* Stage 1: Sensors to ADC (dense, noisy) */}
                {[50, 110, 170, 230].map((sensorY, sensorIdx) => {
                  const adcX = 820;
                  const adcY = 160;
                  
                  return (
                    <g key={sensorIdx}>
                      {/* Multiple dense paths per sensor */}
                      {[0, 1, 2, 3, 4, 5].map((pathIdx) => {
                        const offsetY = (pathIdx - 2.5) * 8;
                        const variance = pathIdx * 12;
                        return (
                          <path
                            key={pathIdx}
                            d={`M170 ${sensorY + offsetY} Q${400} ${sensorY + offsetY + (pathIdx % 2 ? variance : -variance)} ${600} ${adcY + offsetY + (pathIdx % 3 ? variance/2 : -variance/2)} T${adcX} ${adcY + offsetY}`}
                            stroke="#666A73"
                            strokeWidth="0.5"
                            fill="none"
                            opacity="0.2"
                          />
                        );
                      })}
                      
                      {/* Animated pulses - Stage 1 */}
                      {[0, 0.33, 0.66].map((delay, pulseIdx) => {
                        const stage1Duration = 0.4;
                        const stage1Phase = ((pulsePhase + sensorIdx * 0.08 + delay) % 1);
                        
                        if (stage1Phase > stage1Duration) return null;
                        
                        const progress = stage1Phase / stage1Duration;
                        const currentX = 170 + progress * (adcX - 170);
                        const currentY = sensorY + (adcY - sensorY) * progress + Math.sin(progress * Math.PI * 3) * 15;
                        
                        return (
                          <circle
                            key={pulseIdx}
                            cx={currentX}
                            cy={currentY}
                            r="2.5"
                            fill="#666A73"
                            opacity={Math.sin(progress * Math.PI) * 0.7}
                          />
                        );
                      })}
                    </g>
                  );
                })}
                
                {/* Stage 2: ADC to Processor (dense output) */}
                {(() => {
                  const adcX = 820;
                  const adcY = 160;
                  const procX = 1100;
                  const procY = 160;
                  
                  return (
                    <g>
                      {/* Multiple dense paths from ADC to Processor */}
                      {[-15, -8, 0, 8, 15].map((offsetY, pathIdx) => (
                        <path
                          key={pathIdx}
                          d={`M${adcX} ${adcY + offsetY} L${procX} ${procY + offsetY}`}
                          stroke="#666A73"
                          strokeWidth="1"
                          fill="none"
                          opacity="0.25"
                        />
                      ))}
                      
                      {/* Animated pulses - Stage 2 */}
                      {[0, 0.2, 0.4, 0.6].map((delay, pulseIdx) => {
                        const stage2Start = 0.45;
                        const stage2Duration = 0.3;
                        const stage2Phase = ((pulsePhase + delay) % 1);
                        
                        if (stage2Phase < stage2Start || stage2Phase > stage2Start + stage2Duration) return null;
                        
                        const progress = (stage2Phase - stage2Start) / stage2Duration;
                        const currentX = adcX + progress * (procX - adcX);
                        const offsetY = (pulseIdx - 1.5) * 8;
                        
                        return (
                          <circle
                            key={pulseIdx}
                            cx={currentX}
                            cy={adcY + offsetY}
                            r="2"
                            fill="#666A73"
                            opacity={Math.sin(progress * Math.PI) * 0.6}
                          />
                        );
                      })}
                    </g>
                  );
                })()}
                
                {/* Warning indicators */}
                {[100, 140, 180, 220].map((y, i) => {
                  const warnPhase = (pulsePhase * 2 + i * 0.2) % 1;
                  const warnOpacity = warnPhase > 0.5 ? 0.5 : 0.15;
                  return (
                    <path
                      key={i}
                      d={`M${300 + i * 80} ${y - 3} l2 3 l-2 3 l-2 -3 Z`}
                      fill="#870000"
                      opacity={warnOpacity}
                    />
                  );
                })}
                
                {/* Dense noise particles */}
                {Array.from({ length: 60 }).map((_, i) => {
                  const x = 200 + (i * 37 + pulsePhase * 300) % 600;
                  const y = 40 + (i * 47) % 240;
                  const flickerPhase = (pulsePhase * 3 + i * 0.1) % 1;
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="1"
                      fill="#666A73"
                      opacity={flickerPhase > 0.6 ? 0.3 : 0.08}
                    />
                  );
                })}
              </g>
            )}

            {/* WITH KASPIX flow: Sensors → Peripheral AI → ADC → Processor */}
            {isWithKaspix && (
              <g opacity={isWithKaspix ? 1 : 0} style={{ transition: 'opacity 1s cubic-bezier(0,0,0.2,1)' }}>
                {/* Stage 1: Sensors to Peripheral AI (clean convergence) */}
                {[50, 110, 170, 230].map((sensorY, sensorIdx) => {
                  const peripheralX = 550;
                  const peripheralY = 160;
                  
                  return (
                    <g key={sensorIdx}>
                      {/* Single clean path per sensor */}
                      <path
                        d={`M170 ${sensorY} Q${350} ${sensorY + (peripheralY - sensorY) * 0.3} ${peripheralX} ${peripheralY}`}
                        stroke="#666A73"
                        strokeWidth="1"
                        fill="none"
                        opacity="0.3"
                      />
                      
                      {/* Animated pulse - Stage 1 */}
                      {(() => {
                        const stage1Duration = 0.35;
                        const stage1Phase = ((pulsePhase + sensorIdx * 0.12) % 1);
                        
                        if (stage1Phase > stage1Duration) return null;
                        
                        const progress = stage1Phase / stage1Duration;
                        const currentX = 170 + progress * (peripheralX - 170);
                        const currentY = sensorY + (peripheralY - sensorY) * progress;
                        
                        return (
                          <circle
                            cx={currentX}
                            cy={currentY}
                            r="2.5"
                            fill="#00B7C7"
                            opacity={Math.sin(progress * Math.PI) * 0.9}
                          />
                        );
                      })()}
                    </g>
                  );
                })}
                
                {/* Stage 2: Peripheral AI to ADC (single filtered stream) */}
                {(() => {
                  const peripheralX = 550;
                  const peripheralY = 160;
                  const adcX = 820;
                  const adcY = 160;
                  
                  return (
                    <g>
                      {/* Single clean path */}
                      <path
                        d={`M${peripheralX} ${peripheralY} L${adcX} ${adcY}`}
                        stroke="#870000"
                        strokeWidth="1.5"
                        fill="none"
                        opacity="0.4"
                      />
                      
                      {/* Animated pulse - Stage 2 */}
                      {(() => {
                        const stage2Start = 0.4;
                        const stage2Duration = 0.25;
                        const stage2Phase = (pulsePhase % 1);
                        
                        if (stage2Phase < stage2Start || stage2Phase > stage2Start + stage2Duration) return null;
                        
                        const progress = (stage2Phase - stage2Start) / stage2Duration;
                        const currentX = peripheralX + progress * (adcX - peripheralX);
                        
                        return (
                          <circle
                            cx={currentX}
                            cy={peripheralY}
                            r="3"
                            fill="#870000"
                            opacity={Math.sin(progress * Math.PI) * 1}
                          />
                        );
                      })()}
                    </g>
                  );
                })()}
                
                {/* Stage 3: ADC to Processor (clean, reduced flow) */}
                {(() => {
                  const adcX = 820;
                  const adcY = 160;
                  const procX = 1100;
                  const procY = 160;
                  
                  return (
                    <g>
                      {/* Clean single path */}
                      <path
                        d={`M${adcX} ${adcY} L${procX} ${procY}`}
                        stroke="#666A73"
                        strokeWidth="1.5"
                        fill="none"
                        opacity="0.3"
                      />
                      
                      {/* Animated pulse - Stage 3 */}
                      {(() => {
                        const stage3Start = 0.7;
                        const stage3Duration = 0.25;
                        const stage3Phase = (pulsePhase % 1);
                        
                        if (stage3Phase < stage3Start || stage3Phase > stage3Start + stage3Duration) return null;
                        
                        const progress = (stage3Phase - stage3Start) / stage3Duration;
                        const currentX = adcX + progress * (procX - adcX);
                        
                        return (
                          <circle
                            cx={currentX}
                            cy={adcY}
                            r="2.5"
                            fill="#666A73"
                            opacity={Math.sin(progress * Math.PI) * 0.8}
                          />
                        );
                      })()}
                    </g>
                  );
                })()}
              </g>
            )}
          </svg>
        </div>



        {/* SCHEMATIC EXPANSION - only shown in WITH KASPIX state */}
        <div style={{
          maxWidth: 1100,
          margin: '40px auto 0',
          opacity: isWithKaspix ? 1 : 0,
          transform: `translateY(${isWithKaspix ? 0 : 40}px)`,
          transition: 'all 1.4s cubic-bezier(0,0,0.2,1) 0.6s',
          pointerEvents: isWithKaspix ? 'auto' : 'none',
          position: 'relative',
        }}>
          {/* Schematic connector line from Peripheral AI Layer */}
          <svg width="100%" height="80" viewBox="0 0 1100 80" fill="none" style={{
            position: 'absolute',
            top: -40,
            left: 0,
            opacity: isWithKaspix ? 0.8 : 0,
            transition: 'opacity 1s cubic-bezier(0,0,0.2,1) 1s',
            pointerEvents: 'none',
          }}>
            {/* Vertical extraction line from center */}
            <line x1="550" y1="0" x2="550" y2="60" stroke="rgba(135,0,0,0.5)" strokeWidth="1.5" strokeDasharray="4 3"/>
            {/* Branching lines to three modules */}
            <path d="M550 60 L275 80" stroke="rgba(135,0,0,0.3)" strokeWidth="1"/>
            <line x1="550" y1="60" x2="550" y2="80" stroke="rgba(135,0,0,0.3)" strokeWidth="1"/>
            <path d="M550 60 L825 80" stroke="rgba(135,0,0,0.3)" strokeWidth="1"/>
            {/* Small junction node */}
            <circle cx="550" cy="60" r="3" fill="#870000" opacity="0.6"/>
          </svg>

          {/* Header - compact and technical */}
          <div style={{
            textAlign: 'center',
            marginBottom: 28,
            opacity: isWithKaspix ? 1 : 0,
            transition: 'opacity 0.8s cubic-bezier(0,0,0.2,1) 1.2s',
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              fontWeight: 500,
              color: '#666A73',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}>
              INTERNAL ARCHITECTURE
            </div>
            <h3 style={{
              fontFamily: "'Karla', sans-serif",
              fontWeight: 700,
              fontSize: 19,
              color: '#F5F7FA',
              letterSpacing: '-0.01em',
            }}>
              What this physical AI layer is
            </h3>
          </div>

          {/* Schematic modules container - technical layout */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 1,
            marginBottom: 1,
            background: 'rgba(135,0,0,0.05)',
            border: '1px solid rgba(135,0,0,0.2)',
            borderRadius: 3,
            padding: 1,
          }}>
            {/* Module 1 */}
            <div style={{
              background: '#0E0E10',
              border: '1px solid rgba(199,203,209,0.08)',
              padding: '28px 24px',
              opacity: isWithKaspix ? 1 : 0,
              transform: `translateY(${isWithKaspix ? 0 : 20}px)`,
              transition: 'all 0.7s cubic-bezier(0,0,0.2,1) 1.4s',
              position: 'relative',
            }}>
              {/* Technical grid overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(199,203,209,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(199,203,209,0.02) 1px, transparent 1px)',
                backgroundSize: '12px 12px',
                pointerEvents: 'none',
              }} />
              
              <div style={{ position: 'relative' }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: '#870000',
                  letterSpacing: '0.08em',
                  marginBottom: 16,
                }}>01</div>
                
                <h4 style={{
                  fontFamily: "'Karla', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#F5F7FA',
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}>
                  Analog AI circuit layer
                </h4>
                <p style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: 13,
                  color: '#666A73',
                  lineHeight: 1.6,
                }}>
                  The model behavior is embodied in circuit properties.
                </p>
                
                {/* Minimal schematic illustration */}
                <svg width="100%" height="60" viewBox="0 0 200 60" fill="none" style={{ marginTop: 16, opacity: 0.4 }}>
                  <path d="M20 30 L60 30 L70 15 L80 45 L90 15 L100 45 L110 30 L180 30" stroke="#666A73" strokeWidth="1" fill="none"/>
                  <circle cx="60" cy="30" r="2" fill="#666A73"/>
                  <circle cx="110" cy="30" r="2" fill="#666A73"/>
                </svg>
              </div>
            </div>

            {/* Module 2 */}
            <div style={{
              background: '#0E0E10',
              border: '1px solid rgba(199,203,209,0.08)',
              padding: '28px 24px',
              opacity: isWithKaspix ? 1 : 0,
              transform: `translateY(${isWithKaspix ? 0 : 20}px)`,
              transition: 'all 0.7s cubic-bezier(0,0,0.2,1) 1.6s',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(199,203,209,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(199,203,209,0.02) 1px, transparent 1px)',
                backgroundSize: '12px 12px',
                pointerEvents: 'none',
              }} />
              
              <div style={{ position: 'relative' }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: '#870000',
                  letterSpacing: '0.08em',
                  marginBottom: 16,
                }}>02</div>
                
                <h4 style={{
                  fontFamily: "'Karla', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#F5F7FA',
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}>
                  Local inference behavior
                </h4>
                <p style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: 13,
                  color: '#666A73',
                  lineHeight: 1.6,
                }}>
                  Fusion · anomaly detection · classification · prediction · trigger logic
                </p>
                
                {/* Minimal behavior icons */}
                <div style={{ display: 'flex', gap: 10, marginTop: 16, opacity: 0.4 }}>
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="10" r="3" stroke="#666A73" strokeWidth="1"/>
                    <circle cx="10" cy="20" r="3" stroke="#666A73" strokeWidth="1"/>
                    <circle cx="22" cy="20" r="3" stroke="#666A73" strokeWidth="1"/>
                  </svg>
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <path d="M8 16 Q16 8, 24 16" stroke="#666A73" strokeWidth="1" fill="none"/>
                    <circle cx="16" cy="16" r="1.5" fill="#666A73"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Module 3 */}
            <div style={{
              background: '#0E0E10',
              border: '1px solid rgba(199,203,209,0.08)',
              padding: '28px 24px',
              opacity: isWithKaspix ? 1 : 0,
              transform: `translateY(${isWithKaspix ? 0 : 20}px)`,
              transition: 'all 0.7s cubic-bezier(0,0,0.2,1) 1.8s',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(199,203,209,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(199,203,209,0.02) 1px, transparent 1px)',
                backgroundSize: '12px 12px',
                pointerEvents: 'none',
              }} />
              
              <div style={{ position: 'relative' }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: '#870000',
                  letterSpacing: '0.08em',
                  marginBottom: 16,
                }}>03</div>
                
                <h4 style={{
                  fontFamily: "'Karla', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#F5F7FA',
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}>
                  Manufacturable hardware form
                </h4>
                <p style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: 13,
                  color: '#666A73',
                  lineHeight: 1.6,
                }}>
                  circuit module<br/>
                  printed / hybrid electronics<br/>
                  mature-node analog chip
                </p>
                
                {/* Minimal hardware icons */}
                <div style={{ display: 'flex', gap: 8, marginTop: 16, opacity: 0.4 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="8" width="16" height="8" stroke="#666A73" strokeWidth="1" fill="none"/>
                    <circle cx="8" cy="12" r="1.5" stroke="#666A73" strokeWidth="1" fill="none"/>
                  </svg>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect x="6" y="6" width="12" height="12" stroke="#666A73" strokeWidth="1" fill="none"/>
                    <path d="M12 6 L12 9 M12 15 L12 18" stroke="#666A73" strokeWidth="1"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Foundation label - technical baseline */}
          <div style={{
            background: 'rgba(135,0,0,0.12)',
            border: '1px solid rgba(135,0,0,0.3)',
            borderTop: 'none',
            borderRadius: '0 0 3px 3px',
            padding: '14px',
            textAlign: 'center',
            opacity: isWithKaspix ? 1 : 0,
            transform: `translateY(${isWithKaspix ? 0 : 20}px)`,
            transition: 'all 0.7s cubic-bezier(0,0,0.2,1) 2s',
            marginBottom: 32,
          }}>
            <div style={{
              fontFamily: "'Karla', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: '#F5F7FA',
              letterSpacing: '0.01em',
            }}>
              Kaspix Analog AI Agent Designer
            </div>
          </div>

          {/* Outcomes strip - compact technical row */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 8,
            opacity: isWithKaspix ? 1 : 0,
            transform: `translateY(${isWithKaspix ? 0 : 20}px)`,
            transition: 'all 0.8s cubic-bezier(0,0,0.2,1) 2.2s',
            padding: '16px 0',
            borderTop: '1px solid rgba(199,203,209,0.06)',
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9,
              color: '#666A73',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              width: '100%',
              textAlign: 'center',
              marginBottom: 8,
            }}>
              OUTCOMES
            </div>
            {[
              'Lower power',
              'Lower latency',
              'Less dependence on connectivity',
              'Compatible with existing systems',
              'Secure by design',
              'Manufacturing independence',
            ].map((benefit, i) => (
              <div key={i} style={{
                background: 'rgba(135,0,0,0.06)',
                border: '1px solid rgba(135,0,0,0.2)',
                borderRadius: 2,
                padding: '6px 14px',
                fontFamily: "'Open Sans', sans-serif",
                fontSize: 11,
                color: '#C7CBD1',
                fontWeight: 500,
                letterSpacing: '0.01em',
                transition: 'all 200ms cubic-bezier(0,0,0.2,1)',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(135,0,0,0.5)';
                  e.currentTarget.style.background = 'rgba(135,0,0,0.12)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(135,0,0,0.2)';
                  e.currentTarget.style.background = 'rgba(135,0,0,0.06)';
                }}
              >
                {benefit}
              </div>
            ))}
          </div>
        </div>

       
      </div>
    </section>
  );
}

