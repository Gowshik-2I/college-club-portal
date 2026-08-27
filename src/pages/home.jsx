import { Link } from 'react-router-dom'

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px' }}>
      <h1 style={{ fontSize: '2.5rem', color: '#4ca5ff' }}>
        College Club Management Portal
      </h1>
      <p style={{ fontSize: '1.1rem', color: '#555', maxWidth: '600px', margin: '20px auto' }}>
        Discover college clubs, explore their activities, and join the ones that interest you — all in one place.
      </p>
      <Link
        to="/clubs"
        style={{
          display: 'inline-block',
          marginTop: '20px',
          padding: '12px 24px',
          backgroundColor: '#2c3e50',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '6px',
          fontSize: '1rem'
        }}
      >
        Browse All Clubs
      </Link>

      <div style={{ marginTop: '50px', display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', width: '200px' }}>
          <h3>🔍 Discover</h3>
          <p>Browse all clubs and filter by name.</p>
        </div>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', width: '200px' }}>
          <h3>🙋 Join</h3>
          <p>Join or leave clubs anytime.</p>
        </div>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', width: '200px' }}>
          <h3>📅 Activities</h3>
          <p>See upcoming events from every club.</p>
        </div>
      </div>
    </div>
  )
}

export default Home