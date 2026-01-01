import React, { useState } from 'react'
import { registerAPICall } from '../services/AuthService'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const RegisterComponent = () => {

    const [ firstName, setFirstName ] = useState('')
    const [ lastName, setLastName ] = useState('')
    const [ email, setEmail ] = useState('')
    const [ username, setUsername ] = useState('')
    const [ password, setPassword ] = useState('')

    const navigator = useNavigate();

    function handleRegistrationForm(e) {
        e.preventDefault();

        const register = { firstName, lastName, email, username, password }

        console.log(register);

        registerAPICall(register).then((response) => {
            // Redirect
            toast.success("Registration Successful! Redirecting...");
            // Clear form
            setFirstName('');
            setLastName('');
            setUsername('');
            setEmail('');
            setPassword('');
            
            console.log(response.data);
            // Delay so message can be read
            setTimeout(() => { 
                navigator('/login');
            }, 2000)
        }).catch(error => {
            toast.error("Registration failed. Please try again.");
            console.error(error);
        })
    }
    

  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-7 offset-md-3'>
                <div className='card'>
                    <div className='card-header'>
                        <h2 className='text-center'>User Registration Form</h2>
                    </div>
                    <div className='card-body'>
                        <form>
                            <div className='row mb-3'>
                                <label className='col-md-3 control-label'>First Name </label>
                                <div className='col-md-9'>
                                    <input
                                        type='text'
                                        name='first-name'
                                        className='form-control'
                                        placeholder='Enter first name'
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    >
                                    </input>
                                </div>
                            </div>
                            <div className='row mb-3'>
                                <label className='col-md-3 control-label'>Last Name </label>
                                <div className='col-md-9'>
                                    <input
                                        type='text'
                                        name='last-name'
                                        className='form-control'
                                        placeholder='Enter last name'
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    >
                                    </input>
                                </div>
                            </div>
                            <div className='row mb-3'>
                                <label className='col-md-3 control-label'>Username </label>
                                <div className='col-md-9'>
                                    <input
                                        type='text'
                                        name='username'
                                        className='form-control'
                                        placeholder='Enter username'
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    >
                                    </input>
                                </div>
                            </div>
                            <div className='row mb-3'>
                                <label className='col-md-3 control-label'>Email </label>
                                <div className='col-md-9'>
                                    <input
                                        type='text'
                                        name='email'
                                        className='form-control'
                                        placeholder='Enter Email'
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    >
                                    </input>
                                </div>
                            </div>
                            <div className='row mb-3'>
                                <label className='col-md-3 control-label'>Password </label>
                                <div className='col-md-9'>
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
                                    onClick={(e) => handleRegistrationForm(e)}>
                                    Submit
                                </button>
                                <div className='mt-3'>
                                    <span>Already registered?</span>
                                    <Link to='/login' className='text-primary'>Login here</Link>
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

export default RegisterComponent