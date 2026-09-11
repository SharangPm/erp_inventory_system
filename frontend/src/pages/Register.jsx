import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../redux/authSlice';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch(); const navigate = useNavigate(); const { loading, error } = useSelector((state) => state.auth);
  const submit = async (event) => { event.preventDefault(); const result = await dispatch(register(form)); if (register.fulfilled.match(result)) navigate('/login'); };
  return <main className="auth-layout"><aside className="auth-aside"><div className="auth-logo"><span className="brand-mark">E</span> ERP<span>Flow</span></div><div><span className="eyebrow">A BETTER OPERATING RHYTHM</span><h1>Build the system<br />behind your growth.</h1><p>Track every product and order with a clean, dependable workflow.</p></div><div className="aside-proof"><strong>Built for teams</strong><span>Secure access, real-time updates, and simple operations.</span></div></aside><section className="auth-panel"><form onSubmit={submit} className="auth-form"><span className="eyebrow">CREATE WORKSPACE</span><h2>Get started in minutes</h2><p>Create your account to begin managing inventory.</p>{error && <p className="form-error">{error}</p>}<label>Your name<input placeholder="Alex Morgan" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>Work email<input type="email" placeholder="alex@company.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>Create password<input type="password" placeholder="At least 6 characters" minLength="6" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label><button className="primary-button full" disabled={loading}>{loading ? 'Creating workspace…' : 'Create account'}</button><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></form></section></main>;
}
