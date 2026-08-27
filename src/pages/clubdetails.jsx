import { useParams, Link } from 'react-router-dom'
import clubs from '../data/clubs'

function ClubDetails() {
  const { id } = useParams()
  const club = clubs.find(c => c.id === parseInt(id))

  if (!club) return <p>Club not found</p>

  return (
    <div>
      <h2>{club.name}</h2>
      <p>Category: {club.category}</p>
      <p>{club.description}</p>
      <h3>Activities</h3>
      <ul>
        {club.activities.map((act, index) => (
          <li key={index}>{act}</li>
        ))}
      </ul>
      <Link to="/">Back</Link>
    </div>
  )
}

export default ClubDetails