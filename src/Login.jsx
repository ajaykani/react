import React from 'react';
import './Login.css';
const Login = () => {
    return (
        <div>
            <div className="box">
                <div className="head">
                    <h2>Login Page</h2>
                </div>
                <div className="field">
                    <input type="text" placeholder='Enter UserName'id='e'/>
                </div>
                <div className="field">
                    <input type="password" placeholder='Enter Password' id='p'/>
                </div>
                <div className="field">
                    <input type="checkbox" placeholder='Enter UserName'/>
                    <label>Showpassword</label>
                </div>
                <div className="field">
                    <button type='submit'>Login</button>
                </div>
                <div className="field">
                    <a href="/create">Create Account?</a>
                </div>
            </div>
        </div>
    );
};

export default Login;