/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import moment from 'moment';

import hashHistory from '../../hashHistory';
import { Chart } from "react-google-charts";


import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import {PostCustomerBookingsCount, PostCustomerBookingsCountByDate} from '../../actions/dashboard/DashboardActions';

const HomePageComponent = (props) => {
  const[bkngCount, setBkngCount] = useState([]);
  const[data, setData] = useState([]);
  const[type, setType] = useState('By Date');

  const options = {
    // title: "Customer Booking Tickets",
    vAxis: { title: "Total Tickets" },
    // hAxis: { title: 'Days' },
    seriesType: "bars",
    series: { 5: { type: "line" } },
  };
  
  useEffect(() => {
    props.PostCustomerBookingsCount(resObj => {
      setBkngCount(resObj.resData);
    });
    getBookingsCountByDate(type);
  }, []);

  const getBookingsCountByDate = (type) => {
    const payLoad = {type};
    props.PostCustomerBookingsCountByDate(payLoad, resObj => {
      getMonthBookingsData(resObj.resData, type);
    });
  }
  const handleType = (e) => {
    setType(e.target.value)
    getBookingsCountByDate(e.target.value);
  }
  const getMonthBookingsData = (bData, fType) => {
    let mbd = [["Day",
      "Upcoming",
      "Cancelled",
      "Completd",
    ]];
    const lsDt = fType == 'By Date' ? moment().format('DD') : moment().format('M');
    const upCnt = bData ? bData[0].data : [];
    const cnlCnt = bData ? bData[1].data : [];
    const cmpCnt = bData ? bData[2].data : [];
    for (let i = 1; i <= lsDt; i++) {
      const a = upCnt.length > 0 ? (upCnt.some(data => data.date == i) ? upCnt.find(data => data.date == i) : { count: 0 }) : { count: 0 };
      const b = cnlCnt.length > 0 ? (cnlCnt.some(data => data.date == i) ? cnlCnt.find(data => data.date == i) : { count: 0 }) : { count: 0 };
      const c = cmpCnt.length > 0 ? (cmpCnt.some(data => data.date == i) ? cmpCnt.find(data => data.date == i) : { count: 0 }) : { count: 0 };
      const nArr = fType == 'By Date' ? [i.toString(), a.count, b.count, c.count] : [(moment().subtract((lsDt - i), "month").format('MMMM')), a.count, b.count, c.count];
      mbd.push(nArr);
    }
    setData(mbd);
  }

  return (
    <main className="main-wrapper">
      <HeaderComponent />
      <SidebarComponent />
      <div className="page-wrapper">
        <div className="content container-fluid">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12 mt-5">
                <h3 className="page-title">Dashboard</h3>
              </div>
            </div>
          </div>

          <div className="row">
            {bkngCount && bkngCount.map((list, i) => 
            <div className="col-xl-3 col-sm-6 col-12" key={list._id}>
              <div className="card board1 fill">
                <div className="card-body">
                  <div className="dash-widget-header">
                    <div>
                      <h5 className="text-muted">{list._id}</h5>
                      <h3 className="card_widget_header">{list.count}</h3>
                      <h6 className="text-muted">Total Bookings</h6>
                    </div>
                    <div className="ml-auto mt-md-3 mt-lg-0">
                      <span className="opacity-7 text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-user-plus">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="8.5" cy="7" r="4"></circle>
                        <line x1="20" y1="8" x2="20" y2="14"></line>
                        <line x1="23" y1="11" x2="17" y2="11"></line>
                      </svg></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>)}
            {/* <div className="col-xl-3 col-sm-6 col-12">
              <div className="card board1 fill">
                <div className="card-body">
                  <div className="dash-widget-header">
                    <div>
                      <h3 className="card_widget_header">10</h3>
                      <h6 className="text-muted">Total Bookings By Month</h6>
                    </div>
                    <div className="ml-auto mt-md-3 mt-lg-0">
                      <span className="opacity-7 text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-dollar-sign">
                        <line x1="12" y1="1" x2="12" y2="23"></line>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                      </svg></span>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
            {/* <div className="col-xl-3 col-sm-6 col-12">
              <div className="card board1 fill">
                <div className="card-body">
                  <div className="dash-widget-header">
                    <div>
                      <h3 className="card_widget_header">2023</h3>
                      <h6 className="text-muted">Total Bookings By Year</h6>
                    </div>
                    <div className="ml-auto mt-md-3 mt-lg-0">
                      <span className="opacity-7 text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-file-plus">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z">
                        </path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="12" y1="18" x2="12" y2="12"></line>
                        <line x1="9" y1="15" x2="15" y2="15"></line>
                      </svg></span>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
            <div className="col-xl-3 col-sm-6 col-12">
              <div className="card board1 fill">
                <div className="card-body">
                  <div className="dash-widget-header">
                    <div>
                      <h3 className="card_widget_header">364</h3>
                      <h6 className="text-muted">Accounts By Total</h6>
                    </div>
                    <div className="ml-auto mt-md-3 mt-lg-0">
                      <span className="opacity-7 text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-globe">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z">
                        </path>
                      </svg></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 col-12">
              <div className="card board1 fill">
                <div className="card-body">
                  <div className="dash-widget-header">
                    <div>
                      <h3 className="card_widget_header">364</h3>
                      <h6 className="text-muted">Accounts By Month</h6>
                    </div>
                    <div className="ml-auto mt-md-3 mt-lg-0">
                      <span className="opacity-7 text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-globe">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z">
                        </path>
                      </svg></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 col-12">
              <div className="card board1 fill">
                <div className="card-body">
                  <div className="dash-widget-header">
                    <div>
                      <h3 className="card_widget_header">364</h3>
                      <h6 className="text-muted">GDS Amount By Service</h6>
                    </div>
                    <div className="ml-auto mt-md-3 mt-lg-0">
                      <span className="opacity-7 text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-globe">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z">
                        </path>
                      </svg></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='row'>
            <div className='col-md-12 d-flex'>
              <div className='card card-table flex-fill'>
                <div className='card-header d-flex justify-content-between'>
                  <h4 class="card-title float-left mt-2">Booking</h4>
                  <div className='form-group mb-0'>
                    <select className='form-control' value={type} onChange={handleType}>
                      <option value='By Date'>By Date</option>
                      <option value='By Month'>By Month</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Chart
            chartType="ComboChart"
            width="100%"
            height="400px"
            data={data}
            options={options}
          />
          {/* <div className="row">
            <div className="col-md-12 d-flex">

              <div className="card card-table flex-fill">
                <div className="card-header">
                  <h4 className="card-title float-left mt-2">Booking</h4>
                  <button type="button" className="btn btn-primary float-right veiwbutton">Veiw All</button>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-hover table-center">
                      <thead>
                        <tr>
                          <th>Booking ID</th>
                          <th>Name</th>
                          <th>Email ID</th>
                          <th>Aadhar Number</th>
                          <th className="text-center">Room Type</th>
                          <th className="text-right">Number</th>
                          <th className="text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-nowrap">
                            <div>BKG-0001</div>
                          </td>
                          <td className="text-nowrap">Tommy Bernal</td>
                          <td><a className="__cf_email__">[email&#160;protected]</a></td>
                          <td>12414786454545</td>
                          <td className="text-center">Double</td>
                          <td className="text-right">
                            <div>631-254-6480</div>
                          </td>
                          <td className="text-center">
                            <span className="badge badge-pill bg-success inv-badge">INACTIVE</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-nowrap">
                            <div>BKG-0002</div>
                          </td>
                          <td className="text-nowrap">Ellen Thill</td>
                          <td><a className="__cf_email__" >[email&#160;protected]</a></td>
                          <td>5456223232322</td>
                          <td className="text-center">Double</td>
                          <td className="text-right">
                            <div>830-468-1042</div>
                          </td>
                          <td className="text-center">
                            <span className="badge badge-pill bg-success inv-badge">INACTIVE</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-nowrap">
                            <div>BKG-0003</div>
                          </td>
                          <td className="text-nowrap">Corina Kelsey</td>
                          <td><a className="__cf_email__" >[email&#160;protected]</a></td>
                          <td>454543232625</td>
                          <td className="text-center">Single</td>
                          <td className="text-right">
                            <div>508-335-5531</div>
                          </td>
                          <td className="text-center">
                            <span className="badge badge-pill bg-success inv-badge">INACTIVE</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-nowrap">
                            <div>BKG-0004</div>
                          </td>
                          <td className="text-nowrap">Carolyn Lane</td>
                          <td><a className="__cf_email__">[email&#160;protected]</a></td>
                          <td>2368989562621</td>
                          <td className="text-center">Double</td>
                          <td className="text-right">
                            <div>262-260-1170</div>
                          </td>
                          <td className="text-center">
                            <span className="badge badge-pill bg-success inv-badge">INACTIVE</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-nowrap">
                            <div>BKG-0005</div>
                          </td>
                          <td className="text-nowrap">Denise</td>
                          <td><a>[email&#160;protected]</a></td>
                          <td>3245455582287</td>
                          <td className="text-center">Single</td>
                          <td className="text-right">
                            <div>570-458-0070</div>
                          </td>
                          <td className="text-center">
                            <span className="badge badge-pill bg-success inv-badge">INACTIVE</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

            </div>
          </div> */}
        </div>
      </div>



    </main>
  );

}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostCustomerBookingsCount: (callback) => dispatch(PostCustomerBookingsCount(callback)),
  PostCustomerBookingsCountByDate: (body, callback) => dispatch(PostCustomerBookingsCountByDate(body, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(HomePageComponent);
