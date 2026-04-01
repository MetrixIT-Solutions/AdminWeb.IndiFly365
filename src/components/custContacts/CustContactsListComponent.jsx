/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import Pagination from 'react-js-pagination';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import hashHistory from '../../hashHistory';

import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';

class CustContactsListComponent extends Component {
  render() {
    const { keyStatus, dateType, statusCountList , userObj, show1, status, CustStatusNotes, message, errorMessage, successMessage, viewModal, viewObj, sType} = this.props.state;
    const openData = statusCountList.length ? statusCountList.find(item => item._id == 'Open') : {};
    const inreviewData = statusCountList.length ? statusCountList.find(item => item._id == 'Inreview') : {};
    const ticketedData = statusCountList.length ? statusCountList.find(item => item._id == 'Ticketed') : {};
    const inprocessData = statusCountList.length ? statusCountList.find(item => item._id == 'Inprocess') : {};
    const closedData = statusCountList.length ? statusCountList.find(item => item._id == 'Closed') : {};

    const { state, getAdminCustContactsList, handleChangeSrarch, handleChangePage, handleChangeLimit, setTab, filterDateChange, handleKeyInput, setStatusContactsTabs, custContactStatusUpdate, handleStatusUpdate, closeModal, setStateData } = this.props;
    return (
      <div className='main-wrapper'>
        <HeaderComponent />
        <SidebarComponent />
        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className='row'>
              <div className="col-sm-12">
                <nav className='breadcrumb'>
                  <ol class="breadcrumb mb-0">
                    <li class="breadcrumb-item"><a onClick={() => hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Contacts List</li>
                  </ol>
                </nav>
                <div className='card card-table '>
                  <div className='card-header'>
                    <div className='row align-items-center'>
                      <div className='col'>
                        <h4 className="card-title float-left mt-2">Contacts List</h4>
                        <div className='form-group mb-0 float-right'>
                            <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-control' value={dateType} onChange={filterDateChange}>
                              <option value='All'>Date Types</option>
                              <option value='Today'>Today</option>
                              <option value='Yesterday'>Yesterday</option>
                              <option value='Week'>Week</option>
                            </select>
                          </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-body booking_card">
                    <div className='counts'>
                      <div className='row'>
                        <div className='col-md-10'>
                          <div className='row'>
                            <div className='col-md-2'>
                              <div className='card bg-gray'>
                                <div className='card-body p-3'>
                                  <h6>Open</h6>
                                  <h5 className="card_widget_header">{openData && openData._id ? openData.count : 0}</h5>
                                </div>
                              </div>
                            </div>
                            <div className='col-md-2'>
                              <div className='card bg-gray'>
                                <div className='card-body p-3'>
                                  <h6>Inreviews</h6>
                                  <h5 className="card_widget_header">{inreviewData && inreviewData._id ? inreviewData.count : 0}</h5>
                                </div>
                              </div>
                            </div>
                            <div className='col-md-2'>
                              <div className='card bg-gray'>
                                <div className='card-body p-3'>
                                  <h6>Ticketed</h6>
                                  <h5 className="card_widget_header">{ticketedData && ticketedData._id ? ticketedData.count : 0}</h5>
                                </div>
                              </div>
                            </div>
                            <div className='col-md-2'>
                              <div className='card bg-gray'>
                                <div className='card-body p-3'>
                                  <h6>Inprocess</h6>
                                  <h5 className="card_widget_header">{inprocessData && inprocessData._id ? inprocessData.count : 0}</h5>
                                </div>
                              </div>
                            </div>
                            <div className='col-md-2'>
                              <div className='card bg-gray'>
                                <div className='card-body p-3'>
                                  <h6>Closed</h6>
                                  <h5 className="card_widget_header">{closedData && closedData._id ? closedData.count : 0}</h5>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Tabs
                      activeKey={keyStatus}
                      onSelect={(k) => setStatusContactsTabs(k)}
                      className='tab-design-submain'
                    >
                      <Tab eventKey='Open' title='Open' ></Tab>
                      <Tab eventKey='Inreview' title='Inreviews' ></Tab>
                      <Tab eventKey='Ticketed' title='Ticketed' ></Tab>
                      <Tab eventKey='Inprocess' title='Inprocess' ></Tab>
                      <Tab eventKey='Closed' title='Closed' ></Tab>
                    </Tabs>
                    {/* } */}
                    <div className="table-responsive">
                      <div className="row">
                        <div id='datatables-reponsive_filter' className='dataTables_wrapper dt-bootstrap4 no-footer'>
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
                        </div>
                        <table className="table table-hover table-center mb-0 dataTable no-footer">
                          <thead>
                            <tr>
                              <th>Contact Name</th>
                              <th>Mobile Number</th>
                              <th>Enquiry</th>
                              <th>Email</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {state.admnCustomersCnctsList && state.admnCustomersCnctsList.length > 0 ? state.admnCustomersCnctsList.map((list, index) => {
                              return (
                                <tr key={index}>
                                  <td>{list.name}</td>
                                  <td>{list.mobNum}</td>
                                  <td>{list.enquiry}</td>
                                  <td>{list.emID}</td>
                                  <td>{list.cStatus}</td>
                                  <td>
                                    {<a className="table-action table-action4 p-2"
                                      // onClick={() => getAdminCustContactsList(list)}
                                      data-toggle="tooltip" title="Call Log View">
                                      {/* <i className="fa-solid fa-eye" /> */}
                                      <a className='me-2'><i className='' title="Update Status"><button onClick={() => handleStatusUpdate(list)}>Status</button> </i></a>
                                      <a onClick={() => setStateData({ viewObj: list, viewModal: true },)} className='btn btn-primary btn-sm rounded ' ><i className="fa-solid fa-eye " ></i></a>

                                    </a>}
                                  </td>
                                </tr>
                              )
                            }) : 
                            <tr>
                              <td colSpan={6}>
                              <div className='no-data text-center m-3'>
                                <h6>No Data</h6>
                              </div>
                              </td>
                            </tr>
                            }
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className='card-footer'>
                    <div className='row'>
                      <div className='col-sm-12'>
                        <div className='paginate_button page-item active'>
                          {state.admnCustomersCnctsListCount > 0 &&
                            <Pagination
                              className='mt-0'
                              activePage={state.actPgNum}
                              itemsCountPerPage={state.rLimit}
                              totalItemsCount={state.admnCustomersCnctsListCount}
                              pageRangeDisplayed={5}
                              onChange={handleChangePage}
                            />}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* status update*/}
              <Modal show={show1} >
                <Modal.Body>
                  <div className='text-right' style={{ justifyContent: 'flex-center' }}>
                    <a onClick={closeModal}><span><i className='fas fa-times' /></span></a>
                  </div>
                  <div>Name: {userObj.name} | Mobile Number: {userObj.mobNum} | Email:  {userObj.emID}</div>

                  {/* <h2 >{t`lanCommonLabelDeleteNote`}</h2> */}
                  <div className='form-group'>
                    <label className='form-control-label'>Status</label>
                    <select className='form-control' value={status} onChange={(e) => setStateData({ status: e.target.value, errorMessage: '' })} placeholder='Status' >
                      <option value='Open'>Open</option>
                      <option value='Inreview'>Inreview</option>
                      <option value='Ticketed'>Ticketed</option>
                      <option value='Inprocess'>Inprocess</option>
                      <option value='Closed'>Closed</option>
                    </select>
                  </div>
                  {status == 'Ticketed' &&
                    <div className='form-group'>
                      <label className='form-control-label'>Services you really want:<span className='text-danger'>*</span></label>
                      <select className='form-control' value={sType} onChange={(e) => setStateData({ sType: e.target.value, errorMessage: '' })} placeholder='Services you really want:' >
                        <option value=''>Select </option>
                        <option value='Login'>Login</option>
                        <option value='Booking'>Booking</option>
                        <option value='Payments'>Payments</option>
                        <option value='Ticket'>Ticket</option>
                        <option value='Fare'>Fare</option>
                        <option value='Others'>Others</option>
                      </select>
                    </div>}
                  <div className="form-group">
                    <div className="form-group">
                      <label>Notes</label>
                      <textarea className="form-control" value={CustStatusNotes} onChange={(e) => setStateData({ CustStatusNotes: e.target.value, errorMessage: '' })} placeholder='Notes' />
                    </div>
                  </div>
                  <div className="form-group">
                    <div className="form-group">
                      <label>Customer Message</label>
                      <textarea className="form-control" value={message} onChange={(e) => setStateData({ message: e.target.value, errorMessage: '' })} placeholder='message' />
                    </div>
                  </div>
                  <p className='text-danger'>{errorMessage}</p>
                  <p className='text-success'>{successMessage}</p>
                </Modal.Body>
                <Modal.Footer>
                  <Button className='btn btn-primary mr-2' onClick={custContactStatusUpdate}>Update</Button>
                  <Button className='btn btn-danger' onClick={closeModal}>Close</Button>
                </Modal.Footer>
              </Modal>
            </div>
          </div>
        </div>
        <Modal centered show={viewModal} onHide={() => setStateData({ viewModal: false, bookingType: false, name: '', mobileNum: '', date: '', email: '', mobileNum: '', bookingStatus: 'Confirmed', occasionType: 'BirthDay', timings: '11.30 AM', message: '', vegQty: 0, nonVegQty: 0, childQty: 0, totalPrice: 0, mainVegAmount: 0, mainNonVegAmount: 0, mainChildAmount: 0, disc: '', bookingType: '' })} className='modal-s'>
          <Modal.Header closeButton className='border-bottom'>
            <Modal.Title className='page-title'>Contact View</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="row">
              <div className='col-md-12 '>
                <div className='card shadow-none border-bottom-gray-1 mb-0'>
                  {/* <div className='card-header bg-soft-violet px-0'>
                <h5 className='mb-0'>Customer Details</h5>
              </div> */}
                  <div className='card-body px-0 py-2'>
                    <div className='row each-row'>
                      <div className='col-6'>
                        <label >Name</label>
                      </div>
                      <div className='col-6'>
                        <label className='heading'>{viewObj.name}</label>
                      </div>
                    </div>
                    <div className='row each-row'>
                      <div className='col-6'>
                        <label >Mobile Number</label>
                      </div>
                      <div className='col-6'>
                        <label className='heading'>{viewObj.mobCc + ' ' + viewObj.mobNum}</label>
                      </div>
                    </div>
                    <div className='row each-row'>
                      <div className='col-6'>
                        <label >Email</label>
                      </div>
                      <div className='col-6'>
                        <a href={`mailto:${viewObj.emID}`} className='heading'>{viewObj.emID}</a>
                      </div>
                    </div>
                    <div className='row each-row'>
                      <div className='col-6'>
                        <label>Enquiry</label>
                      </div>
                      <div className='col-6'>
                        <label className='heading'>{viewObj.enquiry}</label>
                      </div>
                    </div>
                    <div className='row each-row'>
                      <div className='col-6'>
                        <label>Status</label>
                      </div>
                      <div className='col-6'>
                        <label className='heading'>{viewObj.cStatus}</label>
                      </div>
                    </div>
                    <div className='row each-row'>
                      <div className='col-6'>
                        <label>PNR</label>
                      </div>
                      <div className='col-6'>
                        <label className='heading'>{viewObj.pnrNo}</label>
                      </div>
                    </div>
                    <div className='row each-row'>
                      <div className='col-6'>
                        <label>Message</label>
                      </div>
                      <div className='col-6'>
                        <label className='heading'>{viewObj.notes}</label>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={() => setStateData({ viewModal: false })}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    )
  }
}

export default CustContactsListComponent;