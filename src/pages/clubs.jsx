import { useState } from 'react'
import clubs from '../data/clubs'
import ClubCard from '../components/clubcards'

function Clubs() {
  const [search, setSearch] = useState('')

  const filteredClubs = clubs.filter(club =>
    club.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ padding: '30px', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ color: '#2c3e50' }}>All Clubs</h2>
      <input
        type="text"
        placeholder="Search clubs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '10px',
          width: '100%',
          marginBottom: '20px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '1rem'
        }}
      />
      {filteredClubs.map(club => (
        <ClubCard key={club.id} club={club} />
      ))}
    </div>
  )
}

export default Clubs