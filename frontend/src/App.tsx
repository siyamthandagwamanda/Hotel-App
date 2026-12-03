import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { EntryPage } from './pages/EntryPage';
import { HotelDetailPage } from './pages/HotelDetailPage'
import { AuthPage } from './pages/AuthPage'
import { BookingPage } from './pages/BookingPage'
import { TripsPage } from './pages/TripsPage'
import { AdminPage } from './pages/AdminPage'
import { ProfilePage } from './pages/ProfilePage'
import { RequireAuth } from './components/shared/RequireAuth'
import { useAppDispatch, useAppSelector } from './hooks/storeHooks'
import { loadFavouriteIds } from './slices/favouriteSlice'

export function App(){
  const dispatch = useAppDispatch();

  const signedIn = useAppSelector((state) => state.auth.user !== null && state.auth.user.role === 'guest');
  const isAdmin = useAppSelector((state) => state.auth.user !== null && state.auth.user.role === 'admin');
  const location = useLocation();


  useEffect(() => {
    if (signedIn) {
      dispatch(loadFavouriteIds());
    }
  }, [dispatch, signedIn]);


  if (isAdmin && !location.pathname.startsWith('/admin')) {
    return <Navigate to="/admin" replace />;
  }

  return(
    <Routes>
      <Route path="/" element={ <EntryPage /> }/>
      <Route path="/search" element={ <Navigate to="/" replace /> }/>
      <Route path="/hotels/:id" element={ <HotelDetailPage/> } />
      <Route path="/signin" element={ <AuthPage key="signin" mode="signin" /> } />
      <Route path="/register" element={ <AuthPage key="register" mode="register" /> } />
      <Route path="/admin/signin" element={ <AuthPage key="admin" mode="admin" /> } />
      <Route path="/admin" element={ <RequireAuth role="admin"><AdminPage /></RequireAuth> } />
      <Route path="/profile" element={ <RequireAuth><ProfilePage /></RequireAuth> } />
      <Route path="/trips" element={ <RequireAuth><TripsPage /></RequireAuth> } />
      <Route path="/bookings/:reference" element={ <RequireAuth><BookingPage /></RequireAuth> } />
    </Routes>
  )
}

export default App;