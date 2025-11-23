import React, {useState} from 'react';
import api from '../services/api';

export default function Login() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [msg,setMsg]=useState('');
  async function submit(e){
    e.preventDefault();
    try {
      const res = await api.post('/auth/login',{ email, password });
      localStorage.setItem('token', res.data.token);
      setMsg('Logged in — token saved');
    } catch (err) {
      setMsg(err.response?.data?.message || err.message);
    }
  }
  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
        <button>Login</button>
      </form>
      <div>{msg}</div>
    </div>
  );
}
