import { useState, lazy, Suspense, useEffect } from 'react'
import { useLocation, Routes, Route, Navigate, BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components (Regular Load)
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import LoginComponent from './components/LoginComponent'
import Spinner from './components/Spinner';
import { isUserLoggedIn, isAdminUser } from './services/AuthService'

// Lazy Loaded Components
const ListTodoComponent = lazy(() => import('./components/ListTodoComponent'));
const UserComponent = lazy(() => import('./components/UserComponent'));
const AddTodoComponent = lazy(() => import('./components/AddTodoComponent'));
const UpdateTodoComponent = lazy(() => import('./components/UpdateTodoComponent'));
const AddUserComponent = lazy(() => import('./components/AddUserComponent'));
const UpdateUserComponent = lazy(() => import('./components/UpdateUserComponent'));

const ProtectedRoute = ({ children }) => {
    return isUserLoggedIn() ? children : <Navigate to="/login" />;
}

function AppContent() {
    const [selectedTodoId, setSelectedTodoId] = useState(null);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [filterUserId, setFilterUserId] = useState('');
    const [subordinates, setSubordinates] = useState([]);
    const location = useLocation();
    const isAuth = isUserLoggedIn();

    const refreshData = () => setRefreshTrigger(prev => prev + 1);

    return (
        <div className="d-flex flex-column min-vh-100">
            <ToastContainer position="top-center" autoClose={1500} />
            <HeaderComponent key={location.pathname} />

            <div className="container mt-5 mb-5 flex-grow-1">
                <Suspense fallback={<Spinner />}>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/login" element={<LoginComponent />} />
                        <Route path='/' element={isAuth ? <Navigate to="/home" /> : <Navigate to="/login" />} />

                        {/* Protected Todo Route */}
                        <Route path='/home' element={
                            <ProtectedRoute>
                                <ListTodoComponent 
                                    setSelectedTodoId={setSelectedTodoId} 
                                    refreshTrigger={refreshTrigger} 
                                    setFilterUserId={setFilterUserId} 
                                    filterUserId={filterUserId}
                                    setSubordinates={setSubordinates}
                                    subordinates={subordinates}
                                />
                                {/* Modals stay inside the route they belong to */}
                                <AddTodoComponent 
                                    onRefresh={refreshData} 
                                    selectedUserId={filterUserId}
                                    subordinates={subordinates}
                                />
                                <UpdateTodoComponent todoId={selectedTodoId} onRefresh={refreshData} />
                            </ProtectedRoute>
                        } />
                        
                        {/* Protected User Route */}
                        <Route path="/users" element={
                            <ProtectedRoute>
                                <UserComponent 
                                    setSelectedUserId={setSelectedUserId} 
                                    refreshTrigger={refreshTrigger} 
                                />
                                <AddUserComponent onRefresh={refreshData} />
                                <UpdateUserComponent userId={selectedUserId} onRefresh={refreshData} />
                            </ProtectedRoute>
                        } />

                        <Route path="*" element={<Navigate to={isAuth ? "/home" : "/login"} />} />
                    </Routes>
                </Suspense>
            </div>
            <FooterComponent />
        </div>
    );
}

// =Router must wrap useLocation
export default function App() {
    // CHANGE THIS from localStorage to sessionStorage
    const [userSession, setUserSession] = useState(sessionStorage.getItem("authenticatedUser"));

    useEffect(() => {
        const handleAuthChange = () => {
            // CHANGE THIS from localStorage to sessionStorage
            setUserSession(sessionStorage.getItem("authenticatedUser"));
        };

        window.addEventListener('storage', handleAuthChange);
        window.addEventListener('auth-state-change', handleAuthChange);

        return () => {
            window.removeEventListener('storage', handleAuthChange);
            window.removeEventListener('auth-state-change', handleAuthChange);
        };
    }, []);

    return (
        <BrowserRouter>
            <AppContent key={userSession || 'guest'} />
        </BrowserRouter>
    );
}