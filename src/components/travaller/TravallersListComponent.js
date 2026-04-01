/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import Modal from 'react-bootstrap/Modal';
import Pagination from 'react-js-pagination';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import hashHistory from '../../hashHistory';
import CountriesAll from '../../../public/data/CountriesAll.json';
import { PostAdminCusTravellerList } from '../../actions/travellers/Action';
import moment from 'moment';


//+ mob + email

class TravallersListComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: props.recordId,
      sortBy: '',
      actPgNum: 1,
      searchStr: '',
      rLimit: 10,
      travellerUsersList: [],
      travellerUsersListCount: 0,
      openPopup: false,
      isDisabled: true,
      firstName: '',
      lastName: '',
      gender: '',
      nationality: '',
      dob: '',
      age: '',
      email: '',
      mobNumber: '',
      mobCcCode: '',
      passportNumber: '',
      issuedCountry: '',
      issuedDate: '',
      expiredDate: '',
      country: '',
      state: '',
      zip: '',
      city: '',
      area: '',
      houseNo: ''
    }
  }

  componentDidMount = () => {
    const { actPgNum, rLimit, searchStr } = this.state;
    this.handlePostCustTravellersUserData(actPgNum, rLimit, searchStr);
  }

  handlePostCustTravellersUserData = (actPgNum, rLimit, searchStr) => {
    const { id } = this.state;
    const reqBody = { actPgNum, rLimit, searchStr, id };
    this.props.PostAdminCusTravellerList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ travellerUsersList: resObj.resData.result.postTravellersListData, travellerUsersListCount: resObj.resData.result.postTravellersListDataCount });
      } else {
        this.setState({ travellerUsersList: [], travellerUsersListCount: [] });
      }
    })
  }

  handleKeyInput = (e) => e.key === "Enter" && this.componentDidMount();
  handleChangeSearch = (event) => {
    this.setState({ searchStr: event.target.value });
    if (event.target.value === '') {
      this.handlePostCustTravellersUserData(this.state.actPgNum, this.state.rLimit, '');
    }
  }

  handleChangePage = (crntPgNum) => {
    this.setState({ actPgNum: crntPgNum });
    this.handlePostCustTravellersUserData(crntPgNum, this.state.rLimit, this.state.searchStr);
  }
  handleChangeLimit = (event) => {
    let rLimit = Number(event.target.value);
    this.setState({ rLimit, actPgNum: 1 });
    this.handlePostCustTravellersUserData(1, rLimit, this.state.searchStr);
  }

  handleUserView = (id) => {
    const data = this.state.travellerUsersList.find((item) => item._id == id);
    const nation = CountriesAll.find((item) => item.sCode == data.tNationality);
    const issCt = CountriesAll.find((item) => item.sCode == data.tpCountry);
    const dob = moment(data.tDoB).format('DD MMM, YYYY');
    this.setState({ openPopup: true });
    this.setState({
      firstName: data.tfName,
      lastName: data.tlName,
      gender: data.tGender,
      nationality: nation ? nation.value : '',
      dob,
      age: data.tAge,
      email: data.tEmail,
      mobNumber: data.tMobNum,
      mobCcCode: data.tMobCc,
      passportNumber: data.tPassport,
      issuedCountry: issCt ? issCt.value : '',
      issuedDate: data.tpIssued,
      expiredDate: data.tpExpiry,
      country: data.tCountry,
      state: data.tState,
      zip: data.tZip,
      city: data.tCity,
      area: data.tAddress2,
      houseNo: data.tAddress1
    })
  }

  closeModal = () => {
    this.setState({ openPopup: false });
  }

  render() {
    const { actPgNum, searchStr, rLimit, travellerUsersList, travellerUsersListCount, openPopup } = this.state;
    return (
      <div>
        <HeaderComponent />

        <SidebarComponent />

        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="row">
              <div className="col-sm-12">
                <nav className='--bs-breadcrumb-divider breadcrumb  mb-0 ps-0' >
                  <ol class="breadcrumb mb-0 ps-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item" ><a onClick={()=> hashHistory.push('/admincustomer')} >Customers</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Travellers List</li>
                  </ol>
                </nav>
                <div className="card card-table">
                  <div className='card-header'>
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="card-title float-left mt-2">Travellers List  <span>{this.state.travellerUsersList.length ? (this.state.travellerUsersList[0].uPrimary ) :  ''}</span></h4>
                        {/* <a onClick={() => hashHistory.push('/admincustomer')} className="btn btn-primary float-right veiwbutton"> Back</a> */}
                      </div>
                    </div>
                  </div>
                  <div className="card-body booking_card">
                    <div className='table-responsive'>
                      <div id='datatables-reponsive_filter' className='dataTables_wrapper dt-bootstrap4 no-footer'>
                        <div className="row">
                          <div className='col-sm-12 col-md-9'>
                            <div className="dataTables_length" id="DataTables_Table_0_length">
                              <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='custom-select custom-select-sm form-control form-control-sm' value={rLimit} onChange={this.handleChangeLimit}>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                              </select> Pagelimit </label>
                            </div>
                          </div>
                          <div className='col-sm-12 col-md-3'>
                            <input type='search' className='form-control form-control-sm' placeholder='Search' aria-controls='datatables-reponsive' onKeyPress={this.handleKeyInput} value={searchStr} onChange={this.handleChangeSearch} />
                            <button className='btn btn-default btn-search'><i className="fas fa-search"></i> </button>
                          </div>
                        </div>
                        <div className='row'>
                          <div className='col-md-12'>
                            <table className="datatable table table-stripped table table-hover table-center mb-0">
                              <thead>
                                <tr>
                                  <th scope='col'>Name</th>
                                  <th>Traveller Type</th>
                                  <th> Email</th>
                                  <th> Mobile Number</th>
                                  <th> Address</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {travellerUsersList && travellerUsersList.length ?  travellerUsersList.map((list, index) => {
                                  return (
                                    <tr key={index}>
                                      <td>{list.tName}</td>
                                      <td>{list.tType}</td>
                                      <td>{list.tEmail}</td>
                                      <td>{list.tMobCc +' '+list.tMobNum}</td>
                                      <td>{(!list.tZip && !list.tCity) ? '' : (!list.tZip && list.tCity) ? list.tCity : (!list.tCity && list.tZip) ? list.tZip : (list.tCity + ' - ' + list.tZip)}</td>
                                      <td>
                                        <a className='me-2'><i className='fa fa-eye' title='View Traveller Info' onClick={() => this.handleUserView(list._id)}> </i></a>
                                      </td>
                                    </tr>
                                  )
                                }) : <tr>
                                <td colSpan={6}>
                                <div className='no-data text-center m-3'>
                                  <h6>No Data</h6>
                                </div>
                                </td>
                              </tr>}
                                { }
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='card-footer'>
                    {travellerUsersListCount &&
                      <Pagination
                        className='mt-0'
                        activePage={actPgNum}
                        itemsCountPerPage={rLimit}
                        totalItemsCount={travellerUsersListCount}
                        pageRangeDisplayed={5}
                        onChange={this.handleChangePage}
                      />}
                  </div>

                  <Modal show={openPopup} size='lg'>
                    <Modal.Body>
                      <div className='text-right'>
                        <a onClick={this.closeModal}><span><i className='fas fa-times' /></span></a>
                      </div>
                      <div className="row">
                        <div className="col-lg-12">
                          <form>
                            <div className="row formtype">
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Traveller First Name <span className='text-danger'>*</span></label>
                                  <input className="form-control" type="text" value={this.state.firstName} disabled={this.state.isDisabled} />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Traveller Last Name<span className='text-danger'>*</span></label>
                                  <input className="form-control" type="text" value={this.state.lastName} disabled={this.state.isDisabled} />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Gender<span className='text-danger'>*</span></label>
                                  <input className="form-control" type="text" value={this.state.gender} disabled={this.state.isDisabled} />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Nationality<span className='text-danger'>*</span></label>
                                  <input className="form-control" type="text" value={this.state.nationality} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>DoB<span className='text-danger'>*</span></label>
                                  <input className="form-control" type="text" value={this.state.dob} disabled={this.state.isDisabled} />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Age</label>
                                  <input className="form-control" type="text" value={this.state.age} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Email</label>
                                  <input className="form-control" type="text" value={this.state.email} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Mobile Number</label>
                                  <input className="form-control" type="text" value={this.state.mobCcCode +' '+ this.state.mobNumber} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className='col-12 my-2'>
                                <div className='profile-title-div'>
                                  <h4>Passport Details:</h4>
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Passport Number</label>
                                  <input className="form-control" type="text" value={this.state.passportNumber} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Issued Country{!this.state.passportNumber ? '' : <span className='text-danger'>*</span>} </label>
                                  <input className="form-control" type="text" value={this.state.issuedCountry} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Issued Date{!this.state.passportNumber ? '' : <span className='text-danger'>*</span>}</label>
                                  <input className="form-control" type="text" value={this.state.issuedDate} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Expiry Date{!this.state.passportNumber ? '' : <span className='text-danger'>*</span>}</label>
                                  <input className="form-control" type="text" value={this.state.expiredDate} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className='col-12 my-2'>
                                <div className='profile-title-div'>
                                  <h4>Address Details:</h4>
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Country</label>
                                  <input className="form-control" type="text" value={this.state.country} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>State</label>
                                  <input className="form-control" type="text" value={this.state.state} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Zipcode</label>
                                  <input className="form-control" type="text" value={this.state.zip} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>City</label>
                                  <input className="form-control" type="text" value={this.state.city} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>Area/Villege</label>
                                  <input className="form-control" type="text" value={this.state.area} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className="col-md-4">
                                <div className="form-group">
                                  <label>H.no/Apartment</label>
                                  <input className="form-control" type="text" value={this.state.houseNo} disabled={this.state.isDisabled} maxLength='80' />
                                </div>
                              </div>
                              <div className='col-sm-12 text-center'>
                                <button className='btn btn-primary' type='button' onClick={this.closeModal}>Close</button>
                              </div>
                            </div>
                          </form>
                        </div>
                      </div>
                    </Modal.Body>
                  </Modal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostAdminCusTravellerList: (reqBody, callback) => dispatch(PostAdminCusTravellerList(reqBody, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(TravallersListComponent);