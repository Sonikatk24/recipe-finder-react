import { useState } from 'react'
import { find } from './logic.js'

export default function App() {
  const R=[['Lemon rice','rice, lemon, peanuts'],['Omelette','egg, onion, chilli'],['Curd rice','rice, curd'],['Upma','rava, onion']];
  const [q,set]=useState('');
  const m=find(R,q);
  return <><input value={q} onChange={e=>set(e.target.value)} placeholder="Ingredient"/>{m.map(([n,i])=><p key={n}><b>{n}</b>: {i}</p>)}{!m.length&&<p>No recipes. Try another ingredient.</p>}</>
}
