/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */


import React from 'react';
import { connect } from 'react-redux';
import localForage from '../../../hooks/localForage';
import hashHistory from '../../../hashHistory';
import { PostUserForgotPassword, PostUserOtpVerification } from '../../../actions/login/LoginActions';

const numericRegex = /^[0-9]{1}$/;
class ForgotPasswordComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      usrID: '',
      errMsg: '',
      isOtp: false,
      otp: '',
      errMsg: '',
      onesPlace: '',
      twosPlace: '',
      threesPlace: '',
      foursPlace: '',
      fifthPlace: '',
      sixthPlace: '',
      seconds: 60,
      minutes: 0,
      timerValue: false,
      isDisable: false
    }
  }
  setUserId = (event) => this.setState({ usrID: event.target.value, errMsg: '' });

  sendOtp = () => {
    const { usrID } = this.state;
    if (!usrID) {
      this.setState({ errMsg: 'Email is required' });
    } else {
      const reqPayload = { usrID };
      this.props.PostUserForgotPassword(reqPayload, (resObj) => {
        if (resObj.status === '201') {
          this.setState({ isOtp: true });
          this.otpTimer();
        } else {
          this.setState({ errMsg: 'Login Failed' });
        }
      });
    }
  }

  loginSubmit = async (event) => {
    const { onesPlace, twosPlace, threesPlace, foursPlace, fifthPlace, sixthPlace } = this.state;
    const otp = onesPlace + twosPlace + threesPlace + foursPlace + fifthPlace + sixthPlace;
    if (!otp) {
      this.setState({ errMsg: 'Otp is required' });
      this.otpTimer();
    } else {
      const reqPayload = { otp };
      this.props.PostUserOtpVerification(reqPayload, async (resObj) => {
        if (resObj.status === '202') {
          await localForage.setItem('resId', resObj.resData.resId);
          hashHistory.push('/reset/password');
        } else {
          this.setState({ errMsg: 'Otp verification Failed' });
        }
      });
    }
    event.preventDefault();
  }

  otpTimer = () => {
    const interval = setInterval(() => {
      if (this.state.seconds > 0) {
        this.setState({ seconds: this.state.seconds - 1, timerValue: true })
      }
      if (this.state.seconds === 0) {
        if (this.state.minutes === 0) {
          clearInterval(interval);
          this.setState({ timerValue: false })
        } else {
          this.setState({ minutes: this.state.minutes - 1, seconds: 59 })
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }
  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }
  handleOnesPlace = (e) => {
    const text = e.target.value;
    if (numericRegex.test(text) || !text) {
      this.setState({ onesPlace: text, errorMsg: '' });
      text.trim().length == 1 && this.secondTextInput.focus();
    }
  }
  handleTwosPlace = (e) => {
    const text = e.target.value;
    if (numericRegex.test(text) || !text) {
      this.setState({ twosPlace: text, errorMsg: '' });
      text.trim().length == 1 && this.thirdTextInput.focus();
    }
  }
  handleThreesPlace = (e) => {
    const text = e.target.value;
    if (numericRegex.test(text) || !text) {
      this.setState({ threesPlace: text, errorMsg: '' });
      text.trim().length == 1 && this.fourthTextInput.focus();
    }
  }
  handleFoursPlace = (e) => {
    const text = e.target.value;
    if (numericRegex.test(text) || !text) {
      this.setState({ foursPlace: text, errorMsg: '' });
      text.trim().length == 1 && this.fifthTextInput.focus();
    }
  }
  handleFifthPlace = (e) => {
    const text = e.target.value;
    if (numericRegex.test(text) || !text) {
      this.setState({ fifthPlace: text, errorMsg: '' });
      text.trim().length == 1 && this.sixthTextInput.focus();
    }
  }
  handleSixthPlace = (e) => {
    const text = e.target.value;
    if (numericRegex.test(text) || !text) {
      this.setState({ sixthPlace: text, errorMsg: '' });
      text.trim().length == 1 && this.verifyButtonInput.focus();
    }
  }
  handleOnesBackSpace = (event) => {
    if (event.key === 'Backspace') {
      this.firstTextInput.focus();
    }
  }
  handleTwosBackSpace = (event) => {
    if (event.key === 'Backspace') {
      this.state.twosPlace.length == 0 && this.firstTextInput.focus();
    }
  }
  handleThreesBackSpace = (event) => {
    if (event.key === 'Backspace') {
      this.state.threesPlace.length == 0 && this.secondTextInput.focus();
    }
  }
  handleFoursBackSpace = (event) => {
    if (event.key === 'Backspace') {
      this.state.foursPlace.length == 0 && this.thirdTextInput.focus();
    }
  }
  handleFifthBackSpace = (event) => {
    if (event.key === 'Backspace') {
      this.state.fifthPlace.length == 0 && this.fourthTextInput.focus();
    }
  }
  handleSixthBackSpace = (event) => {
    if (event.key === 'Backspace') {
      this.state.sixthPlace.length == 0 && this.fifthTextInput.focus();
    }
  }
  resendOTP = () => {
    this.setState({ timerValue: true, seconds: 30, minutes: 0 })
    this.sendOtp()
  }
  render() {
    const { usrID, errMsg, isOtp, otp, seconds, minutes, timerValue, isDisable, onesPlace, twosPlace, threesPlace, foursPlace, fifthPlace, sixthPlace } = this.state;
    return (
      <div className='main d-flex justify-content-center w-100'>
        <main className='content d-flex p-0'>
          <div className='container d-flex flex-column'>
            <div className='row h-100'>
              <div className='col-sm-10 col-md-8 col-lg-6 mx-auto d-table h-100'>
                <div className='d-table-cell align-middle'>
                  <div className='text-center mt-4'>
                    <h1 className='h2'>Welcome to Admin @IndiFly365</h1>
                    <p className='lead'>
                      Sign in to your account to continue
                    </p>
                  </div>
                  {isOtp === false ? <div className='card'>
                    <div className='card-body'>
                      <div className='m-sm-4'>
                        <form>
                          <div className='form-group mb-3'>
                            <label className='form-label' htmlFor='userid'>Email</label>
                            <input className='form-control form-control-lg' id='userid' type='text' value={usrID} onChange={this.setUserId} placeholder='Enter Email' />
                          </div>
                          <div className='text-center'>
                            {errMsg && <div className='mb-2'>
                              <label className='text-danger' htmlFor=''>{errMsg}</label>
                            </div>}
                            <button type='button' className='btn btn-lg btn-primary' onClick={this.sendOtp}>Send Otp</button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                    :

                    <div className='card-body'>
                      <div className='m-sm-4'>
                        <form>
                          {/* -------------------------- */}
                          <div className='col-sm-12 col-12'>
                            <div className='card border-0 '>
                              <div className='card-header'>
                                <h1 className='title mb-3' align='center'> OTP </h1>
                                <p className='mb-0' align='center'>Verify OTP</p>
                              </div>
                              <div className='card-body'>
                                <div className='row justify-content-center'>
                                  <div className='col-2'>
                                    <div className='mb-3'>
                                      <input autoFocus type='text' className='form-control' id='exampleFormControlInput1' value={onesPlace} ref={(input) => { this.firstTextInput = input; }} onChange={this.handleOnesPlace} onKeyDown={this.handleOnesBackSpace} />
                                    </div>
                                  </div>
                                  <div className='col-2'>
                                    <div className='mb-3'>
                                      <input type='text' className='form-control' id='exampleFormControlInput1' value={twosPlace} ref={(input) => { this.secondTextInput = input; }} onChange={this.handleTwosPlace} onKeyDown={this.handleTwosBackSpace} />
                                    </div>
                                  </div>
                                  <div className='col-2'>
                                    <div className='mb-3'>
                                      <input type='text' className='form-control' id='exampleFormControlInput1' value={threesPlace} ref={(input) => { this.thirdTextInput = input; }} onChange={this.handleThreesPlace} onKeyDown={this.handleThreesBackSpace} />
                                    </div>
                                  </div>
                                  <div className='col-2'>
                                    <div className='mb-3'>
                                      <input type='text' className='form-control' id='exampleFormControlInput1' value={foursPlace} ref={(input) => { this.fourthTextInput = input; }} onChange={this.handleFoursPlace} onKeyDown={this.handleFoursBackSpace} />
                                    </div>
                                  </div>
                                  <div className='col-2'>
                                    <div className='mb-3'>
                                      <input type='text' className='form-control' id='exampleFormControlInput1' value={fifthPlace} ref={(input) => { this.fifthTextInput = input; }} onChange={this.handleFifthPlace} onKeyDown={this.handleFifthBackSpace} />
                                    </div>
                                  </div>
                                  <div className='col-2'>
                                    <div className='mb-3'>
                                      <input type='text' className='form-control' id='exampleFormControlInput1' value={sixthPlace} ref={(input) => { this.sixthTextInput = input; }} onChange={this.handleSixthPlace} onKeyDown={this.handleSixthBackSpace} />
                                    </div>
                                  </div>
                                </div>
                                {/* <div style={{ textAlign: 'center', color: 'red' }}>{errorMsg}</div> */}
                              </div>
                              <div className="countdown-text d-flex justify-content-between mb-2">
                                {seconds > 0 || minutes > 0 || timerValue ? (
                                  <p>
                                    Time Remaining: {minutes < 10 ? `0${minutes}` : minutes}:
                                    {seconds < 10 ? `0${seconds}` : seconds}
                                  </p>
                                ) : (
                                  <p>Didn't recieve code?</p>
                                )}
                                <button className='btn btn-danger' type='button' disabled={seconds > 0 || minutes > 0 && timerValue} onClick={this.resendOTP}>
                                  Resend OTP
                                </button>
                              </div>
                              <p className='text-danger'>{this.state.errMsg}</p>
                              <div className='card-footer'>
                                <button disabled={isDisable} type='button' ref={(input) => { this.verifyButtonInput = input; }} className='btn btn-success px-4 w-100' onClick={this.loginSubmit}>Verify OTP</button>
                              </div>
                            </div>
                          </div>
                          {/* -------------------------- */}
                        </form>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostUserForgotPassword: (body, cb) => dispatch(PostUserForgotPassword(body, cb)),
  PostUserOtpVerification: (body, cb) => dispatch(PostUserOtpVerification(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(ForgotPasswordComponent);

