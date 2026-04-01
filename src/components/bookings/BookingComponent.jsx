
/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import hashHistory from '../../hashHistory';
import localForage from '../../hooks/localForage';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import { PostAdminCustomersBookingsList, PostAdminCustomersBookingCancel } from '../../actions/login/adminCustomer/Action';


const BookingComponent = (props) => {
  const [key, setKey] = useState('Upcoming');
  const [bookingsList, setBookingsList] = useState([]);
  const [bookingsListCount, setBookingsListCount] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [rLimit, setRLimit] = useState(10);
  const [statusModal, setStatusModal] = useState(false);
  const [itemData, setItemData] = useState({});
  const [errMsg, setErrMsg] = useState('');

  useEffect(() => {
    postUserBookings(key, activePage, rLimit);
  }, []);

  const postUserBookings = async(status, actPgNum, pageLimit) => {
    const reqBody = { status, id: props.recordId, actPgNum, pageLimit: Number(pageLimit) }
    props.PostAdminCustomersBookingsList(reqBody, async(resObj) => {
      if (resObj.status == '200') {
        setBookingsList(resObj.resData.result.bookingsList);
        setBookingsListCount(resObj.resData.result.bookingsListCount);
        await localForage.setItem('bookingData', resObj.resData.result.bookingsList);
      } else {
        setBookingsList([]);
        setBookingsListCount(0);
      }
    })
  }

  const handleChangeLimit = (e) => {
    setRLimit(e.target.value);
    setActivePage(1);
    postUserBookings(key, 1, e.target.value);
  }

  const setTabs = (k) => {
    setKey(k);
    postUserBookings(k, 1, 10);
  }

  const handleViewDetailsClick = (id) => {
    hashHistory.push(`/booking-view-details/${id}`)
  }
  
  const handleStatusUpdate = (item) => {
    setItemData(item);
    setStatusModal(true)
  }

  const handleUpdateStatus = () => {
    const reqBody = { itemData }
    props.PostAdminCustomersBookingCancel(reqBody, (resObj) => {
      if (resObj.status == "200") {
        setItemData({});
        setStatusModal(false);
        setErrMsg("");
        postUserBookings(key, activePage, rLimit);
      } else {
        setErrMsg("Update Failed")
      }
    })
  }

  const handleChangePage = (pgNum) => {
    setActivePage(pgNum);
    postUserBookings(key, pgNum, rLimit);
  }

  return (
    <main >
      <HeaderComponent />

      <SidebarComponent />

      <div className="page-wrapper bookings-section">
        <div className="content container-fluid">
          <div className='row'>
            <div className='col-12'>
              <nav className='--bs-breadcrumb-divider breadcrumb  mb-0 ps-0' >
                <ol class="breadcrumb mb-0 ps-0">
                  <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                  <li class="breadcrumb-item" ><a onClick={()=> hashHistory.push('/admincustomer')} >Customers</a></li>
                  <li class="breadcrumb-item active" aria-current="page">Customer Bookings</li>
                </ol>
              </nav>
              <div className='card'>
                <div className='card-header'>
                  <div className="row align-items-center">
                    <div className="col">
                      <h4 className="card-title float-left mt-2">Customer Bookings</h4>
                    </div>
                  </div>
                </div>
                <div className='card-body'>
                  <div className='table-responsive'>
                    <div id='datatables-reponsive_filter' className='dataTables_wrapper dt-bootstrap4 no-footer'>
                      <div className="row">
                        <div className="col-sm-12 col-md-9">
                          <div className="dataTables_length mb-3" id="DataTables_Table_0_length">
                            <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='custom-select custom-select-sm form-control form-control-sm' value={rLimit} onChange={handleChangeLimit}>
                            <option value={1}>1</option>
                            <option value={2}>2</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                          </select> Pagelimit </label>
                          </div>
                        </div>
                      </div>
                      <div className='row'>
                        <div className='col-12 col-lg-12'>
                          <Tabs
                            id="controlled-tab-example"
                            activeKey={key}
                            onSelect={(k) => setTabs(k)}
                          >
                            <Tab eventKey='Upcoming' title="Upcoming">
                            </Tab>
                            <Tab eventKey='Cancelled' title="Cancelled">
                            </Tab>
                            <Tab eventKey='Completed' title="Completed">
                            </Tab>
                          </Tabs>
                          {bookingsList.length > 0 ?
                            <div>
                              {bookingsList && bookingsList.length > 0 && bookingsList.map((list, i) => {
                                const routeLength = list?.routeInfos.length;
                                const fromRoute = list?.routeInfos[0].fcaCity
                                const toRoute = list.routeType == 'Round Trip' ? list?.routeInfos[routeLength - 1].fcaCity : list?.routeInfos[routeLength - 1].tcaCity;
                                const key = list.bStatus == 'Upcoming' ? 'Cancel' : null;
                                return <div key={list._id}>
                                  <div className='card'>
                                    <div className='review-section'>
                                      <div className="review_box">
                                        <div className="flight_detail">
                                          <div className="row">
                                            <div className="col-md-6 d-flex">
                                              <div className="today">
                                                <div className="today-piece  top  day">{moment(list.tstartDate).format('YYYY')}</div>
                                                <div className="today-piece  middle  month">{moment(list.tstartDate).format('MMM')}</div>
                                                <div className="today-piece  middle  date">{moment(list.tstartDate).format('Do')}</div>
                                              </div>
                                              <div className="airport-part">
                                                <div className="airport-name text-left">
                                                  {(list.routeType == 'Round Trip' || list.routeType == 'Multicity') ? <h6>{fromRoute} ⇄ {toRoute} </h6> : <h6>{fromRoute} → {toRoute} </h6>}
                                                  <p className='mb-2'>Booking Date: <span>{moment(list.cDtStr).format('Do MMM, YYYY')}</span></p>
                                                  <p className='mb-2'>PNR: {list?.routeInfos[0].pnrNum} </p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="col-md-3">
                                              <div className="my-3">
                                                <div className='text-left'>
                                                  <h6 className='mb-2'>Adult: {list.paxInfo.adult}</h6>
                                                  {list.paxInfo.child !== '0' ? <h6 className='mb-2'>Child: <span>{list.paxInfo.child}</span></h6> : null}
                                                  {list.paxInfo.infant !== '0' ? <h6 className='mb-2'>Infant: <span>{list.paxInfo.infant}</span></h6> : null}
                                                  {list.paxInfo.infantOnSeat !== '0' ? <h6 className='mb-2'>Infant On Seat: <span>{list.paxInfo.infantOnSeat}</span></h6> : null}
                                                </div>
                                              </div>
                                            </div>
                                            <div className="col-md-3">
                                              <div className="duration">
                                                <div className='text-right'>
                                                  <p className="media-heading mb-2">Trip ID: {list.bookingId}</p>
                                                  <h6 className='mb-2'>Amount Paid: <span><strong>{list?.currency} {list.bAmt}</strong></span></h6>
                                                  <div className="d-flex flex-wrap justify-content-end mt-2">
                                                  <a onClick={() => handleViewDetailsClick(list._id)} className='btn btn-primary rounded me-3' >View details</a>
                                                  {list.bStatus === 'Upcoming' && <a onClick={() => handleStatusUpdate(list)} className='btn btn-solid btn-danger rounded' >Cancel</a>}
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
                              })}
                            </div>
                            : <div className='no-data'>
                              <h5>No Bookings</h5>
                            </div>
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='paginate_button page-item active'>
            {bookingsListCount > 0 &&
              <Pagination
                className='mt-0'
                activePage={activePage}
                itemsCountPerPage={Number(rLimit)}
                totalItemsCount={bookingsListCount}
                pageRangeDisplayed={5}
                onChange={handleChangePage}
              />}
          </div>
        </div>
      </div>
      <Modal show={statusModal} onHide={() => { setStatusModal(false), setItemData({}), setErrMsg('') }} className='modal-s'>
        <Modal.Header closeButton>
          <Modal.Title>Customer Booking Status Update</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure, You want to cancel the booking <h6>{itemData.bookingId}</h6></p>
        </Modal.Body>
        <Modal.Footer>
          <p className='text-danger'>{errMsg}</p>
          <Button variant="primary" onClick={handleUpdateStatus}>
            Yes
          </Button>
          <Button variant="secondary" onClick={() => { setStatusModal(false), setItemData({}), setErrMsg('') }}>
            No
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}

const mapStateToProps = (state) => { return {} };

const mapDistachToProps = (dispatch) => {
  return {
    PostAdminCustomersBookingsList: (body, callback) => dispatch(PostAdminCustomersBookingsList(body, callback)),
    PostAdminCustomersBookingCancel: (body, callback) => dispatch(PostAdminCustomersBookingCancel(body, callback))
  };
};

export default connect(mapStateToProps, mapDistachToProps)(BookingComponent);