import { Link } from 'react-router-dom'

function ClubCard({ club }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      marginBottom: '15px',
      backgroundColor: '#fff',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ margin: '0 0 5px', color: '#2c3e50' }}>{club.name}</h3>
      <p style={{ margin: '0 0 5px', color: '#888' }}>Category: {club.category}</p>
      <p style={{ margin: '0 0 10px' }}>{club.description}</p>
      <Link to={`/clubs/${club.id}`} style={{ color: '#2c3e50', fontWeight: 'bold' }}>
        View Details →
      </Link>
    </div>
  )
}

export default ClubCard