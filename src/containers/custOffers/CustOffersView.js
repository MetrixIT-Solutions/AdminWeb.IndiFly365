/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { PostAdminCustomersOffersView, PostAdminCustomersOffersUpdate } from '../../actions/custOffers/CustOffersAction';
import  CustOffersViewComponent  from '../../components/custOffers/CustOffersViewComponent';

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

  setStateData = (data) => {
    this.setState(data);
  }

  handleOpenSideMenu = () => {
    this.setState({
      isOpenSideMenu: !this.state.isOpenSideMenu
    })
  }
  render() {
    return ( <CustOffersViewComponent state={this.state} handleNumerical={this.handleNumerical} setStateData={this.setStateData}
        handleOpenSideMenu={this.handleOpenSideMenu} 
     />
    )
  }
}

const mapStateToProps = (state) => {
  return {}
}
const mapDistachToProps = (dispatch) => ({
  PostAdminCustomersOffersView: (body, callback) => dispatch(PostAdminCustomersOffersView(body, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(CustOfferUpdate);