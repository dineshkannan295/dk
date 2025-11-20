
import { useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/router';

export default function Home(){
  const [email,setEmail]=useState('');
  const [pass,setPass]=useState('');
  const [isSignup,setIsSignup]=useState(false);
  const [role,setRole]=useState('declarant');
  const router = useRouter();

  useEffect(()=>{ },[]);

  async function handleSignup(e){
    e.preventDefault();
    const userCred = await createUserWithEmailAndPassword(auth,email,pass);
    // save role in users collection
    await setDoc(doc(db,'users',userCred.user.uid),{email,role,createdAt:new Date()});
    router.push('/dashboard');
  }

  async function handleLogin(e){
    e.preventDefault();
    await signInWithEmailAndPassword(auth,email,pass);
    router.push('/dashboard');
  }

  return (
    <div className='container'>
      <h1>Job Tracker — Login / Signup</h1>
      <div className='card'>
        <label>Email</label><br/>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='you@example.com'/><br/><br/>
        <label>Password</label><br/>
        <input type='password' value={pass} onChange={e=>setPass(e.target.value)} placeholder='password'/><br/><br/>
        <label>Role (for demo only)</label><br/>
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value='admin'>Admin</option>
          <option value='manager'>Manager</option>
          <option value='allocator'>Allocator</option>
          <option value='declarant'>Declarant</option>
        </select><br/><br/>
        {isSignup ? (
          <div>
            <button onClick={handleSignup}>Create account</button>
            <button onClick={()=>setIsSignup(false)} style={{marginLeft:8}}>Have account? Login</button>
          </div>
        ) : (
          <div>
            <button onClick={handleLogin}>Login</button>
            <button onClick={()=>setIsSignup(true)} style={{marginLeft:8}}>Create account</button>
          </div>
        )}
      </div>
      <p>After login you'll be redirected to dashboard where you can import Excel and manage jobs.</p>
    </div>
  )
}
