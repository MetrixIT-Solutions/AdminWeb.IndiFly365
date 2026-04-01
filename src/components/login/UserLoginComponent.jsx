/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import { Component } from 'react';
import logo from '../../assets/img/logo_indiFly365.png';
import './login.css';

class UserLoginComponent extends Component {
  render() {
    const { usrID, password, showPswd, errMsg } = this.props.state;
    const { setUserId, setPassword, handleShowPassword, loginSubmit, forgotPasswordClick } = this.props;
    return (
      <main>
        <div className='main-wrapper login-body'>
          <div className='login-wrapper'>
            <div className='container'>
              <div className='loginbox'>
                <div className='login-left'>
                  <img className='img-fluid' src={logo} alt='Logo' />
                </div>
                <div className='login-right'>
                  <div className='login-right-wrap'>
                    <h1>Login</h1>
                    <p className='account-subtitle'>To Access Dashboard</p>

                    <form>
                      <div className='form-group'>
                        <input className='form-control' type='text' id='userid' value={usrID} onChange={setUserId} placeholder='Email' />
                      </div>
                      <div className='form-group'>
                        <input className='form-control' id='password' type={!showPswd ? 'password' : 'text'} value={password} onChange={setPassword} maxLength={20} placeholder='Password' />
                        <span className='pswd-icon'>
                          {!showPswd ? <i onClick={handleShowPassword} className='fa fa-eye-slash' ></i> : <i onClick={handleShowPassword} className='fa fa-eye' ></i>}
                        </span>
                      </div>
                      <div className='form-group'>
                        <div className='text-center'>
                          {errMsg && <div className='mb-2'>
                            <label className='text-danger' htmlFor=''>{errMsg}</label>
                          </div>}
                          <button className='btn btn-primary btn-block' type='button' onClick={loginSubmit}>Login</button>
                        </div>
                      </div>
                    </form>

                    <div className='text-center forgotpass'>
                      <a onClick={forgotPasswordClick}>Forgot Password?</a>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }
}

export default UserLoginComponent;
