import React from 'react';
import './Create.css';
const Create = () => {
    return (
        <div>
            <div className="main">
                <div className="head">
                    <h2>Sign-Up Page</h2>
                </div>
                <div className="field">
                    <input type="text" placeholder='Enter Name'id='e'/>
                </div>
                <div className="field">
                    <input type="text" placeholder='Enter UserName'id='e'/>
                </div>
                <div className="field">
                    <input type="password" placeholder='Enter Password' id='p'/>
                </div>
                <div className="field">
                    <input type="text" placeholder='Enter Mobile' id='p'/>
                </div>
                <div className="field">
                    <button type='submit'>Create Account</button>
                </div>
                <div className="field">
                    <a href="/">Login Account?</a>
                </div>
            </div>
        </div>
    );
};

export default Create;