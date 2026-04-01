/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import hashHistory from '../../hashHistory';

import AdminUsersListComponent from '../../components/AdminUsers/AdminUsersListComponent';
import { PostAdminUsersList, PutAdminUserStatusUpdate, PutAdminUserPasswordUpdate } from '../../actions/login/adminUser/Action';
import { event } from 'jquery';
class AdminUsersList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      sortBy: '',
      actPgNum: 1,
      recordId: '',
      searchStr: '',
      rLimit: 10,
      userAc: {},
      usersList: [],
      usersListCount: 0,
      successMessage: '',
      errorMessage: '',
      password: '',
      confirmPassword: '',
      showPassword: false,
      showConfirmPassword: false,
      show: false,
    };
  }


  componentDidMount = () => {
    const { actPgNum, rLimit, searchStr } = this.state;
    this.handlePostUserData(actPgNum, rLimit, searchStr);
  }

  handlePostUserData = (actPgNum, rLimit, searchStr) => {
    const reqBody = { actPgNum, rLimit, searchStr };
    this.props.PostAdminUsersList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ usersList: resObj.resData.result.admnUsersList, usersListCount: resObj.resData.result.admnUsersListCount, actPgNum, rLimit, searchStr });
      }
    });
  }

  getUsersList = () => this.componentDidMount();
  handleChangeSearch = (event) => {
    this.setState({ searchStr: event.target.value });
    if (event.target.value === '') {
      this.handlePostUserData(this.state.actPgNum, this.state.rLimit, '');
    }
  }
  handleKeyInput = (e) => e.key === "Enter" && this.componentDidMount();

  handleChangePage = (crntPgNum) => this.handlePostUserData(crntPgNum, this.state.rLimit, this.state.searchStr);
  handleChangeLimit = (event) => {
    let rLimit = Number(event.target.value);
    this.setState({ rLimit, actPgNum: 1 });
    this.handlePostUserData(1, rLimit, this.state.searchStr);
  }

  handleEditUser = (id) => {
    this.setState({ recordId: id })
    hashHistory.push('/adminuser/edit/' + id);
  }

  handleUserActiveStatus = (usersList) => {
    const status = usersList.uHoda == 'Active' ? 'InActive' : 'Active'
    const reqBody = {
      recordId: usersList._id,
      status: status
    }
    this.props.PutAdminUserStatusUpdate(reqBody, (resObj) => {
      this.handlePostUserData(1, this.state.rLimit, this.state.searchStr);
    })
  }

  handleUserInActiveStatus = (usersList) => {
    const status = usersList.uHoda == 'InActive' ? 'Active' : 'InActive'
    const reqBody = {
      recordId: usersList._id,
      status: status
    }
    this.props.PutAdminUserStatusUpdate(reqBody, (resObj) => {
      this.handlePostUserData(1, this.state.rLimit, this.state.searchStr);
    })
  }

  handleChangeUserPassword = (list) => {
    this.setState({ show: true, userAc: list, password: '', confirmPassword: '', successMessage: '' })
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

  handleChangePassword = () => {
    if (!this.state.password.trim()) {
      this.setState({ errorMessage: 'Password is Requied', password: '' });
    } else if (this.state.password.length < 8) {
      this.setState({ errorMessage: 'Password Should Be Greater Than 8 Letters', password: '' });
    } else if (!this.state.confirmPassword.trim()) {
      this.setState({ errorMessage: 'Confirm Password is Requied', confirmPassword: '' });
    } else if (this.state.password != this.state.confirmPassword) {
      this.setState({ errorMessage: t`lanADLabelErrorPasswordConfirmPassword` });
    }
    else {
      const pwdObj = {
        password: this.state.password,
        recordId: this.state.userAc._id
      }
      this.props.PutAdminUserPasswordUpdate(pwdObj, (resObj) => {
        if (resObj.status === '200') {
          this.setState({ successMessage: 'User Password Updated Successfully', show: false});
        } else {
          this.setState({ errorMessage: 'User Password Updated Failed' });
        }
      })
    }
  }

  closeModal = () => {
    this.setState({ show: false, errorMessage: '', password: '', confirmPassword: '' })
  }

  changePaswword = (e) => {
    this.setState({ password: e.target.value, errorMessage: '' });
  }

  changeConfirmPassWord = (e) => {
    this.setState({ confirmPassword: e.target.value, errorMessage: '' });
  }
  render() {
    return (
      <AdminUsersListComponent state={this.state} getUsersList={this.getUsersList} handleChangeSearch={this.handleChangeSearch}
        handleKeyInput={this.handleKeyInput} handleChangePage={this.handleChangePage} handleChangeLimit={this.handleChangeLimit}
        handleEditUser={this.handleEditUser} handleUserActiveStatus={this.handleUserActiveStatus} handleUserInActiveStatus={this.handleUserInActiveStatus}
        handleChangePassword={this.handleChangePassword} handlePasswordShowHide={this.handlePasswordShowHide}
        handleConfirmPasswordShowHide={this.handleConfirmPasswordShowHide} handleChangeUserPassword={this.handleChangeUserPassword}
        closeModal={this.closeModal} changePaswword={this.changePaswword} changeConfirmPassWord={this.changeConfirmPassWord} />
    );
  }
}

const mapStateToProps = () => ({}); PutAdminUserPasswordUpdate
const mapDistachToProps = (dispatch) => ({
  PostAdminUsersList: (body, callback) => dispatch(PostAdminUsersList(body, callback)),
  PutAdminUserStatusUpdate: (reqBody, callback) => dispatch(PutAdminUserStatusUpdate(reqBody, callback)),
  PutAdminUserPasswordUpdate: (reqBody, callback) => dispatch(PutAdminUserPasswordUpdate(reqBody, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(AdminUsersList);