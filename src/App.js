import React, { useState, useEffect } from 'react';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [filter, setFilter] = useState('ALL');
  
  const events = [
    {
      name: "Jummah Prayer",
      deadline: new Date("2025-10-31T13:00:00"),
      eventDate: "November 1, 2025",
      location: "Main Prayer Hall",
      category: "WEEKLY",
      link: "https://www.ummahmasjid.ca/"
    },
    {
      name: "Ramadan 2026",
      deadline: new Date("2026-02-27T00:00:00"),
      eventDate: "February 28 - March 29, 2026",
      location: "Ummah Masjid",
      category: "ANNUAL",
      link: "https://www.ummahmasjid.ca/"
    },
    {
      name: "Fundraising Dinner",
      deadline: new Date("2025-11-10T18:30:00"),
      eventDate: "November 15, 2025",
      location: "Community Center",
      category: "SPECIAL",
      link: "https://www.ummahmasjid.ca/"
    },
    {
      name: "Youth Program",
      deadline: new Date("2025-11-05T15:00:00"),
      eventDate: "November 8, 2025",
      location: "Education Wing",
      category: "MONTHLY",
      link: "https://www.ummahmasjid.ca/"
    },
    {
      name: "Islamic Studies Class",
      deadline: new Date("2025-11-20T19:00:00"),
      eventDate: "November 22, 2025",
      location: "Classroom A",
      category: "WEEKLY",
      link: "https://www.ummahmasjid.ca/"
    },
    {
      name: "Community Iftar",
      deadline: new Date("2026-03-15T18:00:00"),
      eventDate: "March 20, 2026",
      location: "Main Hall",
      category: "SPECIAL",
      link: "https://www.ummahmasjid.ca/"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const calculateDaysLeft = (targetDate) => {
    const difference = targetDate - currentTime;
    if (difference <= 0) return 0;
    return Math.floor(difference / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (days) => {
    if (days <= 2) return '#ff1744';
    if (days <= 7) return '#ff6b35';
    if (days <= 14) return '#ffd700';
    if (days <= 30) return '#00ff88';
    return '#00ff88';
  };

  const sortedEvents = [...events]
    .filter(e => filter === 'ALL' || e.category === filter)
    .sort((a, b) => a.deadline - b.deadline);

  const activeEvents = sortedEvents.filter(e => calculateDaysLeft(e.deadline) > 0).length;
  const closedEvents = sortedEvents.filter(e => calculateDaysLeft(e.deadline) <= 0).length;

  const categories = ['ALL', 'WEEKLY', 'MONTHLY', 'ANNUAL', 'SPECIAL'];
  const categoryCounts = categories.reduce((acc, cat) => {
    acc[cat] = cat === 'ALL' 
      ? events.length 
      : events.filter(e => e.category === cat).length;
    return acc;
  }, {});

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0514',
      color: '#c8b7ff',
      fontFamily: '"VT323", "Courier New", monospace',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ 
            fontSize: '72px', 
            fontWeight: 'bold', 
            marginBottom: '20px',
            color: '#c8b7ff',
            textShadow: '0 0 20px rgba(200, 183, 255, 0.5)',
            letterSpacing: '8px',
            fontFamily: '"VT323", monospace',
            lineHeight: '1.2'
          }}>
            EVENT TIME
          </h1>
          <div style={{
            border: '2px solid #7b5fb5',
            display: 'inline-block',
            padding: '10px 30px',
            letterSpacing: '3px',
            fontSize: '14px',
            color: '#c8b7ff'
          }}>
            UMMAH MASJID EVENT CALENDAR
          </div>
        </div>

        <div style={{
          borderBottom: '1px solid #3d2f5f',
          paddingBottom: '20px',
          marginBottom: '30px',
          fontSize: '13px',
          color: '#9d8bc9'
        }}>
          <span style={{ color: '#c8b7ff', fontWeight: 'bold' }}>[SYSTEM]</span> TRACKING {activeEvents} ACTIVE / {closedEvents} CLOSED | LAST SYNC: {currentTime.toLocaleTimeString('en-CA', { hour12: false })}
        </div>

        <div style={{
          marginBottom: '40px',
          display: 'flex',
          gap: '15px',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <span style={{ 
            color: '#c8b7ff',
            fontWeight: 'bold',
            fontSize: '14px'
          }}>[FILTER]</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                backgroundColor: filter === cat ? '#7b5fb5' : 'transparent',
                border: '2px solid #7b5fb5',
                color: filter === cat ? '#fff' : '#c8b7ff',
                padding: '8px 20px',
                cursor: 'pointer',
                fontFamily: '"VT323", monospace',
                fontSize: '12px',
                letterSpacing: '1px',
                transition: 'all 0.3s ease',
                fontWeight: 'bold'
              }}
              onMouseEnter={(e) => {
                if (filter !== cat) {
                  e.target.style.backgroundColor = 'rgba(123, 95, 181, 0.2)';
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== cat) {
                  e.target.style.backgroundColor = 'transparent';
                }
              }}
            >
              {cat} {categoryCounts[cat]}
            </button>
          ))}
        </div>

        <div style={{ 
          overflowX: 'auto',
          border: '1px solid #3d2f5f'
        }}>
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse',
            fontSize: '14px'
          }}>
            <thead>
              <tr style={{ 
                backgroundColor: '#1a0f2e',
                borderBottom: '2px solid #7b5fb5'
              }}>
                <th style={{ 
                  padding: '15px 20px', 
                  textAlign: 'left',
                  color: '#c8b7ff',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  fontSize: '12px'
                }}>EVENT</th>
                <th style={{ 
                  padding: '15px 20px', 
                  textAlign: 'left',
                  color: '#c8b7ff',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  fontSize: '12px'
                }}>REGISTRATION DEADLINE</th>
                <th style={{ 
                  padding: '15px 20px', 
                  textAlign: 'left',
                  color: '#c8b7ff',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  fontSize: '12px'
                }}>STATUS</th>
                <th style={{ 
                  padding: '15px 20px', 
                  textAlign: 'left',
                  color: '#c8b7ff',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  fontSize: '12px'
                }}>EVENT DATE</th>
                <th style={{ 
                  padding: '15px 20px', 
                  textAlign: 'left',
                  color: '#c8b7ff',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  fontSize: '12px'
                }}>LOCATION</th>
                <th style={{ 
                  padding: '15px 20px', 
                  textAlign: 'left',
                  color: '#c8b7ff',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  fontSize: '12px'
                }}>REGISTER</th>
              </tr>
            </thead>
            <tbody>
              {sortedEvents.map((event, index) => {
                const daysLeft = calculateDaysLeft(event.deadline);
                const statusColor = getStatusColor(daysLeft);
                
                return (
                  <tr 
                    key={index}
                    style={{ 
                      borderBottom: '1px solid #2d1f4a',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(123, 95, 181, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <td style={{ 
                      padding: '20px',
                      color: '#fff',
                      fontWeight: 'bold'
                    }}>
                      {event.name}
                    </td>
                    <td style={{ 
                      padding: '20px',
                      color: '#c8b7ff'
                    }}>
                      {event.deadline.toLocaleDateString('en-US', { 
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td style={{ 
                      padding: '20px'
                    }}>
                      {daysLeft > 0 ? (
                        <span style={{
                          border: `2px solid ${statusColor}`,
                          color: statusColor,
                          padding: '5px 15px',
                          display: 'inline-block',
                          fontWeight: 'bold',
                          fontSize: '12px',
                          letterSpacing: '1px'
                        }}>
                          {daysLeft} DAYS
                        </span>
                      ) : (
                        <span style={{
                          color: '#666',
                          fontSize: '12px'
                        }}>
                          CLOSED
                        </span>
                      )}
                    </td>
                    <td style={{ 
                      padding: '20px',
                      color: '#c8b7ff'
                    }}>
                      {event.eventDate}
                    </td>
                    <td style={{ 
                      padding: '20px',
                      color: '#c8b7ff'
                    }}>
                      {event.location}
                    </td>
                    <td style={{ 
                      padding: '20px'
                    }}>
                      <a 
                        href={event.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          border: '2px solid #7b5fb5',
                          color: '#c8b7ff',
                          padding: '5px 15px',
                          display: 'inline-block',
                          textDecoration: 'none',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          letterSpacing: '1px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#7b5fb5';
                          e.target.style.color = '#fff';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'transparent';
                          e.target.style.color = '#c8b7ff';
                        }}
                      >
                        [INFO]
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '50px',
          fontSize: '12px',
          color: '#7b5fb5',
          borderTop: '1px solid #3d2f5f',
          paddingTop: '30px'
        }}>
          <p>Visit <a 
            href="https://www.ummahmasjid.ca/" 
            target="_blank"
            rel="noopener noreferrer"
            style={{ 
              color: '#c8b7ff',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
            onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
            onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
          >
            www.ummahmasjid.ca
          </a> for more information</p>
        </div>
      </div>
    </div>
  );
}

export default App;