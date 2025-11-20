
import { useEffect, useState } from 'react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc } from 'firebase/firestore';
import UploadExcel from '../components/UploadExcel';
import { useRouter } from 'next/router';

export default function Dashboard(){
  const [user,setUser]=useState(null);
  const [jobs,setJobs]=useState([]);
  const router = useRouter();

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, u=>{
      if(!u) { router.push('/'); return; }
      setUser(u);
    });
    return ()=>unsub();
  },[]);

  useEffect(()=>{
    const q = query(collection(db,'jobs'), orderBy('createdAt','desc'));
    const unsub = onSnapshot(q, snap=>{
      const arr = snap.docs.map(d=>({id:d.id, ...d.data()}));
      setJobs(arr);
    });
    return ()=>unsub();
  },[]);

  async function handleImport(rows){
    // rows: array of objects from excel
    for(const r of rows){
      await addDoc(collection(db,'jobs'), {
        JobRef: r.JobRef || r['Job Ref'] || r['Job Ref No'] || r.JobRefNo || '',
        Importer: r.Importer || r['Importer/Exporter'] || '',
        ReceivedTime: r.ReceivedTime || r['Received Time'] || '',
        Type: r.Type || r['Type'] || '',
        ETD: r.ETD || '',
        Status: r.Status || 'Pending',
        AllocatedBy: r.AllocatedBy || '',
        AllocatedTo: r.AllocatedTo || '',
        QueryDetails: r.QueryDetails || '',
        createdAt: new Date()
      });
    }
    alert('Imported '+rows.length+' rows');
  }

  async function logout(){ await signOut(auth); router.push('/'); }

  async function updateStatus(id, status){
    const d = doc(db,'jobs',id);
    await updateDoc(d,{Status:status});
  }

  async function allocateJob(id){
    const to = prompt('Allocate to (employee email or id):');
    if(!to) return;
    const d = doc(db,'jobs',id);
    await updateDoc(d,{AllocatedTo: to, AllocatedBy: user.email});
  }

  return (
    <div className='container'>
      <h1>Dashboard</h1>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>Signed in: {user?.email}</div>
        <div><button onClick={logout}>Logout</button></div>
      </div>

      <UploadExcel onImport={handleImport} />

      <div className='card'>
        <h3>Jobs</h3>
        {jobs.length===0 && <div>No jobs yet</div>}
        {jobs.map(j=>(
          <div key={j.id} className='card'>
            <strong>{j.JobRef || '(no ref)'}</strong> — {j.Importer}<br/>
            Status: <em>{j.Status}</em> | AllocatedTo: {j.AllocatedTo || '—'}<br/>
            <button onClick={()=>allocateJob(j.id)}>Allocate</button>
            <button onClick={()=>updateStatus(j.id,'Processing')} style={{marginLeft:8}}>Set Processing</button>
            <button onClick={()=>updateStatus(j.id,'Query')} style={{marginLeft:8}}>Set Query</button>
            <button onClick={()=>updateStatus(j.id,'Complete')} style={{marginLeft:8}}>Set Complete</button>
            <div style={{marginTop:8}}>QueryDetails: {j.QueryDetails}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
