import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/authSlice';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const dispatch = useDispatch(); const navigate = useNavigate(); const { loading, error } = useSelector((state) => state.auth);
  const submit = async (event) => { event.preventDefault(); const result = await dispatch(login(form)); if (login.fulfilled.match(result)) navigate('/dashboard'); };
  return <main className="auth-layout"><aside className="auth-aside"><div className="auth-logo"><span className="brand-mark">E</span> ERP<span>Flow</span></div><div><span className="eyebrow">INVENTORY, IN CONTROL</span><h1>Move smarter.<br />Operate clearer.</h1><p>One calm, connected view of products, orders, and stock levels.</p></div><div className="aside-proof"><strong>Real-time operations</strong><span>Live stock updates and ERPNext synchronization.</span></div></aside><section className="auth-panel"><form onSubmit={submit} className="auth-form"><span className="eyebrow">WELCOME BACK</span><h2>Sign in to your workspace</h2><p>Use your account to continue to inventory operations. Demo: demo@demo.com / Demo123!</p>{error && <p className="form-error">{error}</p>}<label>Email address<input type="email" placeholder="you@company.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>Password<input type="password" placeholder="Your password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label><button className="primary-button full" disabled={loading}>{loading ? 'Signing you in…' : 'Sign in'}</button><p className="auth-switch">New to ERPFlow? <Link to="/register">Create an account</Link></p></form></section></main>;
}
