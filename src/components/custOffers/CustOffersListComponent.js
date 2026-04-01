/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import moment from 'moment';

import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import hashHistory from '../../hashHistory';

const CustOffersListComponent = (props) => {
  const { offersList, offersListCount, searchStr, rLimit,  actPgNum, isOpenSideMenu, oStatus, cpn, errMsg, show } = props.state;
  const {  handleChangePage, handleChangeLimit, handleKeyInput, handleChangeSearch, handleOpenSideMenu, handleStatusUpdate, setStateData} = props;
  return (
    <div>
      <HeaderComponent handleOpenSideMenu={handleOpenSideMenu} />
			<SidebarComponent isOpenSidebarMenu={isOpenSideMenu} />
      <div className="page-wrapper">
        <div className="content container-fluid">
            <div className='row'>
              <div className='col-sm-12 '>
                <nav className='--bs-breadcrumb-divider breadcrumb  mb-0 ps-0' >
                  <ol class="breadcrumb mb-0 ps-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/admincustomer')} >Customers</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Customer Offers</li>
                  </ol>
                </nav>
                <div className="card card-table">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Customer Offers</h4>
                        <a className='btn btn-primary float-right veiwbutton' onClick={() => hashHistory.push('/customer/offers/create')}>Create</a>
                      </div>
                    </div>
                  </div>
                  <div className="card-body booking_card">
                    <div className='table-responsive'>
                      <div id='datatables-reponsive_filter' className='dataTables_wrapper dt-bootstrap4 no-footer'>
                        <div className="row">
                          <div className="col-sm-12 col-md-9">
                            <div className="dataTables_length" id="DataTables_Table_0_length">
                              <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='custom-select custom-select-sm form-control form-control-sm' value={rLimit} onChange={handleChangeLimit}>
                                <option value={'1'}>1</option>
                                <option value={'2'}>2</option>
                                <option value={'10'}>10</option>
                                <option value={'25'}>25</option>
                                <option value={'50'}>50</option>
                                <option value={'100'}>100</option>
                              </select> </label>
                            </div>
                          </div>
                          <div className="col-sm-12 col-md-3">
                            <div className="form-group">
                              <input type='text' className='form-control search-input' placeholder='Search' value={searchStr} onKeyPress={handleKeyInput} onChange={handleChangeSearch} />
                            </div>
                          </div>
                        </div>
                        <div className="row">
                          <div className='col-sm-12'>
                            <div className="table-responsive">
                              <table className="datatable table table-stripped table table-hover table-center mb-0">
                                <thead>
                                  <tr>
                                    <th scope='col'>Offer Type</th>
                                    <th>Coupon</th>
                                    <th>Title</th>
                                    <th>Disc(%)</th>
                                    <th>Amount</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Status</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                    <th ></th>
                                  </tr>
                                </thead>
                                <tbody>
                                {offersList && offersList.length > 0 ? offersList.map((ofObj, index) => {
                                    return (
                                      <tr key={ofObj._id}>
                                        <td>{ofObj.oType}</td>
                                        <td>{ofObj.coupon}</td>
                                        <td>{ofObj.title}</td>
                                        <td>{ofObj.dp}</td>
                                        <td>{ofObj.amount}</td>
                                        <td>{moment(ofObj.sDt).format('D MMM, YYYY')}</td>
                                        <td>{moment(ofObj.eDt).format('D MMM, YYYY')}</td>
                                        <td>{ofObj.oStatus}</td>
                                        <td>{ofObj.desc.slice(0, 9)}{ofObj.desc.length > 10 ? '...' : null}</td>
                                        <td><button type="button"  onClick={() => setStateData({ show: true,  oStatus: ofObj.oStatus == 'Active' ? 'Inactive' : 'Active', id: ofObj._id, cpn: ofObj.coupon, errMsg: ''})}  className={ofObj.oStatus == 'Active'? "btn btn-danger" :"btn btn-success"}>{ofObj.oStatus == 'Active' ? 'Inactivate' : 'Activate' }</button> </td>
                                        <td>
                                          <a className='me-2'><i className='fa fa-edit' onClick={() => hashHistory.push(`/customer/offer/update/${ofObj._id}`)}> </i></a>
                                          <a className='me-2'><i className='fa fa-eye' onClick={() => hashHistory.push(`/customer/offer/view/${ofObj._id}`)}> </i></a>
                                          {/* <a className='me-2'><i className='fa fa-trash' onClick={() => setStateData({key: 'del', show: true, id: ofObj._id, cpn: ofObj.coupon, errMsg: ''})}> </i></a> */}
                                        </td>
                                      </tr>
                                    )
                                  }): 
                                  <tr>
                                    <td colSpan={11}>
                                      <div className='text-center'>
                                        <strong>No Data </strong> 
                                      </div>
                                    </td>
                                  </tr>
                                  }
                                </tbody>
                              </table>
                            </div> 
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='card-footer'>
                  <div className='row'>
                    <div className='col-sm-12'>
                      <div className='paginate_button page-item active'>
                        {offersListCount ?
                          <Pagination
                            className='mt-6'
                            activePage={actPgNum}
                            itemsCountPerPage={Number(rLimit)}
                            totalItemsCount={offersListCount}
                            pageRangeDisplayed={5}
                            onChange={handleChangePage}
                          /> : ''}
                      </div>
                      <Modal show={show} onHide={() => setStateData({show: false, errMsg: ''})} className='modal-s'>
                        <Modal.Header closeButton>
                          <Modal.Title>  <p> Status Update</p> </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                          <h5 className="delete_class">Are you sure, you want to {oStatus == 'Active' ? 'Activate' : 'Inactivate'}  <b>{cpn}</b></h5>
                        </Modal.Body>
                        <Modal.Footer>
                          <div className='col-sm-6 col-12 text-right'><p className='text-danger mb-0'>{errMsg}</p></div>
                          <Button variant="warning" onClick={handleStatusUpdate}>Yes</Button>
                          <Button variant="primary" onClick={() => setStateData({show: false, errMsg: ''})}>No</Button>
                        </Modal.Footer>
				              </Modal>
                    </div>
                  </div>
                </div>
                </div>
                
              </div>
            </div>
          
        </div>
      </div>
    </div>
  )
}

export default CustOffersListComponent;