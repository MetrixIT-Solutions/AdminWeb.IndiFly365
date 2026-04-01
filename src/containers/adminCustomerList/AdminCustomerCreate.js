/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import md5 from "md5";
import Countries from '../../../config/data/Countries.json';
import States from '../../../config/data/CountryStates.json'
import config from '../../../config/apis.json';
import localForage from '../../hooks/localForage';
import hashHistory from '../../hashHistory';
import AdminCustomerCreateComponent from '../../components/adminCustomer/AdminCustomerCreateComponent';
import { handlePincodeData, handleStateData, handleDistrictData, handleMandalData } from '../../hooks/AddressDependency';
import StateDistricts from '../../../config/data/StateDistricts.json';
import ITServe from '../../../config/data/ITServe.json';

class AdminCustomerCreate extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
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
      state: '',
      districtCode: '',
      district: '',
      statesList: [],
      districtsList: [],
      pincode: '',
      mandal: '',
      mandals: [],
      villagesList: [],
      village: '',
      userId: '',
      status: '',
      eid: '',
      itServiceMemId: '',
      isItServeID: false,
      isITServe: false,
      type: false,
      dob: '',
      gender: '',
      password: '',
      showPassword: false,
      confirmPassword: '',
      showConfirmPassword: false,
      disable: true,
      errorMessage: '',
      show: 'No',
      dp: ''
    }
  }

  setStateData = (data) => this.setState({ ...data });

  countryChange = async (event) => {
    const countryCode = event.target.value;
    const { pincode } = this.state;
    const data1 = States[countryCode] ? States[countryCode] : [];
    const countryData = countryCode ? Countries.find(data => data.sCode === countryCode) : {};
    if (countryCode && pincode.length) {
      const data = await handlePincodeData(pincode, countryCode);
      const statesList = data.statesList && data.statesList.length > 0 ? data.statesList : [];
      const districtsList = data.districtsList && data.districtsList.length > 0 ? data.districtsList : [];
      const stateCode = data.stateCode ? data.stateCode : ''
      this.setState({ pincode: data.pincode, statesList, countryCode, districtsList, stateCode, errMsg: data.errMsg, countryName: countryData.label, mobCc: countryData.mobCC, country: countryData.sCode });
    } else {
      this.setState({ statesList: data1 && data1.length > 0 ? data1 : [], countryCode, countryName: countryData.label, errorMessage: '', mobCc: countryData.mobCC, country: countryData.sCode });
    }
  }

  countryCodeChange = (e) => {
    this.setState({ country: e.target.value, errorMessage: '' });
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

  onChangeState = async (event) => {
    const data1 = StateDistricts[event.target.value];
    this.setState({ stateCode: event.target.value, districtsList: data1 && data1.length > 0 ? data1 : [], errorMessage: '' });
  }

  handleMemberID = (e) => {
    this.setState({ type: !this.state.type, isITServe: !this.state.isITServe, errorMessage: '', itServiceMemId: '' })
  }

  handleverifyID = () => {
    if (!this.state.itServiceMemId) {
      this.setState({ errorMessage: 'Enter itServiceMemId' })
    } else {
      ITServe.some(item => item == this.state.itServiceMemId) ? this.setState({ isITServe: true, errorMessage: '' }) : this.setState({ errorMessage: 'itServiceMemId is not valid' });
    }
  }

  handleDiscount = (value) => {
    const dscVal = value > 100 ? value.slice(0,2) : (value == 100 ? value.slice(0,3) :  value.slice(0, 5));
    return dscVal
   }

  handleEmailChange = (e) => {
    const emailId = e.target.value;
    const vEm = emailId.length > 2 && emailId?.slice(0, 2);
    const vE1 = emailId.length > 1 && emailId?.slice(0, 1);
    const eid = /^a[a-mA-M]$/, eid1 = /^a[n-zN-Z0-9]$/, eid2 = /^b[b-mB-M]$/, eid3 = /^b[n-zN-Z0-9]$/,
      eid10 = /^j[a-mA-M]$/, eid11 = /^j[n-zN-Z0-90-9]$/, eid12 = /^k[a-mA-M]$/, eid13 = /^k[n-zN-Z0-9]$/, eid15 = /^m[a-mA-M]$/, eid16 = /^m[n-zN-Z0-9]$/, eid17 = /^n[a-oA-O0-9]$/,
      eid20 = /^s[a-mA-M]$/, eid21 = /^s[n-zN-Z0-9]$/

    if (vEm && eid.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 0 })
    } else if (vEm && eid1.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 1 })
    } else if (vEm && eid2.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 2 })
    } else if (vEm && eid3.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 3 })
    } else if (vE1 == 'c') {
      this.setState({ emailId, errorMessage: '', eid: 4 })
    } else if (vE1 == 'd') {
      this.setState({ emailId, errorMessage: '', eid: 5 })
    } else if (vE1 == 'e') {
      this.setState({ emailId, errorMessage: '', eid: 6 })
    } else if (vE1 == 'f') {
      this.setState({ emailId, errorMessage: '', eid: 7 })
    } else if (vE1 == 'g') {
      this.setState({ emailId, errorMessage: '', eid: 8 })
    } else if (vE1 == 'h') {
      this.setState({ emailId, errorMessage: '', eid: 9 })
    } else if (vEm && eid10.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 10 })
    } else if (vEm && eid11.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 11 })
    } else if (vEm && eid12.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 12 })
    } else if (vEm && eid13.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 13 })
    } else if (vE1 == 'l') {
      this.setState({ emailId, errorMessage: '', eid: 14 })
    } else if (vEm && eid15.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 15 })
    } else if (vEm && eid16.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 16 })
    } else if (vEm && eid17.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 17 })
    } else if (vE1 == 'p') {
      this.setState({ emailId, errorMessage: '', eid: 18 })
    } else if (vE1 == 'r') {
      this.setState({ emailId, errorMessage: '', eid: 19 })
    } else if (vEm && eid20.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 20 })
    } else if (vEm && eid21.test(vEm)) {
      this.setState({ emailId, errorMessage: '', eid: 21 })
    } else if (vE1 == 't') {
      this.setState({ emailId, errorMessage: '', eid: 22 })
    } else if (vE1 == 'w') {
      this.setState({ emailId, errorMessage: '', eid: 23 })
    } else if (vE1 === 'i' || vE1 === 'q' || vE1 === 'v' || vE1 === 'z' || vE1 === 'x') {
      this.setState({ emailId, errorMessage: '', eid: 24 })
    } else {
      this.setState({ emailId, errorMessage: '', eid: 25 })
    }
  }

  handleUserCreate = async () => {
    const { customerType, fullName, shortName, emailId, mobNmumber, userId, status,
      dob, gender, country, countryCode, stateCode, eid, dp, show } = this.state;

    const len = emailId && emailId.length - 4;
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const email = emailId.slice(len, emailId.length);
    const mobileValid = /^\d{10}$/;
    const mobCc = mobNmumber ? this.state.mobCc : '';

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
    } else if (!dp) {
      this.setState({ errorMessage: 'Discount Percentage is Required' });
    } else if (mobNmumber && !mobileValid.test(mobNmumber)) {
      this.setState({ errorMessage: 'Invalid Mobile Number' });
    } else if (!mobNmumber) {
      this.setState({ errorMessage: 'Mobile Number is Required' });
    } else if (!countryCode) {
      this.setState({ errorMessage: 'Country is Required' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status is Required' });
    } else if (!this.state.password) {
      this.setState({ errorMessage: 'password is Required' });
    } else if (this.state.password.length < 6) {
      this.setState({ errorMessage: 'Password should be minimum 6 characters' });
    }
    else {
      const password = md5(this.state.password);
      const reqObj = {
        customerType, fullName, shortName, mobCc, mobNmumber, mobCcNum: mobCc + mobNmumber,
        emailId, userId, status, country: this.state.countryName, countryCode, stateCode,
        dob, gender, password, eid, dp, show
      };
      let data = new FormData();
      data.append('userData', JSON.stringify(reqObj));
      data.append('profileImage', this.state.uploadImage);
      const accToken = await localForage.getItem('accesstoken');
      const infadatoken = accToken.value;
      const headers = { headers: { infadatoken } };
      axios.post(config.caadPostAdminCustomerCreateAPI, data, headers)
        .then(async (res) => {
          if (res.status == '200') {
            await localForage.setItem('accesstoken', res.headers.infadatoken);
            hashHistory.push('/admincustomer');
          } else {
            this.setState({ isDisable: false, errorMessage: 'Customer creation failed' });
          }
        }
        ).catch((err) => {
          this.setState({ isDisable: false, errorMessage: 'Customer creation failed' });
        });
    }
  }

  onChangeCustomer = (e) => {
    const customerType = e.target.value;
    const dispable1 = customerType == 'Regular' || 'Student' ? this.setState({show : 'No'}) : '';
    const disable = customerType !== 'Agent' || dispable1
    const dp = customerType == 'Regular' ? '15' : customerType == 'Student' ? '25' : customerType == 'Agent' ? '32' : '' 
    this.setState({customerType, disable, dp});
  }
  render() {
    return <AdminCustomerCreateComponent state={this.state} handleNumerical={this.handleNumerical}
      countryChange={this.countryChange} countryCodeChange={this.countryCodeChange} handleStateChange={this.handleStateChange}
      onChangeState={this.onChangeState} handleUserCreate={this.handleUserCreate} setStateData={this.setStateData} handleverifyID={this.handleverifyID}
      handleMemberID={this.handleMemberID} handleEmailChange = {this.handleEmailChange} handleDiscount= {this.handleDiscount} onChangeCustomer={this.onChangeCustomer}
    />; 
  }

}
const mapStateToProps = () => ({});

const mapDistachToProps = (dispatch) => ({
});
export default connect(mapStateToProps, mapDistachToProps)(AdminCustomerCreate);