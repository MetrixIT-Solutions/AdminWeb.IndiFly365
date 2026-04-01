/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import Countries from '../../../config/data/Countries.json';
import States from '../../../config/data/CountryStates.json'
import config from '../../../config/apis.json';
import localForage from '../../hooks/localForage';
import hashHistory from '../../hashHistory';
import AdminUserCreateComponent from '../../components/AdminUsers/AdminUserCreateComponent';
import { handlePincodeData, handleStateData, handleDistrictData, handleMandalData } from '../../hooks/AddressDependency';
import StateDistricts from '../../../config/data/StateDistricts.json';


class AdminUserCreate extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      uploadImage: '',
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
      country: '',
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
      userType: '',
      userRole: '',
      designation: '',
      dob: '',
      gender: '',
      password: '',
      showPassword: false,
      confirmPassword: '',
      showConfirmPassword: false,
      errorMessage: ''
    }
  }

  setStateData = (data) => this.setState({ ...data });

  countryChange = async (event) => {
    const countryCode = event.target.value;
    const { pincode } = this.state;
    const data1 = States[countryCode] ? States[countryCode] : [];
    const countryData = countryCode ? Countries.find(data => data.code === countryCode) : {};
    if (countryCode && pincode.length) {
      const data = await handlePincodeData(pincode, countryCode);
      const statesList =  data.statesList &&  data.statesList.length > 0 ? data.statesList : [];
      const districtsList =  data.districtsList && data.districtsList.length > 0 ? data.districtsList : [];
      const stateCode = data.stateCode ? data.stateCode  : ''
      this.setState({ pincode: data.pincode, statesList, countryCode, districtsList, stateCode, errMsg: data.errMsg, country: countryData.label });
    } else {
      this.setState({ statesList: data1 && data1.length > 0 ? data1 : [], countryCode, country: countryData.label, errorMessage: '' });
    }
  }

  // onChangeZip = async (event) => {
  //   const pincode = event.target.value;
  //   if (pincode.length == 6) {
  //     const data = await handlePincodeData(pincode, this.state.countryCode, this.state.stateCode);
  //     this.setState({ ...data, errorMessage: '' });
  //   } else {
  //     this.setState({ pincode, errorMessage: '' })
  //     // this.setState({ pincode, statesList: States[this.state.countryCode], errorMessage: '' })
  //   }
  // }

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

  onChangeState = async (event) => {
    const data1 = StateDistricts[event.target.value];
    this.setState({ stateCode: event.target.value, districtsList: data1 && data1.length > 0 ? data1 : [], errorMessage: '' });
  }

  // onChangeDistict = (e) => {
  //   const districtCode = e.target.value;
  //   const districtData = districtCode ? this.state.districtsList.find(data => data.value === districtCode) : {};
  //   this.setState({ districtCode, district: districtData.label });
  // }

  handleUserCreate = async () => {
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const mobileValid = /^\d{10}$/;
    const { fullName, shortName, primaryType, primary, emailId, alternateEmail, mobNmumber, altMobileNumber, userId, status,
      userType, userRole, designation, dob, gender, password, confirmPassword, countryCode, stateCode, mandal, village } = this.state;
    const mobCc = mobNmumber ? this.state.mobCc : '';
    const altMobCc = altMobileNumber ? this.state.altMobCc : '';

    if (!fullName) {
      this.setState({ errorMessage: 'FullName is Required' });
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
    } else if (password.length < 4) {
      this.setState({ errorMessage: 'Password should be minimum 4 characters' });
    } 
    // else if (!confirmPassword) {
    //   this.setState({ errorMessage: 'Confirm Password is Required' });
    // }
    //  else if (password !== confirmPassword) {
    //   this.setState({ errorMessage: 'Password and Confirm Password should be same' });
    // }
     else {
      const reqObj = {
        fullName, shortName, mobCc, mobNmumber, mobCcNum: mobCc + mobNmumber, altMobCc, altMobileNumber, altMobCcNum: altMobCc + altMobileNumber,
        emailId, alternateEmail, primaryType, primary, userId, status, userType, userRole, designation, countryCode, stateCode, dob, gender, password
      };
      let data = new FormData();
      data.append('userData', JSON.stringify(reqObj));
      data.append('profileImage', this.state.uploadImage);
      const accToken = await localForage.getItem('accesstoken');
      const infadatoken = accToken.value;
      const headers = { headers: { infadatoken } };
      axios.post(config.caadPostAdminUserCreateAPI, data, headers)
        .then(async (res) => {
          if (res.status == '200') {
            await localForage.setItem('accesstoken', res.headers.infadatoken);
            hashHistory.push('/adminusers');
          } else {
            this.setState({ isDisable: false, errorMessage: 'User creation failed' });
          }
        }
        ).catch((err) => {
          this.setState({ isDisable: false, errorMessage: 'User creation failed' });
        });
    }
  }
  render() {
    return <AdminUserCreateComponent state={this.state} handleNumerical={this.handleNumerical}
      countryChange={this.countryChange}  handleStateChange={this.handleStateChange} 
      onChangeState={this.onChangeState}   handleUserCreate={this.handleUserCreate} setStateData={this.setStateData}
      // onChangeDistict={this.onChangeDistict}
      // onChangeZip={this.onChangeZip}
      // cityChange={this.cityChange}
      // mandalChange={this.mandalChange}
    />;
  }

}
const mapStateToProps = () => ({});

const mapDistachToProps = (dispatch) => ({
});
export default connect(mapStateToProps, mapDistachToProps)(AdminUserCreate);