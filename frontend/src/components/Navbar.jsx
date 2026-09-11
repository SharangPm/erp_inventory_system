import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const initials = user?.name?.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpperCase() || 'U';

  return <nav className="topbar">
    <Link className="brand" to="/dashboard"><span className="brand-mark">E</span><span>ERP<span>Flow</span></span></Link>
    <div className="topbar-actions">
      <Link className="nav-link" to="/dashboard">Overview</Link>
      <div className="profile"><span className="avatar">{initials}</span><span className="profile-copy"><strong>{user?.name}</strong><small>{user?.role}</small></span></div>
      <button className="logout-button" onClick={() => dispatch(logout())}>Sign out</button>
    </div>
  </nav>;
}
