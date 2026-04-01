/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import hashHistory from '../../hashHistory';
import { PutAdminSprtTcktDetailsUpdate, GetAdminSprtTcktDataById } from '../../actions/login/support/SupportActions';
class SupTckEditComponent extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      id: props.recordId,
      fullName: '',
      userEmail: '',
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

  componentDidMount() {
    this.userEditView();
  };

  userEditView = () => {
    const id = this.props.recordId;
    this.props.GetAdminSprtTcktDataById(id, (resObj) => {
      if (resObj.status == '200') {
        const supTicketData = resObj.resData.result;
        const resultData = this.setData(supTicketData);
        this.setState({ ...resultData });
      }
    });
  }

  handleFName = (e) => {
    const value = e.target.value;
    const transformedValue = value.split(' ').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    this.setState({ fullName: transformedValue })
  }

  setData = (resObj) => {
    return {
      supTicketData: resObj,

      fullName: resObj.scName,
      mobNumber: resObj.scMobNum,
      userMsg: resObj.sMsg,
      custSupNotes: resObj.srNotes,
      userEmail: resObj.scEmID,
      service: resObj.sType
    }
  }

  handleNumerical = (e) => {
    const re = /^[0-9\b]+$/;
    if (e.target.value === '' || re.test(e.target.value)) {
      this.setState({ mobNumber: e.target.value, errMsg: '' });
    }
  }

  hadnleSubmit = () => {
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const mobileValid = /^\d{10}$/;
    const { fullName, mobNumber, userEmail, userMsg, service, errorMessage, custSupNotes, id } = this.state;
    if (!service) {
      this.setState({ errorMessage: 'Service is Required' });
    } else if (!fullName) {
      this.setState({ errorMessage: 'Full Name is Required' });
    } else if (userEmail && !emailValid.test(userEmail)) {
      this.setState({ errorMessage: 'Invalid Email' });
    } else if (!mobNumber) {
      this.setState({ errorMessage: 'Mobile Number is Required' });
    } else if (!mobNumber && !mobileValid.test(mobNumber)) {
      this.setState({ errorMessage: 'Invalid Mobile Number' });
    } else if (!userMsg) {
      this.setState({ errorMessage: 'Message is requried' });
    }
    else {
      this.setState({ isDisable: true });
      const reqObj = { fullName, mobNumber, userEmail, userMsg, custSupNotes, service, id };
      this.props.PutAdminSprtTcktDetailsUpdate(reqObj, id, (resObj) => {
        if (resObj && resObj.status == '200') {
          hashHistory.push('/support');
        } else {
          this.setState({ errorMessage: ' Update failed' });
        }
      });
    }
  }

  render() {
    const { service, authObj, fullName, mobNumber, custSupNotes, userMsg, userEmail, errMsg } = this.state;
    return (
      <div>
        <HeaderComponent />

        <SidebarComponent />

        <div className="page-wrapper">
          <section className='profile-section my-3'>
            <div className='container-fluid auto-container'>
              <div className='row'>
                <div className='col-sm-12'>
                  <div className='card shadow mt-2'>
                    <div className='card-header bg-transparent '>
                      <div className='row mt-2'>
                        <h3 className='sub-title'>Help & Support</h3>
                      </div>
                    </div>
                    <div className='card-body ps-5'>
                      <div className='row'>
                        <div className='col-sm-4'>
                          <div className='mb-3'>
                            <label for='form-label' className='form-label'>Services you really want:<span className='text-danger'>*</span></label>
                            <select className='form-control' value={service} onChange={(e) => this.setState({ service: e.target.value, custSupNotes: '', errMsg: '' })}>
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
                            <input type='text' className='form-control' placeholder='Full Name' value={fullName}
                              onChange={this.handleFName} />
                          </div>
                        </div>
                        <div className='col-sm-4'>
                          <div className='mb-3'>
                            <label className='form-label'>Mobile Number<span className='text-danger'>*</span></label>
                            <div className='d-flex'>
                              <input type='text' className='form-control' placeholder='Mobile Number' value={mobNumber} onChange={this.handleNumerical} maxLength='10' />
                            </div>
                          </div>
                        </div>
                        <div className='col-sm-4'>
                          <div className='mb-3'>
                            <label for='form-label' className='form-label'> Email <span className='text-danger'>*</span></label>
                            <input type='text' className='form-control' placeholder='Email' value={userEmail}
                              onChange={(e) => this.setState({ userEmail: e.target.value, errMsg: '' })} />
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
                        <div className='text-center justify-content-center'>
                          <button className='btn btn-success' onClick={this.hadnleSubmit}>Submit</button> &nbsp;
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

    )
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PutAdminSprtTcktDetailsUpdate: (reqBody, recordId, callback) => dispatch(PutAdminSprtTcktDetailsUpdate(reqBody, recordId, callback)),
  GetAdminSprtTcktDataById: (id, cb) => dispatch(GetAdminSprtTcktDataById(id, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(SupTckEditComponent);