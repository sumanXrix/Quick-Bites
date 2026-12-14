import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
function Profile() {
  const { user, logout } = useAuth();
  if (!user) return <main className="page-container"><h1>My Profile</h1><p>Please <Link to="/login">log in</Link> to view your profile.</p></main>;
  return <main className="page-container"><div className="section-heading"><p className="section-label">Your account</p><h1>My Profile</h1></div><div className="profile-card"><p><strong>Name:</strong> {user.name}</p><p><strong>Email:</strong> {user.email}</p><p><strong>Account type:</strong> {user.role}</p><button className="btn btn-secondary" onClick={logout}>Log out</button></div></main>;
}
export default Profile;
