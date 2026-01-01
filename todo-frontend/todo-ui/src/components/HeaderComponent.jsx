import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { isUserLoggedIn, logout, isAdminUser, isManagerUser } from '../services/AuthService';



const HeaderComponent = () => {

  const isAuth = isUserLoggedIn();
  const isAdmin = isAdminUser();
  const isManager = isManagerUser();
  const navigator = useNavigate();

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <NavLink className="navbar-brand fs-3 fw-bold" to={isAuth ? "/home" : "/login"}>
            TODO<span className="text-primary">List</span>
          </NavLink>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              {isAuth && (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/home">Home</NavLink>
                  </li>
                  {/* Both Admin and Manager can see Users */}
                  {(isAdmin || isManager) && (
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/users">Users</NavLink>
                    </li>
                  )}
                </>
              )}
            </ul>

            <ul className="navbar-nav ms-auto">
              {!isAuth ? (
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">Login</NavLink>
                </li>
              ) : (
                <li className="nav-item">
                  <button className="nav-link btn btn-link" onClick={() => { logout(); navigator('/login'); }}>
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default HeaderComponent