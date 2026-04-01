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
import { PutAdminSprtTcktLifecycleList } from '../../actions/login/support/SupportActions';

import States from '../../../config/data/CountryStates.json'
class SupportTcktViewComponent extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      sTicket: props.id,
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
      village: '',
      supportTcktData: {},
      supportTcktLCData: []
    }
  }

  componentDidMount() {
    this.supportTcktLc();
  };

  supportTcktLc = () => {
    const pLoad = { sTicket: this.props.id };
    this.props.PutAdminSprtTcktLifecycleList(pLoad, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ supportTcktData: resObj.resData.result?.supportTicketData, supportTcktLCData: resObj.resData.result?.supportTicketLCList });
      } else {
        this.setState({ supportTcktData: {}, supportTcktLCData: [] });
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
      districtCode: resObj.idSeq && resObj.idSeq.jillaCode,
      pincode: resObj.idSeq && resObj.idSeq.pincode,
      mandal: resObj.idSeq && resObj.idSeq.mandal,
      village: resObj.idSeq && resObj.idSeq.vuru,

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
      dob, userType, userRole, designation, gender, password, confirmPassword, pincode, countryCode, stateCode, districtCode, mandal, village } = this.state;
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
    } else if (!districtCode) {
      this.setState({ errorMessage: 'City is Required' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status is Required' });
    } else if (!userType) {
      this.setState({ errorMessage: 'User Type is Required' });
    } else if (!userRole) {
      this.setState({ errorMessage: 'User Role is Required' });
    } else if (password && password.length < 4) {
      this.setState({ errorMessage: 'Password should be minimum 4 characters' });
    }
    else {
      this.setState({ isDisable: true });
      const reqObj = {
        fullName, shortName, mobCc, mobNmumber, mobCcNum: mobCc + mobNmumber, altMobCc, altMobileNumber, altMobCcNum: altMobCc + altMobileNumber,
        emailId, alternateEmail, primaryType, primary, userId, status, userType, userRole, designation,
        dob, gender, password, pincode, mandal, village,

        countryCode, stateCode, districtCode,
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
    const { supportTcktData, supportTcktLCData } = this.state;
    return (
      <div>
        <HeaderComponent />

        <SidebarComponent />


        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="page-header">
              <div className="row align-items-center">
                <div className="col">
                  <h3 className="page-title mt-5">Support Ticket View</h3>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <form>
                  <div className="row formtype">
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>First Name</label>
                        <input className="form-control" type="text" value={supportTcktData?.fName} disabled placeholder='Full Name' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Last Name</label>
                        <input className="form-control" type="text" value={supportTcktData?.lName} disabled placeholder='Display Name' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Mobile #</label>
                        <input className="form-control" type="text" value={supportTcktData?.uMobCcNum} disabled placeholder='Display Name' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Email</label>
                        <input className="form-control" type="text" value={supportTcktData?.uEmID} disabled placeholder='Email' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Ticket Type</label>
                        <input className="form-control" type="text" value={supportTcktData?.sType} disabled placeholder='Ticket Type' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Support Ticket</label>
                        <input className="form-control" type="text" value={supportTcktData?.sTicket} disabled placeholder='Support Ticket' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Support Contact Person</label>
                        <input className="form-control" type="text" value={supportTcktData?.scName} disabled placeholder='Support Contact Person' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Support Mobile #</label>
                        <input className="form-control" type="text" value={supportTcktData?.scMobCcNum} disabled onChange={(e) => this.setState({ shortName: e.target.value, errorMessage: '' })} placeholder='Display Name' />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label>Support Email</label>
                        <input className="form-control" type="text" value={supportTcktData?.scEmID} disabled onChange={(e) => this.setState({ emailId: e.target.value, primary: (primaryType === 'Email' ? e.target.value : primary), errorMessage: '' })} placeholder='Email' maxLength='80' />
                      </div>
                    </div>
                  </div>
                  <div className="row align-items-center">
                    <div className="col-12">
                      <p className="page-title mt-3">Support Ticket LifeCycle</p>
                      <hr className='mt-2 mb-3' />
                      <div className='table-responsive'>
                        <table className='table'>
                          <thead>
                            <tr>
                              <th scope='col'>support Type</th>
                              <th scope='col'>Name</th>
                              <th scope='col'>Contact Number</th>
                              <th scope='col'>Contact Email</th>
                              <th scope='col'>Message</th>
                              <th scope='col'>Status</th>
                              <th scope='col'>Created At</th>
                            </tr>
                          </thead>
                          {supportTcktLCData && supportTcktLCData.length > 0 ? <tbody>
                            {supportTcktLCData && supportTcktLCData.map((sObj, i) => {
                              return (
                                <tr key={i}>
                                  <td>{sObj.sType}</td>
                                  <td>{sObj.scName}</td>
                                  <td>{sObj.scMobNum}</td>
                                  <td>{sObj.scEmID}</td>
                                  <td>{sObj.sMsg}</td>
                                  <td>{sObj.hoda}</td>
                                  <td className="table-action"> {sObj.uDtStr} </td>
                                </tr>
                              );
                            })}
                          </tbody> : <div className='text-center'> No Data</div>}
                        </table>
                        <div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className='col-sm-12 text-center'>
              <button className='btn btn-danger' type='button' onClick={() => hashHistory.push('/support')}>Back</button>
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
  GetAdminUserDataById: (id, cb) => dispatch(GetAdminUserDataById(id, cb)),
  PutAdminSprtTcktLifecycleList: (id, cb) => dispatch(PutAdminSprtTcktLifecycleList(id, cb))

});

export default connect(mapStateToProps, mapDistachToProps)(SupportTcktViewComponent);