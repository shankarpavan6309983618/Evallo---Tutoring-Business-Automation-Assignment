import React, {useEffect, useState} from 'react';
import api from '../services/api';

export default function Employees(){
  const [employees,setEmployees]=useState([]);
  const [first,setFirst]=useState('');
  const [last,setLast]=useState('');
  useEffect(()=>{ fetchEmployees(); }, []);
  async function fetchEmployees(){
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      setEmployees([]);
    }
  }
  async function add(e){
    e.preventDefault();
    try {
      await api.post('/employees', { first_name: first, last_name: last });
      setFirst(''); setLast('');
      fetchEmployees();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  }
  return (
    <div style={{padding:20}}>
      <h2>Employees</h2>
      <form onSubmit={add}>
        <input placeholder='First' value={first} onChange={e=>setFirst(e.target.value)} />
        <input placeholder='Last' value={last} onChange={e=>setLast(e.target.value)} />
        <button>Add</button>
      </form>
      <ul>
        {employees.map(emp => <li key={emp.id}>{emp.first_name} {emp.last_name} ({emp.email||'no-email'})</li>)}
      </ul>
    </div>
  );
}
