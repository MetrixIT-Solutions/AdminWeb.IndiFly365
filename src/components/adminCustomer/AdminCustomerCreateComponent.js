/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import hashHistory from '../../hashHistory';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import moment from 'moment';
import Countries from '../../../config/data/Countries.json';

class AdminCustomerCreateComponent extends React.Component {
  render() {

    const { customerType, fullName, shortName, emailId, mobCc, mobNmumber, userId, status, mandals,
      dob, gender, showPassword, password, errorMessage, country, countryCode, dp, disable, show } = this.props.state;
    const { handleNumerical, countryChange, handleUserCreate, setStateData, handleverifyID, handleEmailChange, handleDiscount, onChangeCustomer } = this.props;
    return (
      <div>
        <HeaderComponent />

        <SidebarComponent />

        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="row">
              <div className="col-lg-12">
                <nav className='--bs-breadcrumb-divider breadcrumb  mb-0 ps-0' >
                  <ol class="breadcrumb mb-0 ps-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item" ><a onClick={()=> hashHistory.push('/admincustomer')}>Customers</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Create Customer</li>
                  </ol>
                </nav>
                <div className="card card-table">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Customer Creation</h4>
                      </div>
                    </div>
                  </div>
                  <div className='card-body booking_card'>
                    <div className="row ">
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Customer Type <span className='text-danger'>*</span></label>
                          <select className='form-control' value={customerType} onChange={onChangeCustomer} placeholder='Customer Type' >
                            <option value=''>Select</option>
                            <option value='Agent'>Agent</option>
                            <option value='Regular'>Regular</option>
                            <option value='Student'>Student</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-group">
                          <label>First Name <span className='text-danger'>*</span></label>
                          <input className="form-control" type="text" value={fullName} onChange={(e) => setStateData({ fullName: e.target.value, errorMessage: '' })} placeholder='First Name' />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Last Name<span className='text-danger'>*</span></label>
                          <input className="form-control" type="text" value={shortName} onChange={(e) => setStateData({ shortName: e.target.value, errorMessage: '' })} placeholder='Last Name' />
                        </div>
                      </div>

                      {/* {customerType == 'IT Serve Member'?
                        <div className='col-4'>
                          <div className='mb-3 error-placeholder'>
                            <label> IT-Serve MemberId <span className='text-danger'>*</span></label>
                            <input className="form-control" type="text" value={itServiceMemId} onChange={(e) => setStateData({ itServiceMemId: e.target.value, isITServe: false, errorMessage: '' })} placeholder=' IT-Serve MemberId ' />
                            <div>{!isITServe ? <a className='itverify' onClick={handleverifyID}>Verify</a> : <a className='itverified' disabled><i className="fa-regular fa-circle-check" style={{ fontSize: '16px' }}></i> </a>}</div>
                          </div>
                        </div>
                        : null} */}

                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Email<span className='text-danger'>*</span></label>
                          <input className="form-control" type="text" value={emailId} onChange={handleEmailChange} placeholder='Email' maxLength='80' />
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
                          <label>Discount Percentage<span className='text-danger'>*</span></label>
                          <input className="form-control" type="text" value={handleDiscount(dp)} onChange={(e) => setStateData({ dp: e.target.value, errMsg: ' ' })} placeholder='Discount Percentage' maxLength='80' onKeyPress={handleNumerical} />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Show All Content?</label>
                          <select className='form-control' value={show} onChange={(e) => setStateData({ show: e.target.value, errorMessage: '' })} placeholder='Show' disabled={disable}>
                            <option value='No'>No</option>
                            <option value='Yes'>Yes</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Country  <span className='text-danger'>*</span></label>
                          <div className="d-flex">
                            <select className='form-control' value={countryCode} onChange={countryChange}>
                              <option value=''>Select Country</option>
                              {Countries.length > 0 && Countries.map((val, i) => <option key={val.sCode} value={val.sCode}>{val.label}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-group">
                          <label>CountryCode  <span className='text-danger'>*</span></label>
                          <div className="d-flex">
                            <select className='form-control' value={country} onChange={countryChange} disabled>
                              <option value=''>Select CountryCode</option>
                              {Countries.length > 0 && Countries.map((val, i) => <option key={val.sCode} value={val.sCode}>{val.sCode}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Mobile Number<span className='text-danger'>*</span></label>
                          <div className="d-flex">
                            <select className="form-control" style={{ width: 'auto' }} value={mobCc} onChange={(e) => setStateData({ mobCc: e.target.value })}>
                              {Countries.length > 0 && Countries.map((val, i) => <option key={val.code} value={val.mobCC}>{val.mobCC}</option>)}
                            </select>
                            <input className="form-control" type="text" value={mobNmumber} onChange={(e) => setStateData({ mobNmumber: e.target.value })} onKeyPress={handleNumerical} maxLength='10' />
                          </div>
                        </div>
                      </div>
                      {/* <div className="col-md-4">
                        <div className="form-group">
                          <label>Student Email</label>
                          <input className="form-control" type="email" value={studentEmail} onChange={(e) => setStateData({ studentEmail: e.target.value })} placeholder='Student Email' maxLength='80' />
                        </div>
                      </div> */}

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
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Profile Image</label>
                          <div className="custom-file mb-3">
                            <input type='file' className='form-control' placeholder='Choose file' onChange={(e) => setStateData({ uploadImage: e.target.files[0] })} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='col-sm-12 text-center'>
                      <p className='text-danger'>{errorMessage}</p>
                      <button className='btn btn-primary' type='button' onClick={handleUserCreate}>Create Customer</button>
                    </div>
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


export default AdminCustomerCreateComponent;