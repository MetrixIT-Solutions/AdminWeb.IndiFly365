/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from 'react';
import moment from 'moment';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import localForage from '../../hooks/localForage';
import config from '../../../config/config.json';
import hashHistory from '../../hashHistory';

const BookingViewDetailsComponent = (props) => {
  const [bookingViewDetailsData, setBookingViewDetailsData] = useState([]);
  const [cardDetails, setCardDetails] = useState({});
  const [billingDetails, setBillingDetails] = useState({});
  const [isModal, setIsModal] = useState(false);
  const [key, setKey] = useState('');
  const [service, setService] = useState([]);
  const [isCard, setIsCard] = useState(false);
  const [userInfo, setUserInfo] = useState({});

  useEffect(() => {
    getBookingDataFromLocalForage();
    getUserInfo();
  }, []);

  const getBookingDataFromLocalForage = async () => {
    const data = await localForage.getItem('bookingData');
    const bookingViewDetailsData = data.value;
    const id = props.id;
    const bookingsListData = bookingViewDetailsData && bookingViewDetailsData.length > 0 && bookingViewDetailsData.filter(list => list._id === id);
    setBookingViewDetailsData(bookingsListData[0]);
    setCardDetails(JSON.parse(bookingsListData[0].cardDetails));
    setBillingDetails(JSON.parse(bookingsListData[0].billingDetails));
  }

  const getUserInfo = async () => {
    const userObj = await localForage.getItem('userInfo');
    setUserInfo(userObj.value);
  }
 
  const baseFare = bookingViewDetailsData.bFare;
  const bF = Number(baseFare).toFixed(2);
  const taxFee = bookingViewDetailsData.taxes;
  const tax = Number(taxFee).toFixed(2);
  const aAmtFare = bookingViewDetailsData.aAmt || bookingViewDetailsData.bAmt;
  const aAmt = Number(aAmtFare).toFixed(2);
  const cChargeFare = bookingViewDetailsData.cCharge || 0;
  const cCharge = Number(cChargeFare).toFixed(2);
  const currency = bookingViewDetailsData?.cSymbol;
  return (
    <main >
      <HeaderComponent />
      <SidebarComponent />
      <div className="page-wrapper bookings-section">
        <div className="content container-fluid">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12 mt-5">
                <h1 className="card-title float-left mt-2">Booking View Details</h1>
              </div>
              <div className="col-sm-6 mt-1">
                <button  className='btn btn-danger rounded me-3' onClick={() => hashHistory.push('/customers/flight/bookings')}>Back</button >
              </div>
            </div>
          </div>
          {bookingViewDetailsData.routeInfos && bookingViewDetailsData.routeInfos.length > 0 && bookingViewDetailsData.routeInfos.map((item, i) => {
            const imageUrl = `${config.airlineImg}${item.code}${config.alImgExt}`;
            const fromRoute = bookingViewDetailsData?.routeInfos[i].fcaCity;
            const fcaCode = bookingViewDetailsData?.routeInfos[i].fcaCode;
            const toRoute = bookingViewDetailsData?.routeInfos[i].tcaCity;
            const tcaCode = bookingViewDetailsData?.routeInfos[i].tcaCode;
            return (
              <div className='row' key={item._id}>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <div className='row align-items-center'>
                        <div className='col-12 col-lg-5'>
                          <h6 className='card-title mb-0'>{fromRoute}({fcaCode}) <span className='mx-2'>  <i className="fa-solid fa-arrow-right"></i>  </span> {toRoute}({tcaCode})</h6>
                        </div>
                        <div className='col-6 col-lg-3'>
                          <h6 className='card-title mb-0'>Trip ID: {bookingViewDetailsData.bookingId}</h6>
                        </div>
                        <div className='col-6 col-lg-2'>
                          <h6 className='card-title mb-0'>PNR: {item.pnrNum}</h6>
                        </div>
                        <div className='col-6 col-lg-2 text-end'>
                          <span className="badge text-bg-success p-2 text-white">{bookingViewDetailsData.bStatus}</span>
                        </div>
                      </div>
                    </div>
                    <div className='card-body'>
                      <div className='row'>
                        <div className='col-6 col-lg-3'>
                          <div className='d-flex'>
                            <div className='airways-img'>
                              <img src={imageUrl} />
                            </div>
                            <div className='ms-3'>
                              <p className='mb-1'>{item.name}</p>
                              <p>{item.eType}-{item.fNum}</p>
                            </div>
                          </div>
                        </div>
                        <div className='col-6 col-lg-3'>
                          <h6 className=''>{fcaCode} <span>{moment(item.dDtStr).format('hh:mm A')}</span></h6>
                          <p className='mb-1'>{moment(item.dDtStr).format('Do MMM, YYYY')}</p>
                          <p> {item.fca}{item.fcaTer}</p>
                        </div>
                        <div className='col-6 col-lg-3'>
                          <p>Duration</p>
                          <p className='mb-1'><span><i className='fa-solid fa-clock' /></span> {Math.floor((parseInt(item.duration)) / 60)}h  {(parseInt(item.duration) % 60)}m</p>
                        </div>
                        <div className='col-6 col-lg-3'>
                          <h6 className=''>{tcaCode} <span>{moment(item.aDtStr).format('hh:mm A')}</span></h6>
                          <p className='mb-1'>{moment(item.aDtStr).format('Do MMM, YYYY')}</p>
                          <p> {item.tca}{item.tcaTer}</p>
                        </div>
                      </div>
                      <hr className='mt-0' />
                      <div className='row'>
                        <div className='col-2 col-md-3'>
                          <p className='mb-1'>Baggage details:  <a className='me-2'><i className='fa fa-eye' onClick={() => {setIsModal(true), setKey('Baggage'), setService(bookingViewDetailsData.bInfo)}}> </i></a></p>
                        </div>
                        <div className='col-2 col-md-3'>
                          <p className='mb-1'>Meal details:  <a className='me-2'><i className='fa fa-eye' onClick={() => {setIsModal(true), setKey('Meal'), setService(bookingViewDetailsData.mInfo)}}> </i></a></p>
                        </div>
                        <div className='col-2 col-md-3'>
                          <p className='mb-1'>Special request details:  <a className='me-2'><i className='fa fa-eye' onClick={() => {setIsModal(true), setKey('Special request'), setService(bookingViewDetailsData.spInfo)}}> </i></a></p>
                        </div>
                        {userInfo.userRole == 'Super Admin' && bookingViewDetailsData.bStatus !== 'Hold' && 
                        <div className='col-2 col-md-3'>
                          <p className='mb-1'>Card details:  <a className='me-2'><i className='fa fa-eye' onClick={() => {setIsCard(true)}}> </i></a></p>
                        </div>}
                        <div className='col-2 col-md-3'>
                          <p className='mb-1'>Check-in: {item.checkin} </p>
                        </div>
                        <div className='col-6 col-md-3'>
                          <p className='mb-1'>Cabin: {item.cabin} </p>
                        </div>
                        <div className='col-6 col-md-3'>
                          <p className='mb-1'>Seats: {item.seats}</p>
                        </div>
                      </div>
                      <hr className='mt-0' />
                      {item.oB && item.oB.name &&
                        <div>
                          <div className="row">
                            <div className='col-12 col-sm-4'>
                              <p>Operated By: <span>{item.oB.name} ({item.oB.code})</span></p>
                            </div>
                          </div>
                          <hr />
                        </div>}
                      {/* <div className='row'>
                        <div className='col-md-12'>
                          <div className='card'>
                            <div className='card-header bg-transparent'>
                              <h6>Traveller details</h6>
                            </div>
                            <div className='card-body travellers-details-card-view-details'>
                              <div className='row'>
                                <div className='col-md-12'>
                                  <div className='table-responsive'>
                                    <table className=' table table-striped table-hover table-bordered'>
                                      <thead>
                                        <tr>
                                          <th scope="col">Traveller name</th>
                                          <th scope="col">Age group</th>
                                          <th scope="col">Date of birth</th>
                                          <th scope="col">Nationality</th>
                                          <th scope="col">Passport</th>
                                          <th scope="col">Passport StartDate</th>
                                          <th scope="col">Passport EndDate</th>
                                          <th scope="col">Status</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {bookingViewDetailsData.tInfo.map((val, i) =>
                                          <tr key={val._id}>
                                            <td>{val.title + ' ' + val.fName + ' ' + val.lName}</td>
                                            <td>{val.pType}</td>
                                            <td>{moment(val.dob).format('Do MMM, YYYY')}</td>
                                            <td>{val.nationality}</td>
                                            <td>{val.pNum} </td>
                                            <td>{val.piDt ? moment(val.piDt).format('Do MMM, YYYY') : ''} </td>
                                            <td>{val.peDt ? moment(val.peDt).format('Do MMM, YYYY') : ''} </td>
                                            <td> {val.tStatus} </td>
                                          </tr>)}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> */}

                    </div>
                  </div>
                </div>
              </div>
            )})
          }
          <div className='card'>
            <div className='card-header bg-transparent'>
              <h6>Traveller details</h6>
            </div>
            <div className='card-body travellers-details-card-view-details'>
              <div className='row'>
                <div className='col-md-12'>
                  <div className='table-responsive'>
                    <table className=' table table-striped table-hover table-bordered'>
                      <thead>
                        <tr>
                          <th scope="col">Traveller name</th>
                          <th scope="col">Age group</th>
                          <th scope="col">Date of birth</th>
                          <th scope="col">Nationality</th>
                          <th scope="col">Passport</th>
                          <th scope="col">Passport StartDate</th>
                          <th scope="col">Passport EndDate</th>
                          <th scope="col">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookingViewDetailsData?.tInfo?.map((val, i) =>
                          <tr key={val._id}>
                            <td>{val.title + ' ' + val.fName + ' ' + val.lName}</td>
                            <td>{val.pType}</td>
                            <td>{moment(val.dob).format('Do MMM, YYYY')}</td>
                            <td>{val.nationality}</td>
                            <td>{val.pNum} </td>
                            <td>{val.piDt ? moment(val.piDt).format('Do MMM, YYYY') : ''} </td>
                            <td>{val.peDt ? moment(val.peDt).format('Do MMM, YYYY') : ''} </td>
                            <td> {val.tStatus} </td>
                          </tr>)}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-4'>
              <div className='card border-1 '>
                <div className='card-header bg-transparent'>
                  <h6>Payment details</h6>
                </div>
                <div className='card-body travellers-details-card-view-details'>
                <div className='row'>
                    <div className='col-md-4'>
                      <p className='mb-2'>Actual fare</p>
                    </div>
                    <div className='col-md-4'>
                      <p className='mb-1'>$ {aAmt}</p>
                    </div>
                  </div>
                  <hr></hr>             
                  <div className='row'>
                    <div className='col-md-4'>
                      <p className='mb-2'>Base fare</p>
                    </div>
                    <div className='col-md-4'>
                      <p className='mb-1'>{currency} {bF}</p>
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-md-4'>
                      <p className='mb-2'>Taxes and fees</p>
                    </div>
                    <div className='col-md-4'>
                      <p className='mb-1'>	{currency} {tax}</p>
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-md-4'>
                      <p className='mb-2'>Convience fare</p>
                    </div>
                    <div className='col-md-4'>
                      <p className='mb-1'>{currency} {cCharge}</p>
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-md-4'>
                      <p className='mb-2'>Total</p>
                    </div>
                    <div className='col-md-4'>
                      <p className='mb-1'>{currency} {bookingViewDetailsData.bAmt}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-md-8'>
              <div className='card border-1 '>
                <div className='card-header bg-transparent'>
                  <h6>Contact details</h6>
                </div>
                <div className='card-body travellers-details-card-view-details'>
                  <div className='row'>
                    <div className='col-md-12'>
                      <div className='table-responsive'>

                        <table className='table table-striped table-hover table-bordered'>
                          <tbody>
                            <tr>
                              <td>Name</td>
                              <td>{bookingViewDetailsData.buName}</td>
                            </tr>
                            <tr>
                              <td>Phone</td>
                              <td>{bookingViewDetailsData.buContact}</td>
                            </tr>
                            <tr>
                              <td> Email  </td>
                              <td>{bookingViewDetailsData.buEmail}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <Modal show={isModal} onHide={() => { setIsModal(false), setKey(''), setService([]) }} className='modal-s'>
        <Modal.Header closeButton>
          <Modal.Title>{key} Details </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {service.length > 0 ? service.map((val, i) => {
            const tData = bookingViewDetailsData.tInfo.find(tu => tu._id == val.passenger);

            return <div className='card-body travellers-details-card-view-details'>
              <div className='row'>
                <div className='col-md-4'>
                  <p className='mb-2'>Name</p>
                </div>
                <div className='col-md-6'>
                  <p className='mb-1'>{tData.title + ' ' + tData.fName + ' ' + tData.lName}({tData.pType})</p>
                </div>
              </div>
              <div className='row'>
                <div className='col-md-4'>
                  <p className='mb-2'>Flight Segments</p>
                </div>
                <div className='col-md-6'>
                  <p className='mb-1'>{val.flightSeg}</p>
                </div>
              </div>
              <div className='row'>
                <div className='col-md-4'>
                  <p className='mb-2'>Request</p>
                </div>
                <div className='col-md-6'>
                  <p className='mb-1'>{val.request}</p>
                </div>
              </div>
              <div className='row'>
                <div className='col-md-4'>
                  <p className='mb-2'>Notes</p>
                </div>
                <div className='col-md-6'>
                  <p className='mb-1'>{val.note}</p>
                </div>
              </div>
            </div>
          }):
          <div className='col-md-6'>
          <p className='mb-1'>{key} not found</p>
        </div>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => { setIsModal(false), setKey(''), setService([]) }}>
            No
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal show={isCard} onHide={() => { setIsCard(false) }} className='modal-s'>
        <Modal.Header closeButton>
          <Modal.Title>Card Details </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='card-body travellers-details-card-view-details'>
            <div className='row'>
              <div className='col-md-5'>
                <p className='mb-2'>Card holder name</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-2'>{billingDetails?.Name}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-5'>
                <p className='mb-2'>Card Type</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>{cardDetails?.CardType}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-5'>
                <p className='mb-2'>Card No.</p>
              </div>
              <div className='col-md-5'>
                <p className='mb-2'>{cardDetails?.CardNumber}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-5'>
                <p className='mb-2'>Card Expire</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>	{cardDetails?.ExpiryDate}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-5'>
                <p className='mb-2'>CVV</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-2'>	{cardDetails?.CVV}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-5'>
                <p className='mb-2'>Contact No</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>{cardDetails?.BillingPhoneNum}</p>
              </div>
            </div>
          </div>
          <div className='card-header bg-transparent'>
            <h6>Billing details</h6>
          </div>
          <div className='card-body travellers-details-card-view-details'>
            <div className='row'>
              <div className='col-md-4'>
                <p className='mb-2'>Address 1</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>{billingDetails?.Address1}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-4'>
                <p className='mb-2'>Address 2</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>	{billingDetails?.Address2}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-4'>
                <p className='mb-2'>Pincode</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>{billingDetails?.ZipCode}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-4'>
                <p className='mb-2'>Country</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>{billingDetails?.Country}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-4'>
                <p className='mb-2'>State</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>{billingDetails?.State}</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-4'>
                <p className='mb-2'>City</p>
              </div>
              <div className='col-md-4'>
                <p className='mb-1'>{billingDetails?.City}</p>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => { setIsCard(false) }}>
            No
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );

}

export default BookingViewDetailsComponent;
