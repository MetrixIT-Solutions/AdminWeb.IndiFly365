/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
// import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import Countries from '../../../config/data/Countries.json';
import hashHistory from '../../hashHistory';
// import { handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData } from '../../hooks/AddressDependency';
import { PutAdminCustomerDetailsUpdate, GetAdminCustomerDataById } from '../../actions/login/adminCustomer/Action';
// import ITServe from '../../../config/data/ITServe.json';
import md5 from 'md5';
// import { size } from 'lodash';
class AdminCustomerEditComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      id: props.recordId,
      uploadImage: '',
      fullName: '',
      shortName: '',
      primary: '',
      primaryType: '',
      emailId: '',
      customerType: '',
      mobCc: '+91',
      mobNmumber: '',
      country: '',
      countryName: '',
      countryCode: '',
      stateCode: '',
      userId: '',
      status: '',

      type: false,
      dob: '',
      gender: '',
      password: '',
      showPassword: false,
      confirmPassword: '',
      showConfirmPassword: false,
      errorMessage: '',
      dp: '',
      oldEid: 0,
      eid: 0,
      disable: true,
      show: 'No',
      discount: '',
      popUp: false,
      pnName: ''
    }
  }

  componentDidMount = () => {
    this.userEditView();
  };

  userEditView = () => {
    const id = this.props.recordId;
    this.props.GetAdminCustomerDataById(id, (resObj) => {
      if (resObj.status == '200') {
        const userData = resObj.resData.result;
        const pnName = userData.pName;
        const resultData = this.setData(userData);
        this.setState({ ...resultData, pnName });
      }
    });
  }

  setData = (resObj) => {
    const dis = resObj.discp ? ((1 - resObj.discp).toFixed(2) * 100) : '';
    const dp = dis.toString();

    return {
      userData: resObj,
      customerType: resObj.userType,
      fullName: resObj.fName,
      shortName: resObj.lName,
      emailId: resObj.emID,
      userId: resObj.refUID,
      mobCc: resObj.mobCc || '+91',
      mobNmumber: resObj.mobNum,
      countryCode: resObj.desamCode,
      country: resObj.desamCode,
      countryName: resObj.desam,

      dob: resObj.ptRoju,
      gender: resObj.lingam,
      status: resObj.uHoda,
      oldEid: resObj.uec,
      disable: resObj.userType !== 'Agent',
      show: resObj.showAll ? 'Yes' : 'No',
      dp
    }
  }

  countryChange = async(event) => {
    const countryCode = event.target.value;
    const countryData = countryCode ? Countries.find(data => data.sCode === countryCode ) : {};
    if(countryCode){
      this.setState({country : countryCode, countryName: countryData.value, countryCode});
    }

  }

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }

  handleDiscount = (value) => {
    const dscVal = value > 100 ? value.slice(0, 2) : (value == 100 ? value.slice(0, 3) : value.slice(0, 5));
    return dscVal
  }

  // handleverifyID = () => {
  //   if (!this.state.itServiceMemId) {
  //     this.setState({ errorMessage: 'Enter itServiceMemId' })
  //   } else {
  //     ITServe.some(item => item == this.state.itServiceMemId) ? this.setState({ isITServe: true, errorMessage: '' }) : this.setState({ errorMessage: 'itServiceMemId is not valid' });
  //   }
  // }

  handleEmailChange = (emailId) => {
    const vEm = emailId.length > 2 && emailId?.slice(0, 2);
    const vE1 = emailId.length > 1 && emailId?.slice(0, 1);
    const eid = /^a[a-mA-M]$/, eid1 = /^a[n-zN-Z0-9]$/, eid2 = /^b[b-mB-M]$/, eid3 = /^b[n-zN-Z0-9]$/,
      eid10 = /^j[a-mA-M]$/, eid11 = /^j[n-zN-Z0-90-9]$/, eid12 = /^k[a-mA-M]$/, eid13 = /^k[n-zN-Z0-9]$/, eid15 = /^m[a-mA-M]$/, eid16 = /^m[n-zN-Z0-9]$/, eid17 = /^n[a-oA-O0-9]$/,
      eid20 = /^s[a-mA-M]$/, eid21 = /^s[n-zN-Z0-9]$/

    if (vEm && eid.test(vEm)) {
      return 0 
    } else if (vEm && eid1.test(vEm)) {
      return 1 
    } else if (vEm && eid2.test(vEm)) {
      return 2 
    } else if (vEm && eid3.test(vEm)) {
      return 3 
    } else if (vE1 == 'c') {
      return 4 
    } else if (vE1 == 'd') {
      return 5 
    } else if (vE1 == 'e') {
      return 6 
    } else if (vE1 == 'f') {
      return 7 
    } else if (vE1 == 'g') {
      return 8 
    } else if (vE1 == 'h') {
      return 9 
    } else if (vEm && eid10.test(vEm)) {
      return 10
    } else if (vEm && eid11.test(vEm)) {
      return 11
    } else if (vEm && eid12.test(vEm)) {
      return 12
    } else if (vEm && eid13.test(vEm)) {
      return 13
    } else if (vE1 == 'l') {
      return 14
    } else if (vEm && eid15.test(vEm)) {
      return 15
    } else if (vEm && eid16.test(vEm)) {
      return 16
    } else if (vEm && eid17.test(vEm)) {
      return 17
    } else if (vE1 == 'p') {
      return 18
    } else if (vE1 == 'r') {
      return 19
    } else if (vEm && eid20.test(vEm)) {
      return 20
    } else if (vEm && eid21.test(vEm)) {
      return 21
    } else if (vE1 == 't') {
      return 22
    } else if (vE1 == 'w') {
      return 23
    } else if (vE1 === 'i' || vE1 === 'q' || vE1 === 'v' || vE1 === 'z' || vE1 === 'x') {
      return 24
    } else {
      return 25
    }
  }

  handleuserEdit = () => {
    const { id, customerType, fullName, shortName, emailId, mobNmumber, userId, status,
      dob, gender, country, countryCode, dp, oldEid, show } = this.state;

    const len = emailId && emailId.length - 4;
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const email = emailId.slice(len, emailId.length);
    const mobileValid = /^\d{10}$/;

    if (!customerType) {
      this.setState({ errorMessage: 'Customer Type is Required' });
    } else if (!fullName) {
      this.setState({ errorMessage: 'First Name is Required' });
    } else if (!shortName) {
      this.setState({ errorMessage: 'Last Name is Required' });
    } else if (!customerType === 'Student' && emailId && !emailValid.test(emailId)) {
      this.setState({ errorMessage: 'Invalid Email' });
    } else if (customerType === 'Student' && emailId && email !== '.edu') {
      this.setState({ errorMessage: 'Email Should Contain edu' });
    } else if (!emailId) {
      this.setState({ errorMessage: ' Email is Required ' });
    } else if (emailId && !emailValid.test(emailId)) {
      this.setState({ errorMessage: 'Invalid  Email' });
    } else if (!userId) {
      this.setState({ errorMessage: 'User ID is Required' });
    } else if (mobNmumber && !mobileValid.test(mobNmumber)) {
      this.setState({ errorMessage: 'Invalid Mobile Number' });
    }  else if (customerType != 'IT Serve' && !mobNmumber) {
      this.setState({ errorMessage: 'Mobile Number is Required' });
    } else if (!country) {
      this.setState({ errorMessage: 'Country is Required' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status is Required' });
    }  else if (this.state.password && this.state.password.length < 6) {
      this.setState({ errorMessage: 'Password should be minimum 6 characters' });
    } else {
      this.setState({popUp: true});
    }
  }

  onChangeCustomer = (e) => {
    const customerType = e.target.value;
    const dispable1 = customerType == 'Regular' || 'Student' ? this.setState({show : 'No'}) :'';
    const dsp1 = customerType == 'IT Serve' ?  this.setState({show : 'Yes'}) : '';
    const disable = customerType !== 'Agent' || dispable1 || dsp1;
    const dp = customerType == 'Regular' || customerType == 'IT Serve' ? (this.state.discount.type == 'Regular' || this.state.discount.type == 'IT Serve') ?  this.state.discount.value : '15' : customerType == 'Student' ?  this.state.discount.type == 'Student' ?  this.state.discount.value :  '25' : customerType == 'Agent' ? this.state.discount.type == 'Agent' ?  this.state.discount.value : '32' : '';
    this.setState({customerType, disable, dp});
  }

  handleCustomerUpdate = () => {
    const { id, customerType, fullName, shortName, emailId, mobNmumber, userId, status,
      dob, gender, country, countryCode, dp, oldEid, show } = this.state;
      const mobCc = mobNmumber ? this.state.mobCc : '';

      this.setState({ isDisable: true });
      const eid = this.handleEmailChange(emailId);
      const password = md5(this.state.password)
      const reqObj = {
        customerType, fullName, shortName, mobCc, mobNmumber, mobCcNum: mobCc + mobNmumber,
        emailId, userId, status, country: this.state.countryName, countryCode, dp, 
        dob, gender, password, eid, oldEid, show
      };

      this.props.PutAdminCustomerDetailsUpdate(reqObj, id, (resObj) => {
        if (resObj && resObj.status == '200') {
          hashHistory.push('/admincustomer');
        }
        else {
          this.setState({ errorMessage: ' Update failed' });
        }
      });
  }

  closeModal = () => {
    this.setState({popUp: false});
  }

  render() {

		const { customerType, fullName, shortName, emailId, mobCc, mobNmumber, userId, status, mandals,
			dob, gender, showPassword, password, errorMessage, country, countryCode, dp, show , disable, discount, popUp} = this.state;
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
                    <li class="breadcrumb-item" ><a onClick={()=> hashHistory.push('/admincustomer')} >Customers</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Update Customers</li>
                  </ol>
                </nav>
                <div className="card card-table">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Update Customer</h4>
                      </div>
                    </div>
                  </div>
                  <div className='card-body booking_card'>
                    <div className="row formtype">
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Customer Type <span className='text-danger'>*</span></label>
                          <select className='form-control' value={customerType} onChange={this.onChangeCustomer} placeholder='Customer Type' >
                            <option value=''>Select</option>
                            {this.props.recordId && <option value='IT Serve'>IT Serve</option>}
                            <option value='Agent'>Agent</option>
                            <option value='Regular'>Regular</option>
                            <option value='Student'>Student</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-group">
                          <label>First Name <span className='text-danger'>*</span></label>
                          <input className="form-control" type="text" value={fullName} onChange={(e) => this.setState({ fullName: e.target.value, errorMessage: '' })} placeholder='First Name' />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Last Name<span className='text-danger'>*</span></label>
                          <input className="form-control" type="text" value={shortName} onChange={(e) => this.setState({ shortName: e.target.value, errorMessage: '' })} placeholder='Last Name' />
                        </div>
                      </div>


                      {/* {customerType == 'IT Serve Member'?
                        <div className='col-4'>
                          <div className='mb-3 error-placeholder'>
                            <label> IT-Serve MemberId <span className='text-danger'>*</span></label>
                            <input className="form-control" type="text" value={itServiceMemId} onChange={(e) => this.setState({ itServiceMemId: e.target.value, isITServe: false, errorMessage: '' })} placeholder=' IT-Serve MemberId ' />
                            <div>{!isITServe ? <a className='itverify' onClick={this.handleverifyID}>{itServiceMemId ? 'Update':'Verify'}</a> : <a className='itverified' disabled><i className="fa-regular fa-circle-check" style={{ fontSize: '16px' }}></i> </a>}</div>
                          </div>
                        </div>
                        : null} */}
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Email<span className='text-danger'>*</span></label>
                          <input className="form-control" type="text" value={emailId} onChange={(e) => this.setState({ emailId: e.target.value, errorMessage: '' })} placeholder='Email' maxLength='80' />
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
                          <label>Discount Percentage</label>
                          <input className="form-control" type="text" value={this.handleDiscount(dp)} onChange={(e) => this.setState({dp: e.target.value, errorMessage: '', discount: {type: this.state.customerType, value: e.target.value }})}  placeholder='Discount Percentage' maxLength='80' onKeyPress={this.handleNumerical} />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Show All Content?</label>
                          <select className='form-control' value={show} onChange={(e) => this.setState({ show: e.target.value, errorMessage: '' })} placeholder='Show' disabled={disable}>
                            <option value='No'>No</option>
                            <option value='Yes'>Yes</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Country  <span className='text-danger'>*</span></label>
                          <div className="d-flex">
                            <select className='form-control' value={country} onChange={this.countryChange}>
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
                            <select className='form-control' value={countryCode} onChange={this.countryChange} disabled>
                              <option value=''>Select CountryCode</option>
                              {Countries.length > 0 && Countries.map((val, i) => <option key={val.sCode} value={val.sCode}>{val.sCode}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Mobile Number{customerType == 'IT Serve' ? '' : <span className='text-danger'>*</span>}</label>
                          <div className="d-flex">
                            <select className="form-control " style={{ width: 'auto' }} value={mobCc} onChange={(e) => this.setState({ mobCc: e.target.value })}>
                              {Countries.length > 0 && Countries.map((val, i) => <option key={val.code} value={val.mobCC}>{val.mobCC}</option>)}
                            </select>
                            <input className="form-control" type="text" value={mobNmumber} onChange={(e) => this.setState({ mobNmumber: e.target.value })} onKeyPress={this.handleNumerical} maxLength='10' />
                          </div>
                        </div>
                      </div>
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
                    </div>
                    <div className='col-sm-12 text-center'>
                      <p className='text-danger'>{errorMessage}</p>
                      <button className='btn btn-primary' type='button' onClick={this.handleuserEdit}>Update Customer</button>
                    </div>
                  </div>
                </div>
							</div>
						</div>

            <Modal show={popUp}>
              <Modal.Body>
                <div className='text-right' onClick={this.closeModal} style={{ justifyContent: 'flex-center' }}>
                  <a onClick={this.openModal}><span><i className='fas fa-times' /></span></a>
                </div>
                <h4>Update User</h4>
                <div className='form-group'>
                  <label className='form-control-label'>FullName : {this.state.fullName} | {this.state.mobNmumber}</label>
                </div>                
                <div className='form-group'>
                <h6><label>Customer Type : <span><strong  className='font-weight-600' style ={{color: 'red', fontSize: 20}} >{this.state.customerType}</strong> </span></label></h6>
                </div>
                <div className='form-group'>
                <h6><label className='form-control-label'> Discount Percentage : <span><strong className='font-weight-600' style={{color: 'red', fontSize: 20}}  >{this.state.dp}%</strong> </span></label></h6>
                </div>
              </Modal.Body>
              <Modal.Footer>
              <Button className='btn btn-danger' onClick={this.closeModal}>No</Button>
                <Button className='btn btn-primary mr-2' onClick={this.handleCustomerUpdate}>Yes</Button>
              </Modal.Footer>
            </Modal>
					</div>
				</div>
			</div>
		);
	}
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PutAdminCustomerDetailsUpdate: (reqBody, recordId, callback) => dispatch(PutAdminCustomerDetailsUpdate(reqBody, recordId, callback)),
  GetAdminCustomerDataById: (id, cb) => dispatch(GetAdminCustomerDataById(id, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(AdminCustomerEditComponent);