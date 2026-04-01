/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Pagination from 'react-js-pagination';
import hashHistory from '../../hashHistory';
import Modal from 'react-bootstrap/Modal';

import Button from 'react-bootstrap/Button';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import traveller from '../../../public/icons/traveler.png';
import ticket from '../../../public/icons/ticket.png';

import sent from '../../assets/img/sent.png';

class AdminCustomerListComponent extends React.Component {
  render() {
    const {show1, show, password, confirmPassword, showPassword, showConfirmPassword, errorMessage, successMessage, status, userAc, oldEid} = this.props.state;
    const { state, getCustomerList, handleChangeSearch, handleKeyInput, handleChangePage, handleChangeLimit, handleEditUser,  handleBooking, handleChangeUserPassword,
      changePaswword, changeConfirmPassWord, handlePasswordShowHide, closeModal, handleConfirmPasswordShowHide, handleChangePassword, handleStatusChange, setStateData, closeModal1, handleStatusUpdate, handleTravellerList } = this.props
    return (
      <div className='main-wrapper'>
        <HeaderComponent />
        <SidebarComponent />
        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="row">
              <div className="col-sm-12">
                <nav className='--bs-breadcrumb-divider breadcrumb  mb-0 ' >
                  <ol class="breadcrumb mb-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Customers</li>
                  </ol>
                </nav>
                <div className="card card-table">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Customers Users</h4>
                        <a onClick={() => hashHistory.push('/adminCustomer-create')} className="btn btn-primary float-right veiwbutton"><i className='fas fa-plus'></i> Add Customer</a>
                      </div>
                    </div>
                  </div>
                  <div className="card-body booking_card">
                    <div className='table-responsive'>
                      <div id='datatables-reponsive_filter' className='dataTables_wrapper dt-bootstrap4 no-footer'>
                        <div className="row">
                          <div className="col-sm-12 col-md-9">
                            <div className="dataTables_length" id="DataTables_Table_0_length">
                              <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='custom-select custom-select-sm form-control form-control-sm' value={state.rLimit} onChange={handleChangeLimit}>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                              </select> entries </label>
                            </div>
                          </div>
                          <div className="col-sm-12 col-md-3">
                            <div className='form-group'>
                              <input type='search' className='form-control' placeholder='Search' aria-controls='datatables-reponsive' onKeyPress={handleKeyInput} value={state.searchStr} onChange={handleChangeSearch} />
                              <button className='btn btn-default btn-search' onClick={getCustomerList}><i className="fas fa-search"></i> </button>
                            </div>
                          </div>
                        </div>
                        <div className='row'>
                          <div className='col-md-12'>
                            <table className="table table-hover table-center mb-0 dataTable no-footer">
                              <thead>
                                <tr>
                                <th scope='col'>userType</th>
                                  <th scope='col'>Name</th>
                                  <th>Short Name</th>
                                  <th>Country</th>
                                  <th>User ID</th>
                                  <th>Email</th>
                                  {/* <th>IT-Serve MemberId</th> */}
                                  <th>Mobile #</th>
                                  <th>Status</th>
                                  <th className="text-right">Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {state.CustomerList && state.CustomerList.map((list, index) => {
                                  return (
                                    <tr key={index}>
                                    <td>{list.userType}</td>
                                      <td>{list.fName}</td>
                                      <td>{list.lName}</td>
                                      <td>{list.desam}</td>
                                      <td>{list.refUID}</td>
                                      <td>{list.emID}</td>
                                      {/* <td>{list.memberId}</td> */}
                                      <td>{list.mobCcNum}</td>
                                      <td>{list.uHoda}</td>
                                      <td className="text-right">
                                        <div className='row justify-content-end align-items-center'>
                                          <a className='me-2'><i className='fa fa-edit' title='Customer Edit' onClick={() => handleEditUser(list._id)}> </i></a>
                                          <a className='me-2'><i className='fas fa-key' title="Update Password" onClick={() => handleChangeUserPassword(list)}> </i></a>
                                          <a className='me-2'><i className='' title="Update Status"><button className="btn btn-sm btn-success" onClick={() => handleStatusChange(list)}>Status</button> </i></a>
                                          <a onClick={() => handleBooking(list._id)} >
                                          <img src = {ticket} alt='ticket' title='Customer Booking' width= '28'/>
                                          </a>
                                          <a onClick={() => handleTravellerList(list._id)} >
                                          <img src = {traveller} alt='traveller' title='Customer TravellerList' width= '28'/>
                                          </a>
                                        </div>
                                      </td>
                                    </tr>
                                  )
                                })}
                              </tbody>
                            </table>
                            {state.CustomerList == 0 && <div className='row'> <div className='col-sm-12 '><p>No data</p></div></div>}
                          </div>
                        </div>
                        <div className='row'>
                          <div className="col-sm-12 col-md-5">
                            <div className="dataTables_info" id="DataTables_Table_0_info" role="status" aria-live="polite">Showing 1 to 6 of 6 entries</div>
                          </div>
                          <div className="col-sm-12 col-md-7">
                            <div className="dataTables_paginate paging_simple_numbers" id="DataTables_Table_0_paginate">
                              {state.CustomerListCount > 0 &&
                                <Pagination
                                  className='pagination'
                                  activePage={state.actPgNum}
                                  itemsCountPerPage={state.rLimit}
                                  totalItemsCount={state.CustomerListCount}
                                  pageRangeDisplayed={5}
                                  onChange={handleChangePage}
                                />}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Modal show={show} >
              <Modal.Body>
                <div className='text-right' style={{ justifyContent: 'flex-center' }}>
                  <a onClick={closeModal}><span><i className='fas fa-times' /></span></a>
                </div>
                {/* <h2 >{t`lanCommonLabelDeleteNote`}</h2> */}
                <div className='form-group'>
                  <label className='form-control-label'>Password </label>
                  <input type={showPassword ? 'text' : 'password'} onChange={(e) =>changePaswword(e)} className='form-control' id='password' value={password}
                    maxLength={20} />
                  <i className={showPassword ? 'far fa-eye' : 'far fa-eye-slash'} onClick={handlePasswordShowHide} style={{ position: 'absolute', bottom: 14, right: 10, zIndex: 99 }} />
                </div>
                <div className='form-group'>
                  <label className='form-control-label'>Confirm Password </label>
                  <input type={showConfirmPassword ? 'text' : 'password'} onChange={(e) =>changeConfirmPassWord(e)} className='form-control' id='password' value={confirmPassword}
                    maxLength={20} />
                  <i className={showConfirmPassword ? 'far fa-eye' : 'far fa-eye-slash'} onClick={handleConfirmPasswordShowHide} style={{ position: 'absolute', bottom: 14, right: 10, zIndex: 99 }} />
                </div>
                <p className='text-danger'>{errorMessage}</p>
                <p className='text-success'>{successMessage}</p>
              </Modal.Body>
              <Modal.Footer>
                <Button className='btn btn-primary mr-2' onClick={handleChangePassword}>Update</Button>
                <Button className='btn btn-danger' onClick={closeModal}>Close</Button>
              </Modal.Footer>
            </Modal>

            {/* status update*/}

            <Modal show={show1} >
              <Modal.Body>
                <div className='text-right' style={{ justifyContent: 'flex-center' }}>
                  <a onClick={closeModal1}><span><i className='fas fa-times' /></span></a>
                </div>
                {/* <h2 >{t`lanCommonLabelDeleteNote`}</h2> */}
                <div className='form-group'>
                  <label className='form-control-label'>Change Status</label>
                  <select className='form-control' value={status} onChange={(e) => setStateData({ status: e.target.value, errorMessage: '' })} placeholder='Status' >
                    <option value='Active'>Active</option>
                    <option value='Inactive'>Inactive</option>
                    <option value='Hold'>Hold</option>
                    <option value='Blocked'>Blocked</option>
                  </select>
                </div>
                <p className='text-danger'>{errorMessage}</p>
                <p className='text-success'>{successMessage}</p>
              </Modal.Body>
              <Modal.Footer>
                <Button className='btn btn-primary mr-2' onClick={handleStatusUpdate}>Update</Button>
                <Button className='btn btn-danger' onClick={closeModal1}>Close</Button>
              </Modal.Footer>
            </Modal>

            <div id="delete_asset" className="modal fade delete-modal" role="dialog">
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-body text-center">
                    <img src={sent} alt="alert" width="50" height="46" />
                    <h3 className="delete_class">Are you sure want to delete this Asset?</h3>
                    <div className="m-t-20"> <a className="btn btn-white" data-dismiss="modal">Close</a>
                      <button type="button" className="btn btn-danger">Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AdminCustomerListComponent;