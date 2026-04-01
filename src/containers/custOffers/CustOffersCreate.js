/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { PostAdminCustomersOffersCreate } from '../../actions/custOffers/CustOffersAction';
import  CustOffersCreateComponent  from '../../components/custOffers/CustOffersCreateComponent';
import hashHistory from '../../hashHistory';

class CustOffers extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isModal: false,
      show: false,
      errMsg: '',
      cpn: '',
      key: '',
      id: '',
      searchStr: '',
      oType: '',
      coupon: '',
      title: '',
      desc: '',
      minbValue: '',
      minMem: '',
      dp: '',
      amount: '',
      sDt: '',
      eDt: '',
      eDtStr: '',
      sDtStr: '',
      oStatus: 'Active',
      isOpenSideMenu: false
    }
  }

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45 && event.charCode == 110) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault();
    }
  }

  setStateData = (data) => {
    this.setState(data);
  }

  handleCreateOffer = () => {
    const {oType, coupon, title, desc, minbValue, minMem, dp, amount, sDt, eDt, oStatus, eDtStr, sDtStr} = this.state;
    if (!oType) this.setState({errMsg: 'Offer Type is required'});
    else if (!coupon) this.setState({errMsg: 'Coupon is required'});
    else if (!title) this.setState({errMsg: 'Title is required'});
    else if (!amount) this.setState({errMsg: 'Amount is required'});
    else if (!desc) this.setState({errMsg: 'Description is required'});
    else {
    const payLoad = {oType, coupon, title, desc, minbValue, minMem, dp, amount, sDt, eDt, oStatus, eDtStr, sDtStr}; 
    this.props.PostAdminCustomersOffersCreate(payLoad, resObj => {
      if (resObj.status == '200') {
        hashHistory.push('/customer/offers')
      } else {
        this.setState({errMsg: 'Offer Create Failed'});
      }
    });
    } 
  }

  handleOpenSideMenu = () => {
    this.setState({
      isOpenSideMenu: !this.state.isOpenSideMenu
    })
  }
  render() {
    return ( <CustOffersCreateComponent state={this.state} handleNumerical={this.handleNumerical} setStateData={this.setStateData}
      handleCreateOffer={this.handleCreateOffer}  handleOpenSideMenu={this.handleOpenSideMenu} 
     />
    )
  }
}

const mapStateToProps = (state) => {
  return {}
}
const mapDistachToProps = (dispatch) => ({
  PostAdminCustomersOffersCreate: (body, callback) => dispatch(PostAdminCustomersOffersCreate(body, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(CustOffers);