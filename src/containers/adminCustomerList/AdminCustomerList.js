/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import hashHistory from '../../hashHistory';
import md5 from 'md5';

import AdminCustomerListComponent from '../../components/adminCustomer/AdminCustomersListComponent';
import { PostAdminCustomerList, PutAdminCustomerStatusUpdate, PutAdminCustPasswordUpdate, GetAdminCustomerDataById } from '../../actions/login/adminCustomer/Action';
class AdminCustomerList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      sortBy: '',
      actPgNum: 1,
      recordId: '',
      searchStr: '',
      rLimit: 10,
      CustomerList: [],
      CustomerListCount: 0,
      show: false,
      userAc: {},
      password: '',
      confirmPassword: '',
      show: false,
      showPassword: '',
      showConfirmPassword: '',
      errorMessage: '',
      successMessage: '',
      status: '',
      show1: false,
      oldEid: 0,
    };
  }


  componentDidMount = () => {
    const { actPgNum, rLimit, searchStr } = this.state;
    this.handlePostCustomerData(actPgNum, rLimit, searchStr);
  }

  setStateData = (data) => this.setState({ ...data });

  handlePostCustomerData = (actPgNum, rLimit, searchStr) => {
    const reqBody = { actPgNum, rLimit, searchStr };
    this.props.PostAdminCustomerList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ CustomerList: resObj.resData.result.admnCustomersList, CustomerListCount: resObj.resData.result.admnCustomersListCount, actPgNum, rLimit, searchStr });
      }
    });
  }

  getCustomerList = () => this.componentDidMount();
  handleChangeSearch = (event) => {
    this.setState({ searchStr: event.target.value });
    if (event.target.value === '') {
      this.handlePostCustomerData(this.state.actPgNum, this.state.rLimit, '');
    }
  }

  handleKeyInput = (e) => e.key === "Enter" && this.componentDidMount();

  handleChangePage = (crntPgNum) => this.handlePostCustomerData(crntPgNum, this.state.rLimit, this.state.searchStr);
  handleChangeLimit = (event) => {
    let rLimit = Number(event.target.value);
    this.setState({ rLimit, actPgNum: 1 });
    this.handlePostCustomerData(1, rLimit, this.state.searchStr);
  }

  handleEditUser = (id) => {
    this.setState({ recordId: id })
   hashHistory.push('/admincustomer/edit/' + id);
  }

  handleBooking = (id) => {
    this.setState({ recordId: id })
    hashHistory.push('/admincustomer/bookings/' + id);
  }

  handleTravellerList = (id) => {
    this.setState({ recordId: id })
    hashHistory.push('/admincustomer/traveller/' + id );
  }

  handleChangeUserPassword = (list) => {
    this.setState({ show: true, userAc: list, password: '', oldEid: list.uec, confirmPassword: '', successMessage: '' })
  }

  changePaswword = (e) => {
    this.setState({ password: e.target.value, errorMessage: '' });
  }

  changeConfirmPassWord = (e) => {
    this.setState({ confirmPassword: e.target.value, errorMessage: '' });
  }

  handlePasswordShowHide = () => {
    this.setState({
      showPassword: !this.state.showPassword,
      showConfirmPassword: this.state.showConfirmPassword
    })
  }

  handleConfirmPasswordShowHide = () => {
    this.setState({
      showConfirmPassword: !this.state.showConfirmPassword,
      showPassword: this.state.showPassword,
    })
  }

  closeModal = () => {
    this.setState({ show: false, errorMessage: '', password: '', confirmPassword: '' })
  }

  handleStatusChange = (list) => {
    this.setState({show1: true, userAc: list, status:list.uHoda, oldEid: list.uec,  errorMessage: '', successMessage: ''});
  }

  closeModal1 = () => {
    this.setState({show1: false});
  }

  handleChangePassword = () => {
    if (!this.state.password.trim()) {
      this.setState({ errorMessage: 'Password is Requied', password: '' });
    } else if (this.state.password.length < 8) {
      this.setState({ errorMessage: 'Password Should Be Greater Than 8 Letters', password: '' });
    } else if (!this.state.confirmPassword.trim()) {
      this.setState({ errorMessage: 'Confirm Password is Requied', confirmPassword: '' });
    } else if (this.state.password != this.state.confirmPassword) {
      this.setState({ errorMessage: `lanADLabelError Password ConfirmPassword` });
    }
    else {
      const pwdObj = {
        password: md5(this.state.password),
        recordId: this.state.userAc._id,
        oldEid : this.state.oldEid
      }
      this.props.PutAdminCustPasswordUpdate(pwdObj, (resObj) => {
        if (resObj.status === '200') {
          this.setState({ successMessage: 'User Password Updated Successfully', show: false});
        } else {
          this.setState({ errorMessage: 'User Password Updated Failed' });
        }
      })
    }
  }

  handleStatusUpdate = () => {
    const reqBody = { 
      recordId: this.state.userAc._id, 
      status: this.state.status,
      oldEid : this.state.oldEid
     }
      const oldData =  {
        recordId : this.state.userAc._id, 
        status : this.state.userAc.uHoda,
        oldEid: this.state.userAc.uec
      }

      if(JSON.stringify(oldData) != JSON.stringify(reqBody)){
        this.props.PutAdminCustomerStatusUpdate(reqBody, (resObj) => {
          if(resObj.status === '200'){
            this.handlePostCustomerData(1, this.state.rLimit, this.state.searchStr);
            this.setState({ successMessage: 'User Status Updated Successfully', show1: false});
          } else {
            this.setState({ errorMessage: 'User Status Updated Failed' });
          }
        })
      } else {
        this.setState({ errorMessage: 'There are no Changes'});
      }
  }

  render() {
    return (
      <AdminCustomerListComponent state={this.state} getCustomerList={this.getCustomerList} handleChangeSearch={this.handleChangeSearch}
       handleKeyInput={this.handleKeyInput} handleChangePage={this.handleChangePage} handleChangeLimit={this.handleChangeLimit} setStateData = {this.setStateData}
       handleEditUser={this.handleEditUser}  handleBooking={this.handleBooking}
       handleChangeUserPassword={this.handleChangeUserPassword} changePaswword = {this.changePaswword} changeConfirmPassWord = {this.changeConfirmPassWord} handlePasswordShowHide = {this.handlePasswordShowHide}
       closeModal = {this.closeModal} handleConfirmPasswordShowHide = {this.handleConfirmPasswordShowHide} handleChangePassword = {this.handleChangePassword} handleStatusChange = {this.handleStatusChange}
       closeModal1 = {this.closeModal1} handleStatusUpdate = {this.handleStatusUpdate} handleTravellerList = {this.handleTravellerList}
        />
    );
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostAdminCustomerList: (body, callback) => dispatch(PostAdminCustomerList(body, callback)),
  PutAdminCustomerStatusUpdate: (reqBody, callback) => dispatch(PutAdminCustomerStatusUpdate(reqBody, callback)),
  PutAdminCustPasswordUpdate: (reqBody, callback) => dispatch(PutAdminCustPasswordUpdate(reqBody, callback)),
  GetAdminCustomerDataById: (id, cb) => dispatch(GetAdminCustomerDataById(id, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(AdminCustomerList);