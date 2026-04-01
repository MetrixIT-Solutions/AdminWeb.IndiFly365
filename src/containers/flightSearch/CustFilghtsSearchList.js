/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import {React, Component} from 'react';
import { connect } from 'react-redux';
import hashHistory from '../../hashHistory';

import CustFilghtSearchComponent from '../../components/customerFilghtsSearch/CustFilghtSearchComponent';
import {PostCustFlightSearchList, PostCustFlightSearchCalenderList} from '../../actions/filghtSearch/Action';

 class CustFilghtsSearchList extends Component {
    constructor(props) {
      super(props);
      this.state = {
        sortBy: '',
        actPgNum: 1,
        recordId: '',
        searchStr: '',
        rLimit: 10,
        fightSearchList: [],
        flightSearchListCount: 0,
        dateType: 'Today',
        isCalenderEdit: false,
        fromDate: '',
        toDate: '', 
        minimumDate: '',
        ClearButton: false,
        showFromDate: '',
        showToDate: ''
      };
    }

    componentDidMount = () => {
      const { actPgNum, rLimit, searchStr, dateType } = this.state;
      this.handlePostCustFlightSearchData(actPgNum, rLimit, searchStr, dateType);
    }

    setStateData = (data) => this.setState({ ...data });

    handlePostCustFlightSearchData = (actPgNum, rLimit, searchStr, dateType) => {
      const reqBody = { actPgNum, rLimit, searchStr, dateType};
      this.props.PostCustFlightSearchList(reqBody, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.setState({ fightSearchList: resObj.resData.result.fightSearchList, flightSearchListCount: resObj.resData.result.flightSearchListCount, actPgNum, rLimit, searchStr });
        } else {
          this.setState({ fightSearchList: [], flightSearchListCount: 0, actPgNum, rLimit, searchStr });
        }
      });
    }

    getfightSearchList = () => this.componentDidMount();

    handleChangeSearch = (event) => {
      const {actPgNum, rLimit, searchStr, dateType }  = this.state;
      this.setState({ searchStr: event.target.value });
      if (event.target.value == '') {
        this.handlePostCustFlightSearchData(1, rLimit, '', dateType);
      }
    }

    handleKeyInput = (e) => e.key === "Enter" && this.componentDidMount();
    handleChangePage = (crntPgNum) => this.handlePostCustFlightSearchData(crntPgNum, this.state.rLimit, this.state.searchStr, this.state.dateType);
    handleChangeLimit = (event) => {
      let rLimit = Number(event.target.value);
      this.setState({ rLimit, actPgNum: 1 });
      this.handlePostCustFlightSearchData(1, rLimit, this.state.searchStr, this.state.dateType);
    }

    filterDateChange = (e) => {
      let val = e.target.value;
      this.setState({dateType: val, actPgNum: 1});
      this.handlePostCustFlightSearchData(1, this.state.rLimit, this.state.searchStr, val);
    }

    handleCalenderOpen = () => this.setState({isCalenderEdit : true});
    handleClose = () => {
      this.setState({isCalenderEdit: false, fromDate : '', toDate : '', minimumDate : ''});
    }

    handleDateChange = (date) => {
      const d1 = new Date(date);
      const yy = d1.getFullYear();
      const mm = ("0" + (d1.getMonth() + 1)).slice(-2);
      const dd =  ("0" + d1.getDate()).slice(-2);
      const forDate = yy + "-" + mm + "-" + dd;
      if(forDate) {
        this.setState({fromDate : forDate, showFromDate : forDate})
        var date1 = new Date(forDate);
        let currentDate = new Date();
        const remDate = currentDate.setDate(currentDate.getDate() -15);
        const futDate = date1.setDate(date1.getDate()+30);
        const fdate = new Date(futDate);
        const tDate =   new Date(remDate) < fdate ? new Date(remDate) : fdate
        this.setState({ minimumDate: tDate })
      }
    }

    handleToDateChange = (date) => {
      const d1 = new Date(date);
      const yy = d1.getFullYear();
      const mm = ("0" + (d1.getMonth() + 1)).slice(-2);
      const dd =  ("0" + d1.getDate()).slice(-2);
      const toDate = yy + "-" + mm + "-" + dd;
      this.setState({toDate : toDate, showToDate : toDate});
    }

    handleCalenderSubmit = () => {
      const {actPgNum, rLimit, searchStr, fromDate, toDate} = this.state;
      const reqBody = { actPgNum, rLimit, searchStr, fromDate, toDate};
      if(fromDate && toDate) {
        this.props.PostCustFlightSearchCalenderList(reqBody, (resObj) => {
          if(resObj.status == '200') {
            this.setState({fightSearchList: resObj.resData.result.fightSearchList, flightSearchListCount: resObj.resData.result.flightSearchListCount, isCalenderEdit: false, fromDate : '', toDate : '', minimumDate : '', ClearButton: true});
          } else {
            this.setState({fightSearchList: [], flightSearchListCount: [], isCalenderEdit: false, fromDate : '', toDate : '', minimumDate : '', ClearButton: true});
          }
        });
      } else {
        this.setState({fightSearchList: [], flightSearchListCount: [], isCalenderEdit: false, fromDate : '', toDate : '', minimumDate : '', ClearButton: true});
      }
    }

    handleClearButton = () => {
      const {actPgNum, rLimit, searchStr, dateType } = this.state;
      this.setState({ClearButton: false, showFromDate: '', showToDate: ''});
      this.handlePostCustFlightSearchData(actPgNum, rLimit, searchStr, dateType);
    }

    render() {
      return (
        <CustFilghtSearchComponent state={this.state} getfightSearchList={this.getfightSearchList} handleChangeSearch={this.handleChangeSearch}
         handleKeyInput={this.handleKeyInput} handleChangePage={this.handleChangePage} handleChangeLimit={this.handleChangeLimit} setStateData = {this.setStateData}
         filterDateChange = {this.filterDateChange} handleCalenderOpen = {this.handleCalenderOpen} handleClose = {this.handleClose} handleDateChange = {this.handleDateChange}
         handleCalenderSubmit = {this.handleCalenderSubmit} handleToDateChange = {this.handleToDateChange} handleClearButton = {this.handleClearButton}
          />
      );
    }
  }

  const mapStateToProps = () => ({});
  const mapDistachToProps = (dispatch) => ({
    PostCustFlightSearchList: (body, callback) => dispatch(PostCustFlightSearchList(body, callback)),
    PostCustFlightSearchCalenderList: (body, callback) => dispatch(PostCustFlightSearchCalenderList(body, callback)),
  });

export default connect(mapStateToProps, mapDistachToProps) (CustFilghtsSearchList);