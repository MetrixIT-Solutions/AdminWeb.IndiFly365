/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import {postAdminCustomerContactsList, postAdminCustomerContactsStatusCounts, postAdminCustomerContactsStatusUpdate} from '../../actions/contacts/Action';

import CustContactsListComponent from '../../components/custContacts/CustContactsListComponent';

  class CustContactsList extends Component {
    constructor(props){
      super(props);
      this.state = {
      sortBy: '',
      actPgNum: 1,
      searchStr: '',
      rLimit: 10,
      admnCustomersCnctsList: [],
      admnCustomersCnctsListCount: 0,
      keyStatus: 'Open',
      dateType: 'All',
      name: '',
      mobileNum: '',
      email: '',
      notes: '',
      statusCountList: [],
      userObj: {},
      statusUpdate: {},
      show1 : false,
      status: '',
      CustStatusNotes: '',
      errorMessage: '',
      recordId: '',
      successMessage: '',
      message: '',
      sType: '',
      viewObj: {}
      }
    }

    componentDidMount = () => {
      const { actPgNum, rLimit, searchStr, keyStatus, dateType } = this.state;
      this.handleContactsListData(actPgNum, rLimit, searchStr, keyStatus, dateType);
      this.custContactStatusCounts(dateType);
    }

    setStateData = (data) => this.setState({ ...data });

    handleContactsListData = (actPgNum, rLimit, searchStr, keyStatus, dateType) => {
      const reqBody = {actPgNum, rLimit, searchStr: searchStr ? searchStr.trim() : '', keyStatus, dateType };
      this.props.postAdminCustomerContactsList(reqBody, (resObj) => {
       if(resObj.status == '200'){
        this.setState({admnCustomersCnctsList: resObj.resData.result.admnCustomersCnctsList, admnCustomersCnctsListCount: resObj.resData.result.admnCustomersCnctsListCount, userObj : resObj.resData.result});
       }else {
        this.setState({admnCustomersCnctsList: [], admnCustomersCnctsListCount: [], userObj : {}});
       }
      })
    }

    handleChangeSrarch = (event) => {
      const {actPgNum, rLimit, searchStr, keyStatus, dateType }  = this.state;
      this.setState({searchStr: event.target.value});
      if(event.target.value == '') {
        this.handleContactsListData(1, rLimit, searchStr, keyStatus, dateType );
      }
    }

    handleChangePage = (crtnPgNum) => {
      this.handleContactsListData(crtnPgNum, this.state.rLimit, this.state.searchStr, this.state.keyStatus, this.state.dateType);
      this.setState({actPgNum: crtnPgNum})
    }

    handleChangeLimit = (event) => {
      let rLimit = Number(event.target.value);
      this.setState({rLimit, actPgNum: 1});
      this.handleContactsListData(1, rLimit, this.state.searchStr, this.state.keyStatus, this.state.dateType );
    }

    filterDateChange = (e) => {
      let val = e.target.value;
      this.setState({dateType: val, actPgNum: 1});
      this.handleContactsListData(1, this.state.rLimit, this.state.searchStr, this.state.keyStatus, val);
      this.custContactStatusCounts(val);
    }

    handleKeyInput = (e) => e.key === "Enter" && this.componentDidMount();

    setStatusContactsTabs = (keyStatus) => {
      const {actPgNum, rLimit, searchStr, dateType} = this.state;
      this.setState({actPgNum: 1, keyStatus });
      this.handleContactsListData(1, rLimit, searchStr, keyStatus, dateType);
      this.custContactStatusCounts(dateType);
    }

    custContactStatusCounts = (dateType) => {
      const reqBody = { dateType };
      this.props.postAdminCustomerContactsStatusCounts(reqBody, (resObj) => {
        
        if(resObj.status == '200'){
          this.setState({statusCountList: resObj.resData.result})
        } else {
          this.setState({statusCountList: []})
        }
      });
    }

    closeModal = () => {
      this.setState({ show1: false, successMessage: '', errorMessage: ''})
    }

    handleStatusUpdate = (list) => {
     this.setState({show1: true, userObj : list, status : list.cStatus , CustStatusNotes: list.csNotes, message: list.notes, successMessage: ''});
    }

    custContactStatusUpdate = () => {
      if(this.state.status == 'Ticketed' && !this.state.sType) {
        this.setState({errorMessage : "Services you really want is required"});
      } else {
        const reqBody = {
          recordId: this.state.userObj._id,
          status: this.state.status,
          CustStatusNotes : this.state.CustStatusNotes,
          sType: this.state.sType
        };
        this.props.postAdminCustomerContactsStatusUpdate(reqBody, (resObj) => {
          if(resObj.status == '200') {
            this.setState({successMessage: 'Status Update Sucessfully' , show1: false, errorMessage: ''})
            this.handleContactsListData(this.state.actPgNum, this.state.rLimit, this.state.searchStr, this.state.keyStatus, this.state.dateType);
          } else {
            this.setState({errorMessage : "Status Update Failed"});
          }
        });
      }
    }

   render(){
    return (
      < CustContactsListComponent state = {this.state} getAdminCustContactsList = {this.getAdminCustContactsList} handleChangeSrarch = {this.handleChangeSrarch} setStateData = {this.setStateData}
      handleChangePage = {this.handleChangePage} handleChangeLimit = {this.handleChangeLimit} setTab = {this.setTab} filterDateChange = {this.filterDateChange}  closeModal = {this.closeModal}
      handleKeyInput = {this.handleKeyInput} setStatusContactsTabs = {this.setStatusContactsTabs}  handleStatusUpdate = {this.handleStatusUpdate} custContactStatusUpdate = {this.custContactStatusUpdate} />
    )
   }
 } 

const mapStateToProps = () => ({});
const mapDispatchToProps = (dispatch) => ({
  postAdminCustomerContactsList : (body, callback) => dispatch(postAdminCustomerContactsList(body, callback)),
  postAdminCustomerContactsStatusCounts: (body, callback) => dispatch(postAdminCustomerContactsStatusCounts(body, callback)),
  postAdminCustomerContactsStatusUpdate : (body, callback) => dispatch(postAdminCustomerContactsStatusUpdate(body, callback))
});

export default connect(mapStateToProps, mapDispatchToProps) (CustContactsList);