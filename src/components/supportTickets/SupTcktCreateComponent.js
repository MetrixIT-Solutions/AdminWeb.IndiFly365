/**
 * Copyright (C) Skill Work Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Work Team <devteam@dev.skillwrk.com>, Jan 2022
 */

import React from 'react';
import { connect } from 'react-redux';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import localForage from '../../hooks/localForage';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import hashHistory from '../../hashHistory';

import { PostAdminSprtTcktCreate } from '../../actions/login/support/SupportActions';


const ipData = {
  "ip": "183.82.120.68",
  "network": "183.82.120.0/21",
  "version": "IPv4",
  "city": "Hyderabad",
  "region": "Telangana",
  "region_code": "TG",
  "country": "IN",
  "country_name": "India",
  "country_code": "IN",
  "country_code_iso3": "IND",
  "country_capital": "New Delhi",
  "country_tld": ".in",
  "continent_code": "AS",
  "in_eu": false,
  "postal": "500072",
  "latitude": 17.411,
  "longitude": 78.4487,
  "timezone": "Asia/Kolkata",
  "utc_offset": "+0530",
  "country_calling_code": "+91",
  "currency": "INR",
  "currency_name": "Rupee",
  "languages": "en-IN,hi,bn,te,mr,ta,ur,gu,kn,ml,or,pa,as,bh,sat,ks,ne,sd,kok,doi,mni,sit,sa,fr,lus,inc",
  "country_area": 3287590,
  "country_population": 1352617328,
  "asn": "AS18209",
  "org": "Atria Convergence Technologies pvt ltd"
};
class CustsSprtTicketCreateComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      uName: '',
      uEmail: '',
      vndrOrgsList: [],
      actPgNum: 1,
      mobCc: '+91',
      rLmt: 10,
      searchStr: '',
      mobNumber: '',
      service: '',
      userMsg: '',
      custSupNotes: '',
      successMsg: '',
      errorMessage: '',
      errMsg: '',
      authObj: {},
      ip: '',
      ipa: '',
      ipv: ''
    }
  }

  componentDidMount = () => {
    this.createSupport()
  }

  createSupport = async () => {
    const logObj = await localForage.getItem('userInfo');
    const authObj = logObj && logObj.value || {};
    this.setState({ authObj })
    // fetch(config.ipAddressApi)
    //   .then(response => response.json())
    //   .then(data => {
    //     landingScreen(data);
    //   }).catch(error => { });
    this.landingScreen(ipData);
  }

  handleChangeRegard = (e) => {
    const service = e.target.value;
    this.setState({ service, errMsg: '' });
  }

  handleFName = (e) => {
    const value = e.target.value;
    const transformedValue = value
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    this.setState({ uName: transformedValue })
  }

  handleMobileNum = (e) => {
    const re = /^[0-9\b]+$/;
    if (e.target.value === '' || re.test(e.target.value)) {
      this.setState({ mobNumber: e.target.value, errMsg: '' });
    }
  }

  hadnleSubmit = async () => {
    const ipDat = this.landingScreen(ipData);
    const emailIdVld = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const { uName, mobNumber, custSupNotes, userMsg, uEmail, service } = this.state;
    if (!service) {
      this.setState({ errMsg: 'Service is required' });
    } else if (!uName.trim()) {
      this.setState({ errMsg: 'Full Name is required' });
    } else if (!mobNumber) {
      this.setState({ errMsg: 'Mobile Number is required' });
    } else if (!uEmail) {
      this.setState({ errMsg: 'Email is required' });
    } else if (uEmail && !emailIdVld.test(uEmail)) {
      this.setState({ errMsg: 'Invalid Email' });
    } else if (!userMsg.trim()) {
      this.setState({ errMsg: 'Message is required' });
    } else {
      const reqObj = {
        custName: uName.replace(/\s{2,}/g, ' ').trim(),
        custSupType: service,
        custSupMsg: userMsg.replace(/\s{2,}/g, ' ').trim(),
        custMobNum: mobNumber,
        custSupNotes,
        ip: ipDat.ip,
        ipv: ipDat.ipv,
        ipa: ipDat.ip,
        custEmail: uEmail,
      }
      this.props.PostAdminSprtTcktCreate(reqObj, (resObj) => {
        if (resObj && resObj.status == '200') {
          setTimeout(() => {
            hashHistory.push('/support');
          }, 1000);
        } else {
          setTimeout(() => {
          }, 3000);
          this.setState({ errMsg: "support not created" })
        }
      })
    }
  }

  landingScreen = (data) => {
    return {
      ip: data.ip,
      ipv: data.version,
      ipa: data.ip
    }
  }

  render() {
    const { authObj, uName, mobNumber, mobCc, uEmail, service, userMsg, errMsg, custSupNotes } = this.state;
    return (
      <div >
        <HeaderComponent />

        <SidebarComponent />
        <div className="page-wrapper">
          <div className='container-fluid content'>
            <div className='row'>
              <div className='col-sm-12'>
                <nav className='--bs-breadcrumb-divider breadcrumb  mb-0 ps-0' >
                  <ol class="breadcrumb mb-0 ps-0">
                    <li class="breadcrumb-item"><a onClick={() => hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item" ><a onClick={() => hashHistory.push('/admincustomer')} >Customers</a></li>
                    <li class="breadcrumb-item" ><a onClick={() => hashHistory.push('/support')} >Customer Tickets / Support</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Help & Support</li>
                  </ol>
                </nav>
                <div className='card shadow mt-2'>
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Help & Support</h4>
                      </div>
                    </div>
                  </div>
                  <div className='card-body'>
                    <div className='row'>
                      <div className='col-sm-4'>
                        <div className='mb-3'>
                          <label for='form-label' className='form-label'>Services you really want:<span className='text-danger'>*</span></label>
                          <select className='form-control' value={service} onChange={(e) => this.setState({ service: e.target.value, errMsg: '' })}>
                            <option value=''>Select </option>
                            {!authObj ? <option value='Login'>Login</option> : ''}
                            <option value='Booking'>Booking</option>
                            <option value='Payments'>Payments</option>
                            <option value='Ticket'>Ticket</option>
                            <option value='Fare'>Fare</option>
                            <option value='Others'>Others</option>
                          </select>
                        </div>
                      </div>
                      {service == 'Others' ?
                        <div className='col-sm-12'>
                          <input type='text' className='form-control col-sm-6' placeholder='Enter any text' value={custSupNotes} onChange={(e) => this.setState({ custSupNotes: e.target.value, errMsg: '' })} />
                        </div>
                        : null}

                      <div className='col-sm-4'>
                        <div className='mb-3'>
                          <label for='form-label' className='form-label'> Full Name <span className='text-danger'>*</span></label>
                          <input type='text' className='form-control' placeholder='Full Name' value={uName}
                            onChange={this.handleFName} />
                        </div>
                      </div>
                      <div className='col-sm-4'>
                        <div className='mb-3'>
                          <label className='form-label'>Mobile Number<span className='text-danger'>*</span></label>
                          <div className='d-flex'>
                            <input type='text' className='form-control' placeholder='Mobile Number' value={mobNumber} onChange={this.handleMobileNum} maxLength='10' />
                          </div>
                        </div>
                      </div>
                      <div className='col-sm-4'>
                        <div className='mb-3'>
                          <label for='form-label' className='form-label'> Email <span className='text-danger'>*</span></label>
                          <input type='text' className='form-control' placeholder='Email' value={uEmail}
                            onChange={(e) => this.setState({ uEmail: e.target.value, errMsg: '' })} />
                        </div>
                      </div>
                      <div className='col-sm-8'>
                        <div className='mb-3'>
                          <label for='form-label' className='form-label'> Message <span className='text-danger'>*</span></label>
                          <textarea type='text' className='form-control' placeholder='Message' value={userMsg}
                            onChange={(e) => this.setState({ userMsg: e.target.value, errMsg: '' })} />
                        </div>
                      </div>
                    </div>
                    <div className='text-center'>
                      <p className='text-danger'>{errMsg}</p>
                    </div>
                    <div className='row mt-3 d-flex'>
                      <div className='col-sm-12 text-center justify-content-center'>
                        <button className='btn btn-success' onClick={this.hadnleSubmit}>Submit</button> &nbsp;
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
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => ({
  PostAdminSprtTcktCreate: (body, cb) => dispatch(PostAdminSprtTcktCreate(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(CustsSprtTicketCreateComponent);