/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { PostAdminCustomersOffersView, PostAdminCustomersOffersUpdate } from '../../actions/custOffers/CustOffersAction';
import  CustOfferUpdateCompoent  from '../../components/custOffers/CustOfferUpdateCompoent';
import hashHistory from '../../hashHistory';

class CustOfferUpdate extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isModal: false,
      show: false,
      errMsg: '',
      cpn: '',
      key: '',
      id: this.props.id,
      searchStr: '',
      oType: '',
      coupon: '',
      title: '',
      desc: '',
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

  componentDidMount() {
    this.custOfferView();
  };

  custOfferView = () => {
    const payLoad = {id: this.props.id}
    this.props.PostAdminCustomersOffersView(payLoad, resObj => {
      if (resObj.status == '200') {
        this.setOfferData(resObj.resData.result);
      }
    });
  }

  setOfferData = (data) => {
    this.setState({
      oType: data.oType,
      coupon: data.coupon,
      title: data.title,
      desc: data.desc,
      dp: data.dp,
      amount: data.amount,
      sDt: data.sDt,
      eDt: data.eDt,
      eDtStr: data.eDtStr,
      sDtStr: data.sDtStr,
      oStatus: data.oStatus
    })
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

  handleUpdateOffer = () => {
    const {id, oType, coupon, title, desc, minbValue, minMem, dp, amount, sDt, eDt, oStatus, eDtStr, sDtStr} = this.state;
    if (!oType) this.setState({errMsg: 'Offer Type is required'});
    else if (!coupon) this.setState({errMsg: 'Coupon is required'});
    else if (!title) this.setState({errMsg: 'Title is required'});
    else if (!amount) this.setState({errMsg: 'Amount is required'});
    else if (!desc) this.setState({errMsg: 'Description is required'});
    else {
    const payLoad = {id, oType, coupon, title, desc, minbValue, minMem, dp, amount, sDt, eDt, oStatus, eDtStr, sDtStr}; 
    this.props.PostAdminCustomersOffersUpdate(payLoad, resObj => {
      if (resObj.status == '200') {
        hashHistory.push('/customer/offers')
      } else {
        this.setState({errMsg: 'Offer Update Failed'});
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
    return ( <CustOfferUpdateCompoent state={this.state} handleNumerical={this.handleNumerical} setStateData={this.setStateData}
      handleUpdateOffer={this.handleUpdateOffer}  handleOpenSideMenu={this.handleOpenSideMenu} 
     />
    )
  }
}

const mapStateToProps = (state) => {
  return {}
}
const mapDistachToProps = (dispatch) => ({
  PostAdminCustomersOffersView: (body, callback) => dispatch(PostAdminCustomersOffersView(body, callback)),
  PostAdminCustomersOffersUpdate: (body, callback) => dispatch(PostAdminCustomersOffersUpdate(body, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(CustOfferUpdate);