import './index.css'
import { useState, useEffect } from 'react';

import Auth from './Auth'
import Account from './Account';
import { supabase } from './supabaseClien';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    //ดึง session ปัจจุบัน 
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
    };

    getSession();

    // auth state
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // cleanup subscription เมื่อ component ถูก unmount
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <>     
      <div className='container' style={{ padding: '50px 0 100px 0'}}>
        {!session ? (<Auth />) : ( <Account key={session.user.id} session={session} /> )}
      </div>
    </>
  )
}

export default App;
