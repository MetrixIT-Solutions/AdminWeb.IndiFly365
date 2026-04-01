/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';

import { PostAdminCustomersOffersList, PostAdminCustomersOffersStatusUpdate } from '../../actions/custOffers/CustOffersAction';
import  CustOffersListComponent  from '../../components/custOffers/CustOffersListComponent';

class CustOffers extends Component {
  constructor(props) {
    super(props)
    this.state = {
      actPgNum: 1,
      rLimit: 10,
      isModal: false,
      show: false,
      id: '',
      errMsg: '',
      searchStr: '',
      oStatus: '',
      cpn: '',
      offersList: [],
      offersListCount: 0,
      offersObj: {},
      isOpenSideMenu: false
     
    }
  }
  componentDidMount() {
    const { actPgNum, rLimit, searchStr } = this.state;
    this.offersListData(actPgNum, rLimit, searchStr);
  }

  offersListData = (actPgNum, rLimit, searchStr) => {
    const reqBody = { actPgNum, rLimit: Number(rLimit), searchStr };
    this.props.PostAdminCustomersOffersList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ offersList: resObj.resData.result?.offersList, offersListCount: resObj.resData.result?.offersListCount, actPgNum, rLimit, searchStr, show: false});
      } else {
        this.setState({ offersList: [], offersListCount: 0, actPgNum, rLimit, searchStr, show: false });
      }
    });
  }

  handleChangePage = (actPgNum) => {
    const { searchStr, rLimit } = this.state;
    this.setState({ actPgNum });
    this.offersListData(actPgNum, rLimit, searchStr);
  }
  handleChangeLimit = (e) => {
    const { searchStr } = this.state;
    let rLimit = e.target.value;
    this.setState({ rLimit, actPgNum: 1 });
    this.offersListData(1, rLimit, searchStr);
  }
  handleKeyInput = (e) => e.key === "Enter" && this.offersListData(this.state.actPgNum, this.state.rLimit, this.state.searchStr);
  handleChangeSearch = (e) => {
    const { actPgNum, rLimit} = this.state
    this.setState({ searchStr: e.target.value });
    e.target.value == '' && this.offersListData(actPgNum, rLimit, '');
  }

  setStateData = (data) => {
    this.setState(data);
  }

  handleStatusUpdate = () => {
    const {id, oStatus, actPgNum, rLimit, searchStr} = this.state;
    const payLoad = {id, oStatus}; 
    this.props.PostAdminCustomersOffersStatusUpdate(payLoad, resObj => {
      if (resObj.status == '200') {
        this.offersListData(actPgNum, rLimit, searchStr);
      } else {
        this.setState({errMsg: 'Offer Update Failed'});
      }
    });
  }

  handleOpenSideMenu = () => {
    this.setState({
      isOpenSideMenu: !this.state.isOpenSideMenu
    })
  }
  render() {
    return ( <CustOffersListComponent state={this.state} handleNumerical={this.handleNumerical} offersListData={this.offersListData} handleChangePage={this.handleChangePage} handleChangeLimit={this.handleChangeLimit}
      handleKeyInput={this.handleKeyInput} handleChangeSearch={this.handleChangeSearch} setStateData={this.setStateData}
      handleOpenSideMenu={this.handleOpenSideMenu} handleStatusUpdate={this.handleStatusUpdate}
     />
    )
  }
}

const mapStateToProps = (state) => {
  return { }
}
const mapDistachToProps = (dispatch) => ({
  PostAdminCustomersOffersList: (body, callback) => dispatch(PostAdminCustomersOffersList(body, callback)),
  PostAdminCustomersOffersStatusUpdate: (body, callback) => dispatch(PostAdminCustomersOffersStatusUpdate(body, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(CustOffers);