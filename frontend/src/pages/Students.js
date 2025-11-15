import React, { useEffect, useState } from 'react';
import api from '../api';
export default function Students(){
  const [list, setList] = useState([]);
  useEffect(()=>{ api.get('/students').then(r=>setList(r.data)).catch(()=>{}); },[]);
  return (
    <div style={{padding:20}}>
      <h2>Students (Demo)</h2>
      <ul>{list.map(s=> <li key={s.id}>{s.roll_no} — {s.name} — {s.course} (Year {s.year})</li>)}</ul>
    </div>
  );
}
