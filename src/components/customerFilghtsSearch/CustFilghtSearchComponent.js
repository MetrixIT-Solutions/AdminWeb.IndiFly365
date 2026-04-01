/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import { React, Component } from 'react';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import hashHistory from '../../hashHistory';

import Button from 'react-bootstrap/Button';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import moment from 'moment';

// import sent from '../../assets/img/sent.png';

class CustFilghtSearchComponent extends Component {
  render() {
    const { dateType, isCalenderEdit, fromDate, toDate, minimumDate, ClearButton, showFromDate, showToDate } = this.props.state
    const { state, getfightSearchList, handleChangeSearch, handleKeyInput, handleChangePage, handleChangeLimit, filterDateChange, handleCalenderOpen, handleClose, handleDateChange, handleCalenderSubmit, handleToDateChange, handleClearButton } = this.props
    let currentDate = new Date();
    const remDate = currentDate.setDate(currentDate.getDate() - 15);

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
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/admincustomer')} >Admin Customer </a></li>
                    <li class="breadcrumb-item active" aria-current="page">Flight Search List</li>
                  </ol>
                </nav>
                <div className="card card-table">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col-md-4">
                        <h4 className="card-title float-left mt-2">Flight Search List</h4>
                      </div>
                        <div className="col-md-8">
                          <div className='d-flex justify-content-end'>
                          <div className='form-group mb-0 mr-3'>
                              {
                                ClearButton  ?
                              <div className='row'>
                                <div className='col-md-5'>
                                  <div className='form-group'>
                                    <input className='form-control' type='text' value={showFromDate}/>
                                  </div>
                                </div>
                                  <div className='col-md-5'>
                                    <div className='form-group'>
                                      <input className='form-control' type='text' value={showToDate}/>
                                    </div>
                                  </div>
                                  <div className='col-md-2'>
                                  <button className='btn btn-success' onClick={handleClearButton}>Clear</button>
                                  </div>
                                  </div>  :
                                  <div className='form-group mb-0'>
                                    <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-control' value={dateType} onChange={filterDateChange}>
                                      <option value='Today'>Today</option>
                                      <option value='Yesterday'>Yesterday</option>
                                      <option value='Week'>Week</option>
                                      <option value='seven'>last 7 days</option>
                                      <option value='fifteen'>last  15 days</option>
                                    </select>
                                  </div>
                              }
                          </div>
                          <div className='form-group mb-0'>
                            <button className='btn btn-success veiwbutton' onClick={handleCalenderOpen}>Calender</button>
                          </div>
                          </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-body booking_card">
                    <div className="table-responsive">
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
                              <button className='btn btn-default btn-search' onClick={getfightSearchList}><i className="fas fa-search"></i> </button>
                            </div>
                          </div>
                        </div>
                        <div className='row'>
                          <div className='col-md-12'>
                            <table className="table table-hover table-center mb-0 dataTable no-footer">
                              <thead>
                                <tr>
                                  <th scope='col'>Name</th>
                                  <th>Mobile</th>
                                  <th>Email</th>
                                  <th>Search Type</th>
                                  <th>Onward-From</th>
                                  <th>Onward-To</th>
                                  <th>Onward Departure</th>
                                  <th>Return-From</th>
                                  <th>Return-To</th>
                                  <th>Return Departure</th>
                                  <th>Cabin-Class</th>
                                  <th>Packs-Info</th>
                                  <th>CreatedAt</th>

                                  {/* <th className="text-right">Actions</th> */}
                                </tr>
                              </thead>
                              <tbody>
                                {state.fightSearchList && state.fightSearchList.length > 0 ? state.fightSearchList.map((list, index) => {
                                  return (
                                    <tr key={index}>
                                      <td>{list.name}</td>
                                      <td>{list.mobCcNum}</td>
                                      <td>{list.email}</td>
                                      <td>{list.travelType}</td>
                                      <td>{list.routeInfos && list.routeInfos[0].fCity + '(' + (list.routeInfos && list.routeInfos[0].fAirportCode) + ')'}</td>
                                      <td>{list.routeInfos && list.routeInfos[0].tCity + '(' + (list.routeInfos && list.routeInfos[0].tAirportCode) + ')'}</td>
                                      <td>{list.routeInfos && list.routeInfos[0].tDate}</td>
                                      <td>{list.travelType == 'One Way' ? '' : list.routeInfos && list.routeInfos[list.routeInfos.length - 1].fCity + '(' + (list.routeInfos && list.routeInfos[list.routeInfos.length - 1].fAirportCode) + ')'}</td>
                                      <td>{list.travelType == 'One Way' ? '' : list.routeInfos && list.routeInfos[list.routeInfos.length - 1].tCity + '(' + (list.routeInfos && list.routeInfos[list.routeInfos.length - 1].tAirportCode) + ')'}</td>
                                      <td>{list.travelType == 'One Way' ? '' : list.routeInfos && list.routeInfos[list.routeInfos.length - 1].tDate}</td>
                                      <td>{list.cabinClass}</td>
                                      <td>{list.paxInfo?.adult + 'A/' + ' ' + list.paxInfo?.child + 'C/' + ' ' + list.paxInfo?.infant + 'I'}</td>
                                      <td>{list.cDtStr}</td>
                                      <td className="text-right">
                                        <div className='row justify-content-end align-items-center'>
                                        </div>
                                      </td>
                                    </tr>
                                  )
                                }) :
                                <tr>
                                  <td colSpan={14}>
                                    <div className='no-data text-center my-2'>
                                      <h6>No Data</h6>
                                    </div>
                                  </td>
                                </tr>
                                }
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
                                {state.flightSearchListCount > 0 &&
                                  <Pagination
                                    className='mt-0'
                                    activePage={state.actPgNum}
                                    itemsCountPerPage={state.rLimit}
                                    totalItemsCount={state.flightSearchListCount}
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

        </div>
        <Modal show={isCalenderEdit} onHide={() => { handleClose() }}>
          <Modal.Header closeButton>
            <Modal.Title>Change Date</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className='from-group'>
              <div className='from-control-label'>From Date</div>
              <DatePicker
                selected={fromDate}
                className='form-control'
                monthsShown={1}
                maxLength="10"
                showIcon
                peekNextMonth
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                maxDate={remDate}
                placeholderText='From Date'
                value={fromDate ? moment(fromDate).format('DD-MM-YYYY') : ''}
                onChange={(e) => handleDateChange(e)}
              />
            </div>

            <div className='from-group'>
              <div className='from-control-label'>To Date</div>
              <DatePicker
                selected={toDate}
                className='form-control'
                monthsShown={1}
                maxLength="10"
                showIcon
                peekNextMonth
                showMonthDropdown
                showYearDropdown
                placeholderText='To Date'
                value={toDate ? moment(toDate).format('DD-MM-YYYY') : ''}
                dropdownMode="select"
                maxDate={minimumDate}
                minDate={fromDate}
                onChange={(e) => handleToDateChange(e)}
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <button onClick={() => { handleClose() }} className='btn btn-danger'>Close</button>
            <Button className='btn btn-success' onClick={handleCalenderSubmit}>Submit</Button>
          </Modal.Footer>
        </Modal>
      </div>
    );
  }
}

export default CustFilghtSearchComponent;