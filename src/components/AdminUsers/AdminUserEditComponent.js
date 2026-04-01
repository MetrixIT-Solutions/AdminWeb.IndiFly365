/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import Countries from '../../../config/data/Countries.json';
import hashHistory from '../../hashHistory';
import { handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData } from '../../hooks/AddressDependency';
import { PutAdminUserDetailsUpdate, GetAdminUserDataById } from '../../actions/login/adminUser/Action';
import States from '../../../config/data/CountryStates.json';
class AdminUserEditComponent extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      id: props.recordId,
      userData: {},
      fullName: '',
      shortName: '',
      primary: '',
      primaryType: '',
      emailId: '',
      alternateEmail: '',
      mobCc: '+91',
      mobNmumber: '',
      altMobCc: '+91',
      altMobileNumber: '',
      userId: '',
      status: '',
      userType: '',
      userRole: '',
      designation: '',
      dob: '',
      gender: '',
      errorMessage: '',
      isDisable: false,
      password: '',
      showPassword: false,
      confirmPassword: '',
      showConfirmPassword: false,
      country: '',
      countryCode: '',
      pincode: '',
      state: '',
      stateCode: '',
      statesList: [],
      district: '',
      districtCode: '',
      districtsList: [],
      mandal: '',
      mandals: [],
      village: ''
    }
  }

  componentDidMount() {
    this.userEditView();
  };

  userEditView = () => {
    const id = this.props.recordId;
    this.props.GetAdminUserDataById(id, (resObj) => {
      if (resObj.status == '200') {
        const userData = resObj.resData.result;
        const resultData = this.setData(userData);
        this.setLocationData(userData);
        this.setState({ ...resultData });
      }
    });
  }

  setLocationData = async (userData) => {
    const pincode = userData.idSeq.pincode || '';
    const data = await handlePincodeExistsData(pincode, userData.idSeq.desamCode, userData.idSeq.rastrCode, userData.idSeq.jillaCode, userData.idSeq.mandal, userData.idSeq.vuru);
    this.setState({ ...data });
  }

  setData = (resObj) => {
    this.onChangeZip(resObj.idSeq && resObj.idSeq.pincode, resObj.idSeq && resObj.idSeq.desamCode)
    return {
      userData: resObj,
      fullName: resObj.pName,
      shortName: resObj.mName,
      primary: resObj.myPrimary,
      emailId: resObj.emID,
      alternateEmail: resObj.altEmID,
      userId: resObj.refUID,
      mobCc: resObj.mobCc || '+91',
      mobNmumber: resObj.mobNum,
      altMobCc: resObj.altMobCc || '+91',
      altMobileNumber: resObj.altMobNum,
      countryCode: resObj.idSeq && resObj.idSeq.desamCode,
      stateCode: resObj.idSeq && resObj.idSeq.rastrCode,

      primaryType: resObj.mpType,

      dob: resObj.ptRoju,
      gender: resObj.lingam,
      status: resObj.uHoda,
      userType: resObj.uRakam,
      userRole: resObj.uPatra,
      designation: resObj.uStayi,
    }
  }

  countryChange = async (event) => {
    const countryCode = event.target.value;
    const { pincode } = this.state;
    const countryData = countryCode ? Countries.find(data => data.code === countryCode) : {};
    const data1 = States[countryCode] ? States[countryCode] : [];
    if (countryCode && pincode.length) {
      const data = await handlePincodeData(pincode, countryCode);
      const statesList = data.statesList && data.statesList.length > 0 ? data.statesList : [];
      const districtsList = data.districtsList && data.districtsList.length > 0 ? data.districtsList : [];
      const stateCode = data.stateCode ? data.stateCode : ''
      this.setState({ pincode: data.pincode, statesList, countryCode, districtsList, stateCode, errMsg: data.errMsg, country: countryData.label });
    } else {
      this.setState({ statesList: data1 && data1.length > 0 ? data1 : [], countryCode, country: countryData.label, errorMessage: '' });
    }
  }

  onChangeZip = async (e) => {
    const data = await handlePincodeData(e.target.value, this.state.countryCode, this.state.stateCode, this.state.districtCode);
    this.setState({ ...data, errorMessage: '' });
  }

  handleStateChange = async (event) => {
    const data = await handleStateData(event.target.value, this.state.statesList);
    this.setState({ ...data, errorMessage: '' });
  }

  // cityChange = async (event) => {
  //   const data = await handleDistrictData(event.target.value, this.state.districtsList);
  //   this.setState({ ...data, errorMessage: '' })
  // }

  // mandalChange = async (event) => {
  //   const data = await handleMandalData(event.target.value, this.state.mandals);
  //   this.setState({ ...data, errorMessage: '' });
  // }

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }

  handleuserEdit = () => {
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const mobileValid = /^\d{10}$/;
    const { id, fullName, shortName, primaryType, primary, emailId, alternateEmail, mobNmumber, altMobileNumber, userId, status,
      dob, userType, userRole, designation, gender, password, confirmPassword, countryCode, stateCode,  mandal, village } = this.state;
    const mobCc = mobNmumber ? this.state.mobCc : '';
    const altMobCc = altMobileNumber ? this.state.altMobCc : '';
    if (!fullName) {
      this.setState({ errorMessage: 'Full Name is Required' });
    } else if (!shortName) {
      this.setState({ errorMessage: 'Display Name is Required' });
    } else if (!primaryType) {
      this.setState({ errorMessage: 'Primary Type is Required' });
    } else if (primaryType === 'Email' && !emailId) {
      this.setState({ errorMessage: 'Email is Required' });
    } else if (emailId && !emailValid.test(emailId)) {
      this.setState({ errorMessage: 'Invalid Email' });
    } else if (alternateEmail && !emailValid.test(alternateEmail)) {
      this.setState({ errorMessage: 'Invalid Alternate Email' });
    } else if (!userId) {
      this.setState({ errorMessage: 'User ID is Required' });
    } else if (primaryType === 'Mobile' && !mobNmumber) {
      this.setState({ errorMessage: 'Mobile Number is Required' });
    } else if (mobNmumber && !mobileValid.test(mobNmumber)) {
      this.setState({ errorMessage: 'Invalid Mobile Number' });
    } else if (altMobileNumber && !mobileValid.test(altMobileNumber)) {
      this.setState({ errorMessage: 'Invalid Alternate Mobile Number' });
    } else if (!countryCode) {
      this.setState({ errorMessage: 'Country is Required' });
    } else if (!stateCode) {
      this.setState({ errorMessage: 'State is Required' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status is Required' });
    } else if (!userType) {
      this.setState({ errorMessage: 'User Type is Required' });
    } else if (!userRole) {
      this.setState({ errorMessage: 'User Role is Required' });
    } else if (password && password.length < 4) {
      this.setState({ errorMessage: 'Password should be minimum 4 characters' });
    } else {
      this.setState({ isDisable: true });
      const reqObj = {
        fullName, shortName, mobCc, mobNmumber, mobCcNum: mobCc + mobNmumber, altMobCc, altMobileNumber, altMobCcNum: altMobCc + altMobileNumber,
        emailId, alternateEmail, primaryType, primary, userId, status, userType, userRole, designation,
        dob, gender, password, countryCode, stateCode
      };
      this.props.PutAdminUserDetailsUpdate(reqObj, id, (resObj) => {
        if (resObj && resObj.status == '200') {
          hashHistory.push('/adminusers');
        }
        else {
          this.setState({ errorMessage: ' Update failed' });
        }
      });
    }
  }

  render() {
    const { fullName, shortName, primaryType, primary, emailId, alternateEmail, mobCc, mobNmumber, altMobCc, altMobileNumber, userId, status,
      userType, userRole, designation, dob, gender, showPassword, password, showConfirmPassword, confirmPassword, errorMessage, countryCode, stateCode,
      statesList, districtsList, mandals } = this.state;
    return (
      <div className='main-wrapper'>
        <HeaderComponent />
        <SidebarComponent />
        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="row">
              <div className="col-lg-12">
                <nav className='breadcrumb'>
                  <ol class="breadcrumb mb-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/adminusers')} >Users</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Edit User</li>
                  </ol>
                </nav>
                <div className="card card-table">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Update User</h4>
                      </div>
                    </div>
                  </div>
                  <div className="card-body booking_card">
                    <form>
                      <div className="row formtype">
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Full Name<span className='text-danger'>*</span></label>
                            <input className="form-control" type="text" value={fullName} onChange={(e) => this.setState({ fullName: e.target.value, errorMessage: '' })} placeholder='Full Name' />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Display Name<span className='text-danger'>*</span></label>
                            <input className="form-control" type="text" value={shortName} onChange={(e) => this.setState({ shortName: e.target.value, errorMessage: '' })} placeholder='Display Name' />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Primary<span className='text-danger'>*</span></label>
                            <select className='form-control' id="sel2" value={primaryType} onChange={(e) => this.setState({ primaryType: e.target.value, primary: (e.target.value === 'Email' ? emailId : mobCc + mobNmumber), errorMessage: '' })} placeholder='Primary Type' >
                              <option value=''>Select</option>
                              <option value='Email'>Email</option>
                              <option value='Mobile'>Mobile</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Email{primaryType === 'Email' && <span className='text-danger'>*</span>}</label>
                            <input className="form-control" type="text" value={emailId} onChange={(e) => this.setState({ emailId: e.target.value, primary: (primaryType === 'Email' ? e.target.value : primary), errorMessage: '' })} placeholder='Email' maxLength='80' />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Alternate Email</label>
                            <input className="form-control" type="text" value={alternateEmail} onChange={(e) => this.setState({ alternateEmail: e.target.value })} placeholder='Alternate Email' maxLength='80' />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>User ID<span className='text-danger'>*</span></label>
                            <input className="form-control" type="text" value={userId} onChange={(e) => this.setState({ userId: e.target.value, errorMessage: '' })} placeholder='User ID' />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Mobile Number{primaryType === 'Mobile' && <span className='text-danger'>*</span>}</label>
                            <div className="d-flex">
                              <select className="form-control border-left-0" style={{ width: 'auto' }} value={mobCc} onChange={(e) => this.setState({ mobCc: e.target.value })}>
                                {MobCountryCodes.map((mc, i) => <option key={i} value={mc}>{mc}</option>)}
                              </select>
                              <input className="form-control" type="text" value={mobNmumber} onChange={(e) => this.setState({ mobNmumber: e.target.value, primary: (primaryType === 'Mobile' ? mobCc + e.target.value : primary), errorMessage: '' })} onKeyPress={this.handleNumerical} maxLength='10' />
                            </div>
                          </div>
                        </div>

                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Alternate Mobile Number</label>
                            <div className="d-flex">
                              <select className="form-control border-left-0" style={{ width: 'auto' }} value={altMobCc} onChange={(e) => this.setState({ altMobCc: e.target.value })}>
                                {MobCountryCodes.map((mc, i) => <option key={i} value={mc}>{mc}</option>)}
                              </select>
                              <input className="form-control" type="text" value={altMobileNumber} onChange={(e) => this.setState({ altMobileNumber: e.target.value })} onKeyPress={this.handleNumerical} maxLength='10' />

                            </div>
                          </div>
                        </div>

                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Country  <span className='text-danger'>*</span></label>
                            <div className="d-flex">
                              <select className='form-control' value={countryCode} onChange={this.countryChange}>
                                <option value=''>Select Country</option>
                                {Countries.map((val, i) => <option key={val.code} value={val.code}>{val.label}</option>)}
                              </select>
                            </div>
                          </div>
                        </div>
                        {/* <div className="col-md-4">
                          <div className="form-group">
                            <label className='form-label'>Zip / Pincode  <span className="text-danger">*</span></label>
                            <input type='text' className='form-control' maxLength='6' placeholder='Zip / Pincode' value={pincode}  onChange={this.onChangeZip} />
                          </div>
                        </div> */}
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>State  <span className='text-danger'>*</span></label>
                            <div className="d-flex">
                              <select className='form-control' value={stateCode} onChange={this.handleStateChange}>
                                <option value=''>Select State</option>
                                {statesList.map((item, i) =>
                                  <option key={i} value={item.stateCode}>{item.state ? item.state : item.label}</option>
                                )}
                              </select>
                            </div>
                          </div>
                        </div>
                        {/* <div className="col-md-4">
                          <div className="form-group">
                            <label>City  <span className='text-danger'>*</span></label>
                            <div className="d-flex">
                              <select className='form-control' value={districtCode} onChange={this.cityChange}>
                                <option value=''>Select District</option>
                                {districtsList.map((item, i) =>
                                  <option key={i} value={item.value}>{item.label}</option>
                                )}
                              </select>
                            </div>
                          </div>
                        </div> */}

                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Status <span className='text-danger'>*</span></label>
                            <select className='form-control' value={status} onChange={(e) => this.setState({ status: e.target.value, errorMessage: '' })} placeholder='Status' >
                              <option value=''>Select</option>
                              <option value='Active'>Active</option>
                              <option value='Inactive'>Inactive</option>
                              <option value='Hold'>Hold</option>
                              <option value='Blocked'>Blocked</option>
                            </select>
                          </div>
                        </div>

                        <div className="col-md-4">
                          <div className="form-group">
                            <label>User Type <span className='text-danger'>*</span></label>
                            <select className='form-control' value={userType} onChange={(e) => this.setState({ userType: e.target.value, errorMessage: '' })} placeholder='User Type' disabled={this.state.userType == 'App Owner' ? true : false}  >
                              <option value=''>Select</option>
                              {userType == 'App Owner' ? <option value='App Owner'>App Owner</option> :
                                <> <option value='Accounting'>Accounting</option><option value='Support'>Support</option><option value='Management'>Management</option></>
                              }
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>User Role <span className='text-danger'>*</span></label>
                            <select className='form-control' value={userRole} onChange={(e) => this.setState({ userRole: e.target.value, errorMessage: '' })} placeholder='User Role' disabled={this.state.userRole == 'Super Admin' ? true : false} >
                              <option value=''>Select</option>
                              {userRole == 'Super Admin' ? <option value='Super Admin'>Super Admin</option>
                                :
                                <><option value='Admin'>Admin</option><option value='Manager'>Manager</option><option value='Lead'>Lead</option><option value='Executive'>Executive</option></>
                              }
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Designation</label>
                            <input type="text" className="form-control" id="usr1" value={designation} onChange={(e) => this.setState({ designation: e.target.value })} placeholder='Designation' />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Date of Birth</label>
                            <input type='date' className='form-control' value={dob} onChange={(e) => this.setState({ dob: e.target.value })} placeholder='Date of Birth' max={moment().format('YYYY-MM-DD')} />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label>Gender</label>
                            <select className='form-control' value={gender} onChange={(e) => this.setState({ gender: e.target.value })} placeholder='Gender' >
                              <option value=''>Select</option>
                              <option value='Male'>Male</option>
                              <option value='Female'>Female</option>
                            </select>
                          </div>
                        </div>
                        <div className='col-4'>
                          <div className='form-group' style={{ position: 'relative' }}>
                            <label className='form-label'> Password </label>
                            <input type={!showPassword ? 'password' : 'text'} className='form-control' placeholder='Password' maxLength='20' value={password} autoComplete='off' onChange={(e) => this.setState({ password: e.target.value })} />
                            <span onClick={() => this.setState({ showPassword })}>
                              {showPassword ?
                                <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} /> :
                                <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} />
                              }
                            </span>
                          </div>
                        </div>
                        {/* <div className='col-4'>
                          <div className='form-group' style={{ position: 'relative' }}>
                            <label className='form-label'> Confirm Password </label>
                            <input type={!showConfirmPassword ? 'password' : 'text'} className='form-control' placeholder='Confirm Password' maxLength='20' value={confirmPassword} autoComplete='off' onChange={(e) => this.setState({ confirmPassword: e.target.value })} />
                            <span onClick={() => this.setState({ showConfirmPassword: !showConfirmPassword })}>
                              {showConfirmPassword ?
                                <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} /> :
                                <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} />
                              }
                            </span>
                          </div>
                        </div> */}
                      </div>
                      <div className='col-sm-12 text-center'>
                        <p className='text-danger'>{errorMessage}</p>
                        <button className='btn btn-primary' type='button' onClick={this.handleuserEdit}>Update</button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    )
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PutAdminUserDetailsUpdate: (reqBody, recordId, callback) => dispatch(PutAdminUserDetailsUpdate(reqBody, recordId, callback)),
  GetAdminUserDataById: (id, cb) => dispatch(GetAdminUserDataById(id, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(AdminUserEditComponent);