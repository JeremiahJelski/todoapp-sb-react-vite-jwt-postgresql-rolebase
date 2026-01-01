import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginAPICall, saveLoggedInUser, storeToken } from '../services/AuthService';
import { toast } from 'react-toastify'


const LoginComponent = () => {

  const [ username, setUsername ] = useState('');
  const [ password, setPassword ] = useState('');

  const navigator = useNavigate();


  async function handleLoginForm(e) {
    e.preventDefault();
    try {
      const response = await loginAPICall(username, password);
      console.log(response.data);
      const token = 'Bearer ' +response.data.accessToken;
      const role = response.data.role;
      storeToken(token);
      saveLoggedInUser(username, role);
      toast.success("Welcome back! Login successful.")
      navigator('/home');
    } catch(error) {
      console.error(error);
      const message = error.response?.data?.message || "Invalid username or password";
      toast.error(message);
    }
  }

return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3'>
                <div className='card'>
                    <div className='card-header'>
                        <h2 className='text-center'>User Login</h2>
                    </div>
                    <div className='card-body'>
                        <form>
                            <div className='row mb-3'>
                                <label className='col-md-3 control-label'>Username</label>
                                <div className='col-md-7'>
                                    <input
                                        type='text'
                                        name='first-name'
                                        className='form-control'
                                        placeholder='Enter username or email'
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    >
                                    </input>
                                </div>
                            </div>
                            <div className='row mb-3'>
                                <label className='col-md-3 control-label'>Password </label>
                                <div className='col-md-7'>
                                    <input
                                        type='password'
                                        name='password'
                                        className='form-control'
                                        placeholder='Enter password'
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    >
                                    </input>
                                </div>
                            </div>
                            <div className='form-group mb-3'>
                                <button 
                                    className='btn btn-primary' 
                                    onClick={(e) => handleLoginForm(e)}>
                                    Login
                                </button>
                                <div className='mt-3'>
                                    <span>Don't have an account? </span>
                                    <Link to='/register' className='text-primary'>Register here</Link>
                                </div>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    </div>
  )
}
export default LoginComponent