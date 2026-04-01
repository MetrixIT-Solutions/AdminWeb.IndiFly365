/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import hashHistory from '../../hashHistory';

const CustOfferUpdateComponent = (props) => {
    const { oType, coupon, title, desc, dp, amount, sDtStr, eDtStr, oStatus, key, isOpenSideMenu, errMsg } = props.state;
    const { setStateData, handleNumerical, handleOpenSideMenu, handleUpdateOffer } = props;
    return (
      <div>
        <HeaderComponent handleOpenSideMenu={handleOpenSideMenu} />
			 <SidebarComponent isOpenSidebarMenu={isOpenSideMenu} />
       <div className="page-wrapper">
       <div className="content container-fluid">
          <div className="page-header">
            <div className="row align-items-center">
              <div className="col">
                <h3 className="page-title mt-5">Offer Update</h3>
              </div>
            </div>
          </div>
        <div className='row'>
          <div className="col-sm-6" id="checkin-time-filed">
            <div className="form-group">
              <label className="form-label">Offer Type</label><span className="text-danger">*</span>
              <select className="form-select form-control" value={oType} onChange={(e) => setStateData({ oType: e.target.value, minbValue: '',  dp: '', minMem: '', amount: '', errMsg: ' ' })} id="checkin-time">
                <option value=''>Select</option>
                <option value='General'>General</option>
                <option value='Student'>Student</option>
                <option value='Itserve'>Itserve</option>
              </select>
            </div>
          </div>
          <div className="col-sm-6" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Coupon</label><span className="text-danger">*</span>
              <input id="contact-person" type="text" placeholder="Coupon" value={coupon} onChange={(e) => setStateData({ coupon: e.target.value, errMsg: ' ' })} className="form-control" disabled={key == 'edit'} />
            </div>
          </div>
          <div className="col-sm-6" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Title</label><span className="text-danger">*</span>
              <input id="contact-person" type="text" placeholder="Title" value={title} onChange={(e) => setStateData({ title: e.target.value, errMsg: ' ' })} className="form-control" />
            </div>
          </div>
          <div className="col-sm-6" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Status</label>  
              <select className="form-select form-control" value={oStatus} onChange={(e) => setStateData({ oStatus: e.target.value, errMsg: ' ' })} id="checkin-time">
                <option value='Active'>Active</option>
                <option value='Inactive'>Inactive</option>
              </select>
            </div>
          </div>
            <div className="col-sm-6" id="contact-person-fileld">
              <div className="form-group">
                <label className="form-label">Discount Percentage</label><span className="text-danger">*</span>
                <input id="contact-person" type="text" placeholder="Discount Percentage" value={dp} onChange={(e) => setStateData({ dp: e.target.value, errMsg: ' ' })} className="form-control" onKeyPress={handleNumerical} />
              </div>
            </div>
          <div className="col-sm-6" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Amount</label>{oType !== 'Percentage' && <span className="text-danger">*</span>}
              <input id="contact-person" type="text" placeholder="Amount" value={amount} onChange={(e) => setStateData({ amount: e.target.value, errMsg: ' ' })} className="form-control"  onKeyPress={handleNumerical}/>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className="col-sm-6" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Offer Start Date</label>
              <input id="contact-person" type="date" placeholder="Offer Start Date" value={sDtStr} onChange={(e) => setStateData({ sDtStr: e.target.value, errMsg: ' ' })} className="form-control" />
            </div>
          </div>
          <div className="col-sm-6" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Offer End Date</label>
              <input id="contact-person" type="date" placeholder="Offer End Date" value={eDtStr} onChange={(e) => setStateData({ eDtStr: e.target.value, errMsg: ' ' })} className="form-control" />
            </div>
          </div>
          <div className="col-sm-12" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Description</label><span className="text-danger">*</span>
              <textarea id="contact-person" type="text" placeholder="Description" value={desc} onChange={(e) => setStateData({ desc: e.target.value, errMsg: ' ' })} className="form-control" />
            </div>
          </div>
        </div>
        <div className='col-sm-12 text-center'>
          <p className='text-danger'>{errMsg}</p>
          <button className='btn btn-danger' type='button' onClick={() => hashHistory.push('/customer/offers')}>back</button>
          <button className='btn btn-primary' type='button' onClick={handleUpdateOffer}>Update Offer</button>
        </div>
      </div>
      </div>
      </div>

    )
  }
  export default CustOfferUpdateComponent;