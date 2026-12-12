import { useEffect, useState } from 'react';
import './App.css'
import { supabase } from './supabaseClient';
import { fetchSession } from './hooks/session';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Root from './rootElems/Root';
import LandingPage from './pages/LandingPage';
import LogIn from './pages/LogIn';
import SignUp from './pages/SignUp';
import { SessionContext } from './sessionContext';
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import DMsPage from './pages/DMsPage';
import DM from './pages/DM';
import ProfilePage from './pages/ProfilePage';
import SelfProfile from './pages/SelfProfile';
import AddPost from './pages/AddPost';

const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  {
    element: <Root />,
    children: [
      { path: "home", element: <Home /> },
      { path: "search", element: <SearchPage /> },
      { path: "dms", element: <DMsPage /> },
      { path: "dms/:friendId", element: <DM /> },
      {
        path: '/u/:username',
        element: <ProfilePage />,
      },
      { path: "profile", element: <SelfProfile /> },
      { path: "addPost", element: <AddPost />}
    ]
  },

  { path: "login", element: <LogIn /> },
  { path: "signup", element: <SignUp /> },
])

function App() {
  const [session, setSession] = useState("start");
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    fetchSession(setSession);

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div>
      <SessionContext.Provider value={session}>
        <RouterProvider router={router} />
      </SessionContext.Provider>
    </div>
  )
}

export default App
