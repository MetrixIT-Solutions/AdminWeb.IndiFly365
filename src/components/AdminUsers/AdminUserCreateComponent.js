/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import moment from 'moment';
import hashHistory from '../../hashHistory';
import Countries from '../../../config/data/Countries.json';

class AdminUserCreateComponent extends React.Component {
  render() {

    const { fullName, shortName, primaryType, primary, emailId, alternateEmail, mobCc, mobNmumber, altMobCc, altMobileNumber, userId, status, mandals,
      userType, userRole, designation, dob, gender, showPassword, password, showConfirmPassword, confirmPassword, errorMessage, countryCode, stateCode,
      districtCode, statesList, districtsList, villagesList, pincode, mandal, village } = this.props.state;
    const { handleNumerical, countryChange, onChangeZip, handleStateChange, cityChange, mandalChange, handleUserCreate, setStateData, onChangeState, onChangeDistict } = this.props;
    return (
      <div className='main-wrapper'>
        <HeaderComponent />
        <SidebarComponent />
        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="row">
              <div className="col-lg-12">
                <nav className='breadcrumb' >
                  <ol class="breadcrumb mb-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/adminusers')} >Users</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Create User</li>
                  </ol>
                </nav>
                <div className="card card-table ">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left">User Creation</h4>
                      </div>
                    </div>
                  </div>
                  <div className="card-body booking_card">
                  <form>
                  <div className="row">
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Full Name<span className='text-danger'>*</span></label>
                        <input className="form-control" type="text" value={fullName} onChange={(e) => setStateData({ fullName: e.target.value, errorMessage: '' })} placeholder='Full Name' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Display Name<span className='text-danger'>*</span></label>
                        <input className="form-control" type="text" value={shortName} onChange={(e) => setStateData({ shortName: e.target.value, errorMessage: '' })} placeholder='Display Name' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Primary<span className='text-danger'>*</span></label>
                        <select className='form-control' id="sel2" value={primaryType} onChange={(e) => setStateData({ primaryType: e.target.value, primary: (e.target.value === 'Email' ? emailId : mobCc + mobNmumber), errorMessage: '' })} placeholder='Primary Type' >
                          <option value=''>Select</option>
                          <option value='Email'>Email</option>
                          <option value='Mobile'>Mobile</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Email{primaryType === 'Email' && <span className='text-danger'>*</span>}</label>
                        <input className="form-control" type="text" value={emailId} onChange={(e) => setStateData({ emailId: e.target.value, primary: (primaryType === 'Email' ? e.target.value : primary), errorMessage: '' })} placeholder='Email' maxLength='80' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Alternate Email</label>
                        <input className="form-control" type="text" value={alternateEmail} onChange={(e) => setStateData({ alternateEmail: e.target.value })} placeholder='Alternate Email' maxLength='80' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>User ID<span className='text-danger'>*</span></label>
                        <input className="form-control" type="text" value={userId} onChange={(e) => setStateData({ userId: e.target.value, errorMessage: '' })} placeholder='User ID' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Mobile Number{primaryType === 'Mobile' && <span className='text-danger'>*</span>}</label>
                        <div className="d-flex">
                          <select className="form-control border-left-0" style={{ width: 'auto' }} value={mobCc} onChange={(e) => setStateData({ mobCc: e.target.value })}>
                            {MobCountryCodes.map((mc, i) => <option key={i} value={mc}>{mc}</option>)}
                          </select>
                          <input className="form-control" type="text" value={mobNmumber} onChange={(e) => setStateData({ mobNmumber: e.target.value, primary: (primaryType === 'Mobile' ? mobCc + e.target.value : primary), errorMessage: '' })} onKeyPress={handleNumerical} maxLength='10' />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Alternate Mobile Number</label>
                        <div className="d-flex">
                          <select className="form-control border-left-0" style={{ width: 'auto' }} value={altMobCc} onChange={(e) => setStateData({ altMobCc: e.target.value })}>
                            {MobCountryCodes.map((mc, i) => <option key={i} value={mc}>{mc}</option>)}
                          </select>
                          <input className="form-control" type="text" value={altMobileNumber} onChange={(e) => setStateData({ altMobileNumber: e.target.value })} onKeyPress={handleNumerical} maxLength='10' />

                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Country  <span className='text-danger'>*</span></label>
                        <div className="d-flex">
                          <select className='form-control' value={countryCode} onChange={countryChange}>
                            <option value=''>Select Country</option>
                            {Countries.length > 0 && Countries.map((val, i) => <option key={val.code} value={val.code}>{val.label}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>State  <span className='text-danger'>*</span></label>
                        <div className="d-flex">
                          <select className='form-control' value={stateCode} onChange={pincode ? handleStateChange : onChangeState}>
                            <option value=''>Select State</option>
                            {statesList.length > 0 && statesList.map((item, i) =>
                              <option key={i} value={item.stateCode}>{item.state ? item.state : item.label}</option>
                            )}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Status <span className='text-danger'>*</span></label>
                        <select className='form-control' value={status} onChange={(e) => setStateData({ status: e.target.value, errorMessage: '' })} placeholder='Status' >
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
                        <select className='form-control' value={userType} onChange={(e) => setStateData({ userType: e.target.value, errorMessage: '' })} placeholder='User Type' >
                          <option value=''>Select</option>
                          <option value='Accounting'>Accounting</option>
                          <option value='Support'>Support</option>
                          <option value='Management'>Management</option>
                          {/* <option value='Vendor Onboarding'>Vendor Onboarding</option> */}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>User Role <span className='text-danger'>*</span></label>
                        <select className='form-control' value={userRole} onChange={(e) => setStateData({ userRole: e.target.value, errorMessage: '' })} placeholder='User Role' >
                          <option value=''>Select</option>
                          <option value='Admin'>Admin</option>
                          <option value='Manager'>Manager</option>
                          <option value='Lead'>Lead</option>
                          <option value='Executive'>Executive</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Designation</label>
                        <input type="text" className="form-control" id="usr1" value={designation} onChange={(e) => setStateData({ designation: e.target.value })} placeholder='Designation' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Date of Birth</label>
                        <input type='date' className='form-control' value={dob} onChange={(e) => setStateData({ dob: e.target.value })} placeholder='Date of Birth' max={moment().format('YYYY-MM-DD')} />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Gender</label>
                        <select className='form-control' value={gender} onChange={(e) => setStateData({ gender: e.target.value })} placeholder='Gender' >
                          <option value=''>Select</option>
                          <option value='Male'>Male</option>
                          <option value='Female'>Female</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group" style={{ position: 'relative' }}>
                        <label>Password <span className='text-danger'>*</span></label>
                        <input type={!showPassword ? 'password' : 'text'} className='form-control' placeholder='Password' maxLength='20' value={password} autoComplete='off' onChange={(e) => setStateData({ password: e.target.value, errorMessage: '' })} />
                        <span onClick={() => setStateData({ showPassword: !showPassword })}>
                          {showPassword ?
                            <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} /> :
                            <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} />
                          }
                        </span>
                      </div>
                    </div>
                    {/* <div className="col-md-4">
                      <div className="form-group" style={{ position: 'relative' }}>
                        <label>Confirm Password <span className='text-danger'>*</span></label>
                        <input type={!showConfirmPassword ? 'password' : 'text'} className='form-control' placeholder='Confirm Password' maxLength='20' value={confirmPassword} autoComplete='off' onChange={(e) => setStateData({ confirmPassword: e.target.value, errorMessage: '' })} />
                        <span onClick={() => setStateData({ showConfirmPassword: !showConfirmPassword })}>
                          {showConfirmPassword ?
                            <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} /> :
                            <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 43, zIndex: 9 }} />
                          }
                        </span>
                      </div>
                    </div> */}
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>File Upload</label>
                        <div className="custom-file mb-3">
                          <input type='file' className='form-control' placeholder='Choose file' onChange={(e) => setStateData({ uploadImage: e.target.files[0] })} />
                        </div>
                      </div>
                    </div>

                  </div>
                  <div className='row'>
                    <div className='col-sm-12 text-center'>
                      <p className='text-danger'>{errorMessage}</p>
                      <button className='btn btn-primary' type='button' onClick={handleUserCreate}>Create User</button>
                    </div>
                  </div>
                </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

}


export default AdminUserCreateComponent;