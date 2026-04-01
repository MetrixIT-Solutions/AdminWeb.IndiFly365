/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { PostAdminSprtTcktList, PutAdminSprtTcktStatusUpdate } from '../../actions/login/support/SupportActions';
import { PostAdminUsersList } from '../../actions/login/adminUser/Action';
import hashHistory from '../../hashHistory';


class CustsSuprtTicketListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      statusModal: false,
      searchStr: '',
      actPgNum: 1,
      rLmt: 10,
      usersList: [],
      key: '',
      status: '',
      cHoda: '',
      stNotes: '',
      srNotes: '',
      users: '',
      assignUser: {},
      list: {},
      errorMsg: '',
      recordId: '',
      bKey: '',
    }
  }

  handleChangeStatus = (list, key, bKey) => {
    const { actPgNum, rLmt, searchStr } = this.state;
    if (key == 'Assigned') {
      const reqBody = { actPgNum, rLimit: rLmt, searchStr };
      this.props.PostAdminUsersList(reqBody, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.setState({ usersList: resObj.resData.result.admnUsersList, usersListCount: resObj.resData.result.admnUsersListCount, status: key, statusModal: true, key, list, actPgNum, rLmt, searchStr, bKey });
        } else {
          this.setState({ usersList: [], usersListCount: 0, status: key, key, list, actPgNum, rLmt, searchStr, bKey });
        }
      });
    } else {
      this.setState({ usersList: [], statusModal: true, bKey, key, status: key, list, errorMsg: '' });
    }
  }

  handleAssignUsers = (e) => {
    const users = e.target.value;
    const { usersList } = this.state;
    const assignUser = usersList.find(each => each._id == users)
    this.setState({ users, assignUser, errorMsg: '' });
  }

  handleUpdateStatus = (list, status) => {
    const { srNotes, users, assignUser } = this.state;
    if (!users && status == 'Assigned') {
      this.setState({ errorMsg: 'user is Required' });
    } else if (!srNotes) {
      this.setState({ errorMsg: 'Notes is Required' });
    } else {
      const reqBody = {
        assignUser,
        recordId: list._id,
        status, srNotes: this.state.srNotes,
        cHoda: status == 'Close' ? 'Close' : 'Active',
      }
      this.props.PutAdminSprtTcktStatusUpdate(reqBody, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.setState({ statusModal: false, srNotes: '', users: '' });
          this.props.getSupportListData(1, 10, this.props.searchStr, this.props.status);
        } else {
          this.setState({ statusModal: true, list, srNotes: '', errorMsg: "Status Update Is Failed" })
        }
      });
    }
  }

  handleRecordsLimit = (event) => {
    const rLmt = event.target.value;
    this.setState({ rLmt })
    const { actPgNum, searchStr, status } = this.props.state;
    this.props.getSupportListData(actPgNum, rLmt, searchStr, status);
  }

  handlePageChange = (actPgNum) => {
    const { rLmt, searchStr, status } = this.props.state;
    this.props.getSupportListData(actPgNum, rLmt, searchStr, status);
  }

  handleSearchChange = (e) => {
    const searchStr = e.target.value
    this.setState({ searchStr });
    if (searchStr === '') {
      const { actPgNum, rLmt, searchStr, status } = this.props.state;
      this.props.getSupportListData(actPgNum, rLmt, '', status);
    }
    else {
      const { actPgNum, rLmt, searchStr, status } = this.props.state;
      this.props.getSupportListData(actPgNum, rLmt, searchStr, status);
    }
  }
  handleKeyInput = (e) => e.key === 'Enter' && this.listApi()
    ; ''
  listApi = () => {
    const { actPgNum, rLmt, status } = this.props.state;
    this.props.getSupportListData(actPgNum, rLmt, this.state.searchStr, status);
  }

  handleEditSupTicket = (id) => {
    this.setState({ recordId: id })
    hashHistory.push('/support/edit/' + id);
  }

  render() {
    const { statusModal, list, key, users, srNotes, usersList, errorMsg, bKey } = this.state;
    const { actPgNum, rLmt, supportList, supportListCount } = this.props.state;
    return (
      <div className='card-body px-0'>
        <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
          <div className='row mb-3'>
            <div className='col-sm-12 col-md-9'>
              <div className='dataTables_length' id='datatables-reponsive_length'>
                <label>Show <select value={rLmt} onChange={this.handleRecordsLimit} name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='custom-select custom-select-sm form-control form-control-sm'>
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select> entries </label>
              </div>
            </div>
            <div className='col-sm-12 col-md-3'>
              <div className='form-group'>
                <input type='search' className='form-control form-control-sm' placeholder='Search Here' aria-controls='datatables-reponsive'
                  value={this.state.searchStr} onChange={this.handleSearchChange} onKeyPress={this.handleKeyInput} />
                  <button className='btn btn-default btn-search' onClick={this.listApi}><i className="fas fa-search"></i> </button>
              </div>
            </div>
          </div>
          <div className='table-responsive'>
            <table className='table'>
              <thead>
                <tr>
                  <th scope='col'>support Type</th>
                  <th scope='col'>Name</th>
                  <th scope='col'>Contact Number</th>
                  <th scope='col'>Contact Email</th>
                  <th scope='col'>Message</th>
                  <th scope='col'>Status</th>
                  <th scope='col'>Actions</th>
                </tr>
              </thead>
              {supportList && supportList.length > 0 ? <tbody>
                {supportList && supportList.map((list, i) => {
                  return (
                    <tr key={i}>
                      <td>{list.sType}</td>
                      <td>{list.scName}</td>
                      <td>{list.scMobNum}</td>
                      <td>{list.scEmID}</td>
                      <td>{list.sMsg}</td>
                      <td>{list.hoda}</td>
                      <td className="table-action">
                        {list.hoda == "Open" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Assigned', 'Assign') }}>Assign</button> : ''}
                        {list.hoda == "Assigned" || list.hoda == "Completed" ? <button className="btn btn-sm success m-2  btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Inprocess', 'Inprocess') }}>Inprocess</button> : ''}
                        {list.hoda == "Open" || list.hoda == "Assigned" || list.hoda == "Inprocess" || list.hoda == "Esculated" || list.hoda == "Hold" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Completed', 'Complete') }}>Complete</button> : ''}
                        {list.hoda == "Assigned" || list.hoda == "Inprocess" || list.hoda == "Completed" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Esculated', 'Esculate') }}>Esculate</button> : ''}
                        {list.hoda == "Open" || list.hoda == "Assigned" || list.hoda == "Inprocess" || list.hoda == "Esculated" || list.hoda == "Completed" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Hold', 'Hold') }}>Hold</button> : ''}
                        {list.hoda == "Close" || list.hoda == "Completed" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Open') }}>Reopen</button> : ''}
                        {list.hoda == "Inprocess" || list.hoda == "Esculated" || list.hoda == "Hold" || list.hoda == "Completed" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Assigned', 'Reassign') }}>Reassign</button> : ''}
                        <a className='me-2'><i className='fa fa-eye' onClick={() => hashHistory.push(`/support/ticket/view/${list.sTicket}`)}> </i></a>
                        <a className='me-2'><i className='fa fa-edit' onClick={() => this.handleEditSupTicket(list._id)}> </i></a>
                      </td>
                    </tr>
                  );
                })}
              </tbody> : <div className='row justify-content-start'><div className='col-sm-12'><div className=' p-4'> No Data</div></div></div>}
            </table>

            {supportListCount > 5 ?
              <div>
                <Pagination
                  activePage={actPgNum}
                  itemsCountPerPage={Number(rLmt)}
                  totalItemsCount={supportListCount}
                  pageRangeDisplayed={5}
                  onChange={this.handlePageChange}
                />
              </div> : null}
            <div>
            </div>
            <Modal show={statusModal} onHide={() => this.setState({ statusModal: false, stNotes: '', users: '' })} className='modal-s'>
              <Modal.Header closeButton>
                <Modal.Title>Customer Support/Ticket Status Update</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {/* <h5> Are you sure you want to <b>{key}</b> ?</h5> */}
                <div className='row'>
                  <div className='col-sm-12 mb-8'>
                  {usersList.length > 0 ?
                    <div className='col-12 mb-3' >
                      <h6 className='heading'>Assign to Users<span className='text-danger'>*</span></h6>
                        <select className="form-control " value={users} onChange={this.handleAssignUsers} >
                          <option value=''>select</option>
                          {usersList.map((list, i) => <option key={list._id} value={list._id}>{list.pName}</option>)}
                        </select>
                    </div> : ''}
                    <div className='col-12 mb-3'>
                      <h6 className='heading'>Customer Notes :<span className='text-danger'>*</span></h6>
                      <textarea className='form-control' name='validation-text' value={srNotes} onChange={(e) => this.setState({ srNotes: e.target.value, errorMsg: '' })}></textarea>
                    </div>
                  </div>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <p className='text-danger'>{errorMsg}</p>
                <Button variant="primary" onClick={() => this.handleUpdateStatus(list, key)}>{bKey}</Button>
                <Button variant="secondary" onClick={() => this.setState({ statusModal: false, stNotes: '', users: '' })}>close</Button>
              </Modal.Footer>
            </Modal>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  CustsSupportReducer: state.CustsSupportReducer
});

const mapDistachToProps = (dispatch) => ({
  PostAdminSprtTcktList: (body, cb) => dispatch(PostAdminSprtTcktList(body, cb)),
  PutAdminSprtTcktStatusUpdate: (body, cb) => dispatch(PutAdminSprtTcktStatusUpdate(body, cb)),
  PostAdminUsersList: (body, cb) => dispatch(PostAdminUsersList(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(CustsSuprtTicketListComponent);
