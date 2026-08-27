import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
      <Link to="/" style = {{ textDecoration: 'none', color: '#2c3e50' }}>Home</Link>
      {' | '}
      <Link to="/clubs" style = {{ textDecoration: 'none', color: '#2c3e50' }}>Clubs</Link>
      {' | '}
      <Link to="/myclubs" style = {{ textDecoration: 'none', color: '#2c3e50' }}>My Clubs</Link>
      {' | '}
      <Link to="/activities" style = {{ textDecoration: 'none', color: '#2c3e50' }}>Activities</Link>
    </nav>
  )
}

export default Navbar