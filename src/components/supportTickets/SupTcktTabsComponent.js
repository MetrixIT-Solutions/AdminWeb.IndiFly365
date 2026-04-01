/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { connect } from 'react-redux';

import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import hashHistory from '../../hashHistory';
import SupTcktListComponent from './SupTcktListComponent';
import { PostAdminSprtTcktList } from '../../actions/login/support/SupportActions';

class CustsSupportTicketTabComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      placement: 'end',
      enableDrawer: false,
      supportList: [],
      supportListCount: 0,
      searchStr: '',
      actPgNum: 1,
      rLmt: 10,
      action: '',
      status: 'Open'
    }
  }

  componentDidMount = () => {
    const { actPgNum, rLmt, searchStr, status } = this.state;
    this.getSupportListData(actPgNum, rLmt, searchStr, status);
  }

  getSupportListData = (actPgNum, rLmt, searchStr, status) => {
    const reqBody = { actPgNum, rLmt, searchStr, status };
    this.props.PostAdminSprtTcktList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        var supportList = resObj.resData.result.supportList;
        var supportListCount = resObj.resData.result.supportListCount;
        this.setState({ actPgNum, rLmt, searchStr, status, supportList, supportListCount });
      } else {
        this.setState({ actPgNum, rLmt, searchStr, status, supportList: [], supportListCount: 0 })
      }
    })
  }

  handleSelectTab = (key) => {
    this.setState({ status: key });
    this.getSupportListData(this.state.actPgNum, this.state.rLmt, this.state.searchStr, key);
  }

  handleShow = () => this.setState({ show: !this.state.show })
  handleClose = () => this.setState({ show: false });
  handleOpenDrawer = () => this.setState({ enableDrawer: !this.state.enableDrawer })

  render() {
    return (
      <div  className='main-wrapper'>
        <HeaderComponent />
        <SidebarComponent />
        <div className="page-wrapper">
          {/* <main className='content'> */}
          <div className='content container-fluid'>
            <div className='row'>
              <div className='col-12'>
                <nav className='--bs-breadcrumb-divider breadcrumb  mb-0  ps-0' >
                  <ol class="breadcrumb mb-0 ps-0">
                    <li class="breadcrumb-item"><a onClick={()=> hashHistory.push('/')} >Dashboard</a></li>
                    <li class="breadcrumb-item" ><a onClick={()=> hashHistory.push('/admincustomer')} >Customers</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Customer Tickets / Support</li>
                  </ol>
                </nav>
                <div className='card'>
                  <div className='card-header'>
                    <div className='row align-items-center'>
                      <div className="col-sm-12">
                        <h4 className="card-title float-left mt-2">Customer Tickets / Support</h4>
                        <a onClick={() => hashHistory.push('/support-create')} className="btn btn-primary float-right veiwbutton"><i className='fas fa-plus'></i> Add Support</a>
                      </div>
                    </div>
                  </div>
                  <div className='card-body booking_card'>
                    <div className='table-responsive'>
                      <div id='datatables-reponsive_filter' className='dataTables_wrapper dt-bootstrap4 no-footer'>
                        <div className='row'>
                          <div className='col-md-12'>
                            <Tabs id='left-tabs-example' defaultActiveKey='Open' value={this.state.status} onSelect={(key) => this.handleSelectTab(key)}>
                              <Tab eventKey='Open' title="Open">
                                <SupTcktListComponent state={this.state} supportList={this.state.supportList} supportListCount={this.state.supportListCount} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                  searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                              </Tab>
                              <Tab eventKey='Assigned' title="Assigned">
                                <SupTcktListComponent state={this.state} supportList={this.state.supportList} supportListCount={this.state.supportListCount} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                  searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                              </Tab>
                              <Tab eventKey='Inprocess' title="Inprocess">
                                <SupTcktListComponent state={this.state} supportList={this.state.supportList} supportListCount={this.state.supportListCount} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                  searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                              </Tab>
                              <Tab eventKey='Esculated' title="Esculated">
                                <SupTcktListComponent state={this.state} supportList={this.state.supportList} supportListCount={this.state.supportListCount} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                  searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                              </Tab>
                              <Tab eventKey='Hold' title="Hold">
                                <SupTcktListComponent state={this.state} supportList={this.state.supportList} supportListCount={this.state.supportListCount} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                              </Tab>
                              <Tab eventKey='Completed' title="Completed">
                                <SupTcktListComponent state={this.state} supportList={this.state.supportList} supportListCount={this.state.supportListCount} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                  searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                              </Tab>
                              <Tab eventKey='Closed' title="Closed">
                                <SupTcktListComponent state={this.state} supportList={this.state.supportList} supportListCount={this.state.supportListCount} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                  searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                              </Tab>
                            </Tabs>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* </main> */}
        </div>
      </div>
    );
  }
}
const mapStateToProps = (state) => ({
  SupportReducer: state.SupportReducer
});
const mapDistachToProps = (dispatch) => ({
  PostAdminSprtTcktList: (body, cb) => dispatch(PostAdminSprtTcktList(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(CustsSupportTicketTabComponent);