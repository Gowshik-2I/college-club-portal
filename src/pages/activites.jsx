import clubs from '../data/clubs'

function Activities() {
  const allActivities = clubs.reduce((acc, club) => {
    return acc.concat(club.activities.map(act => ({ activity: act, club: club.name })))
  }, [])

  return (
    <div style={{ padding: '30px', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ color: '#2c3e50' }}>Upcoming Activities</h2>
      {allActivities.map((item, index) => (
        <div key={index} style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '12px',
          backgroundColor: '#f9f9f9'
        }}>
          <strong style={{ fontSize: '1.1rem' }}>{item.activity}</strong>
          <p style={{ margin: '5px 0 0', color: '#666' }}>Hosted by: {item.club}</p>
        </div>
      ))}
    </div>
  )
}

export default Activities