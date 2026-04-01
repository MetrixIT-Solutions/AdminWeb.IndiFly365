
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
import { PostCustomersFlightBookingsList, PostCustomersSendBookingConfirmationMail } from '../../actions/bookings/CustBookingsAction';
import { PostAdminCustomersBookingCancel } from '../../actions/login/adminCustomer/Action';

const CustBookingsListComponent = (props) => {
  const [key, setKey] = useState('Confirmed');
  const [bookingsList, setBookingsList] = useState([]);
  const [bookingsListCount, setBookingsListCount] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [rLimit, setRLimit] = useState(10);
  const [statusModal, setStatusModal] = useState(false);
  const [modal, setModal] = useState(false);
  const [itemData, setItemData] = useState({});
  const [errMsg, setErrMsg] = useState('');
  const [reason, setReason] = useState('');
  const [email, setEmail] = useState('');
  const [bType, setBType] = useState('Regular');

  useEffect(() => {
    postUserBookings(key, activePage, rLimit);
  }, []);

  const postUserBookings = async (status, actPgNum, pageLimit) => {
    const sort = status == 'Upcoming' ? { tDtStr: 1 } : { cDtStr: -1 };
    const reqBody = { status, sort, actPgNum, pageLimit: Number(pageLimit) }
    props.PostCustomersFlightBookingsList(reqBody, async (resObj) => {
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

  const handlesetBType = (key) => {
    const bkey = key == 'Employer' ? 'Hold' : 'Regular' ? 'Confirmed' : k
    setTabs(bkey);
    setBType(key);
  }
  const handleViewDetailsClick = (id) => {
    hashHistory.push(`/booking-view-details/${id}`)
  }

  const handleStatusUpdate = (item) => {
    setItemData(item);
    setStatusModal(true)
  }

  const handleUpdateStatus = () => {
    if (!reason.trim()) {
      setErrMsg("Reason is required");
    } else {
      const reqBody = { itemData, reason }
      props.PostAdminCustomersBookingCancel(reqBody, (resObj) => {
        if (resObj.status == "200") {
          setItemData({});
          setStatusModal(false);
          setErrMsg("");
          setReason('');
          postUserBookings(key, activePage, rLimit);
        } else {
          setErrMsg("Update Failed")
        }
      });
    }
  }

  const handleChangePage = (pgNum) => {
    setActivePage(pgNum);
    postUserBookings(key, pgNum, rLimit);
  }

  const handleSendMailModal = (item) => {
    setItemData(item);
    setModal(true);
    setEmail(item.eEmail);
    setErrMsg("");
  }

  const handleSendConfirmationMail = (bookingId) => {
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    if (!email) {
      setErrMsg('Email is required');
    } else if (email && !emailValid.test(email)) {
      setErrMsg('Invalid  Email');
    } else {
      const reqBody = { bookingId, email };
      props.PostCustomersSendBookingConfirmationMail(reqBody, (resObj) => {
        if (resObj.status == "200") {
          setItemData({});
          setModal(false);
          setErrMsg("");
          setEmail("");
          postUserBookings(key, activePage, rLimit);
        } else {
          setErrMsg("Email send Failed");
        }
      });
    }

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
                  <li class="breadcrumb-item"><a onClick={() => hashHistory.push('/')} >Dashboard</a></li>
                  <li class="breadcrumb-item" ><a onClick={() => hashHistory.push('/admincustomer')} >Customers</a></li>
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
                <div className='card-body booking_card'>
                  <div className='table-responsive'>
                    <div id='datatables-reponsive_filter' className='dataTables_wrapper dt-bootstrap4 no-footer'>
                      <div className="row">
                        <div className='col-sm-6 col-12'>
                          <div className="dataTables_length" id="DataTables_Table_0_length">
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
                            onSelect={(k) => handlesetBType(k)}
                          >
                            <Tab eventKey='Regular' title="Regular">
                            </Tab>
                            <Tab eventKey='Employer' title="Employer">
                            </Tab>
                          </Tabs>
                        </div>
                      </div>
                      <div className='card-body p-0'>
                        <div className='row'>
                          <div className='col-12 col-lg-12'>
                            {bType == 'Regular' ?
                              <Tabs
                                id="controlled-tab-example"
                                activeKey={key}
                                onSelect={(k) => setTabs(k)}
                              >
                                <Tab eventKey='Confirmed' title="Confirmed">
                                </Tab>
                                <Tab eventKey='Cancelled' title="Cancelled">
                                </Tab>
                                <Tab eventKey='Completed' title="Completed">
                                </Tab>
                                <Tab eventKey='Failed' title="Failed">
                                </Tab>
                              </Tabs> :
                              <Tabs
                                id="controlled-tab-example"
                                activeKey={key}
                                onSelect={(k) => setTabs(k)}
                              >
                                <Tab eventKey='Hold' title="Hold">
                                </Tab>
                                <Tab eventKey='Closed' title="Completed">
                                </Tab>
                                <Tab eventKey='Expired' title="Expired">
                                </Tab>
                              </Tabs>}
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
                                                <div className={list.rFailed > 0 ? "today1" : "today"} >
                                                  <div className={list.rFailed > 0 ? "today-piece  top  day1" : "today-piece  top  day"}>{moment(list.tstartDate).format('YYYY')}</div>
                                                  <div className="today-piece  middle  month">{list.rFailed > 0 && <i className='fas fa-info-circle text-orange'></i>}{moment(list.tstartDate).format('MMM')}</div>
                                                  <div className="today-piece  middle  date">{moment(list.tstartDate).format('Do')}</div>
                                                  <div className="today-piece  middle  date">{moment(list.routeInfos[0].dDtStr).format('hh:mm')}</div>
                                                </div>
                                                <div className="airport-part">
                                                  <div className="airport-name text-left">
                                                    {(list.routeType == 'Round Trip' || list.routeType == 'Multicity') ? <h6>{fromRoute} ⇄ {toRoute} </h6> : <h6>{fromRoute} → {toRoute} </h6>}
                                                    <p className='mb-2'>Booking Date: <span>{moment(list.cDtStr).format('Do MMM, YYYY')}</span></p>
                                                    <p className='mb-2'>PNR: {list?.routeInfos[0].pnrNum} </p>
                                                    <p className='mb-2'>Name: {list?.buName} </p>
                                                    <p className='mb-2'>email: {list?.buEmail} </p>
                                                    <p className='mb-2'>Contact: {list?.buContact} </p>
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
                                                      {list.bStatus === 'Confirmed' && <a onClick={() => handleSendMailModal(list)} className='btn btn-primary rounded me-3' >Send Mail</a>}
                                                      <a onClick={() => handleViewDetailsClick(list._id)} className='btn btn-primary rounded me-3' >View details</a>
                                                      {list.bStatus === 'Confirmed' && <a onClick={() => handleStatusUpdate(list)} className='btn btn-solid btn-danger rounded' >Cancel</a>}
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
          <h6>Name:</h6><p>{itemData.ecName}</p>
          <h6>Email:</h6><p>{itemData.eEmail}</p>
          <div className="col-sm-12" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Reason</label><span className="text-danger">*</span>
              <textarea id="contact-person" type="text" placeholder="Reason" value={reason} onChange={(e) => { setReason(e.target.value), setErrMsg('') }} className="form-control" />
            </div>
          </div>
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
      <Modal show={modal} onHide={() => { setModal(false), setItemData({}), setErrMsg('') }} className='modal-s'>
        <Modal.Header closeButton>
          <Modal.Title>Customer Booking Confirmation Mail</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure, You want to send confirmation mail <h6>{itemData.bookingId}</h6></p>
          <h6>Name:</h6><p>{itemData.ecName}</p>
          {/* {!isEdit&&<h6>Email:</h6>}{!isEdit&&<p>{itemData.eEmail}</p>}{!isEdit&&<a className='me-2'><i className='fa fa-edit' title='Customer Edit' onClick={() => setIsEdit(true)}> </i></a>} */}
          <div className="col-sm-12" id="contact-person-fileld">
            <div className="form-group">
              <label className="form-label">Email</label><span className="text-danger">*</span>
              <input id="contact-person" type="text" placeholder="Email" value={email} onChange={(e) => { setEmail(e.target.value), setErrMsg('') }} className="form-control" />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <p className='text-danger'>{errMsg}</p>
          <Button variant="primary" onClick={() => handleSendConfirmationMail(itemData.bookingId)}>
            Send
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}

const mapStateToProps = (state) => { return {} };

const mapDistachToProps = (dispatch) => {
  return {
    PostCustomersFlightBookingsList: (body, callback) => dispatch(PostCustomersFlightBookingsList(body, callback)),
    PostAdminCustomersBookingCancel: (body, callback) => dispatch(PostAdminCustomersBookingCancel(body, callback)),
    PostCustomersSendBookingConfirmationMail: (body, callback) => dispatch(PostCustomersSendBookingConfirmationMail(body, callback))
  };
};

export default connect(mapStateToProps, mapDistachToProps)(CustBookingsListComponent);