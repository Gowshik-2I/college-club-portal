import { useState, useEffect } from 'react'
import clubs from '../data/clubs'

function MyClubs() {
  const [myClubIds, setMyClubIds] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('myClubs')) || []
    setMyClubIds(saved)
  }, [])

  const joinClub = (id) => {
    const updated = [...myClubIds, id]
    setMyClubIds(updated)
    localStorage.setItem('myClubs', JSON.stringify(updated))
  }

  const leaveClub = (id) => {
    const updated = myClubIds.filter(cid => cid !== id)
    setMyClubIds(updated)
    localStorage.setItem('myClubs', JSON.stringify(updated))
  }

  return (
    <div style={{ padding: '30px', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ color: '#2c3e50' }}>My Clubs</h2>
      {clubs.map(club => (
        <div key={club.id} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '12px',
          backgroundColor: myClubIds.includes(club.id) ? '#eafaf1' : '#fff'
        }}>
          <div>
            <h3 style={{ margin: 0, color: '#2c3e50' }}>{club.name}</h3>
            <p style={{ margin: '4px 0 0', color: '#888' }}>{club.category}</p>
          </div>
          {myClubIds.includes(club.id) ? (
            <button
              onClick={() => leaveClub(club.id)}
              style={{ padding: '8px 16px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
            >
              Leave
            </button>
          ) : (
            <button
              onClick={() => joinClub(club.id)}
              style={{ padding: '8px 16px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
            >
              Join
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

export default MyClubs