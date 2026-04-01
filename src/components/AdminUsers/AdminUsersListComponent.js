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
import hashHistory from '../../hashHistory';

import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';

import sent from '../../assets/img/sent.png';

class AdminUsersListComponent extends React.Component {
  render() {
    const {show, password, confirmPassword, showPassword, showConfirmPassword, successMessage, errorMessage } = this.props.state;
    const { state, getUsersList, handleChangeSearch, handleKeyInput, handleChangePage, handleChangeLimit, handleEditUser, handleUserActiveStatus, handleUserInActiveStatus, handlePasswordShowHide,
      handleConfirmPasswordShowHide, handleChangePassword, handleChangeUserPassword, closeModal, changePaswword,changeConfirmPassWord } = this.props
    return (
      <div className='main-wrapper'>
        <HeaderComponent />
        <SidebarComponent />
        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="row">
              <div className="col-sm-12">
                <nav className='breadcrumb'>
                  <ol class="breadcrumb mb-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Users</li>
                  </ol>
                </nav>
                <div className="card card-table ">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Admin Users</h4>
                        <a onClick={() => hashHistory.push('/adminuser-create')} className="btn btn-primary float-right veiwbutton"><i className='fas fa-plus'></i> Add
                            User</a>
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
                              <button className='btn btn-default btn-search' onClick={getUsersList}><i className="fas fa-search"></i> </button>
                            </div>
                          </div>
                        </div>
                        <div className='row'>
                          <div className='col-md-12'>
                            <table className="table table-hover table-center mb-0 dataTable no-footer">
                              <thead>
                                <tr>
                                  <th scope='col'>Name</th>
                                  <th>Short Name</th>
                                  <th>User ID</th>
                                  <th>Email</th>
                                  <th>Mobile #</th>
                                  <th>User Type</th>
                                  <th>User Role</th>
                                  <th>Status</th>
                                  <th className="text-right">Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {state.usersList && state.usersList.map((list, index) => {
                                  return (
                                    <tr key={index}>
                                      <td>{list.pName}</td>
                                      <td>{list.mName}</td>
                                      <td>{list.refUID}</td>
                                      <td>{list.emID}</td>
                                      <td>{list.mobCcNum}</td>
                                      <td>{list.uRakam}</td>
                                      <td>{list.uPatra}</td>
                                      <td>{list.uHoda}</td>
                                      <td className="text-right">
                                        <div className='d-flex justify-content-end'>
                                        <a className='me-2'><i className='fa fa-edit' onClick={() => handleEditUser(list._id)}> </i></a>
                                        <div className="actions">
                                          {list.uHoda == 'Active' ? <button type="button"  onClick={() => handleUserActiveStatus(list)}  className="btn btn-sm bg-danger-light mr-2">Inactive</button> :<button type="button" onClick={() => handleUserInActiveStatus(list)} className="btn btn-sm bg-success-light mr-2">Active</button>}
                                        </div>
                                        { 
                                          <a className="table-action table-action4"
                                            onClick={() => handleChangeUserPassword(list)}
                                            data-toggle="tooltip"
                                            title="Update Password">
                                            <i className="fas fa-key" />
                                          </a>
                                          }
                                        </div>
                                      </td>
                                    </tr>
                                  )
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-sm-12 col-md-5">
                              <div className="dataTables_info" id="DataTables_Table_0_info" role="status" aria-live="polite">Showing 1 to 6 of 6 entries</div>
                          </div>
                          <div className="col-sm-12 col-md-7">
                              <div className="dataTables_paginate paging_simple_numbers" id="DataTables_Table_0_paginate">
                              {state.usersListCount &&
                                <Pagination
                                  className='pagination'
                                  activePage={state.actPgNum}
                                  itemsCountPerPage={state.rLimit}
                                  totalItemsCount={state.usersListCount}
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
    );
  }
}

export default AdminUsersListComponent;