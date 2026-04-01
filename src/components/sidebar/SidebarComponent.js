/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import hashHistory from '../../hashHistory';

import classnames from 'classnames';

class SidebarComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpenUsers: false,
      isOpenCustomers: false
    };
  }

  handleOpenUsers = () => {
    this.setState({ 
      isOpenUsers: !this.state.isOpenUsers,
      isOpenCustomers: false
    })
  }

  handleOpenCustomers = () => {
    this.setState({ 
      isOpenCustomers: !this.state.isOpenCustomers,
      isOpenUsers: false
    })
  }

  render() {
    return (
      <div className="sidebar" id="sidebar">
        <div className="sidebar-inner slimscroll">
          <div id="sidebar-menu" className="sidebar-menu">
            <ul>
              <li className="active">
                <a onClick={() => hashHistory.push('/home')}><i className="fas fa-tachometer-alt" ></i> <span>Dashboard</span></a>
              </li>
              <li className="list-divider"></li>
              <li>
                <a><i className="fas fa-suitcase"></i> <span> Reports </span> </a>
              </li>
              <li className="submenu">
                <a onClick={this.handleOpenUsers} className={classnames('sidebar-link ', { 'collapsed ': this.state.isOpenUsers })}><i className="fas fa-user"></i> <span> Admin Users </span> <span className="menu-arrow"></span></a>
                {this.state.isOpenUsers &&
                <ul className='submenu_class' style={{display: 'block'}}>
                  <li><a onClick={() => hashHistory.push('/adminusers')}> Users </a></li>
                  {/* <li><a> User Roles </a></li> */}
                </ul>
                }
              </li>
              <li className="submenu">
                <a onClick={this.handleOpenCustomers} className={classnames('sidebar-link', {'collapsed' : this.state.isOpenCustomers})}><i className="fas fa-user"></i> <span> Customers </span> <span className="menu-arrow"></span></a>
                {this.state.isOpenCustomers &&
                <ul className="submenu_class" style={{display: 'block'}}>
                  <li><a onClick={() => hashHistory.push('/admincustomer')}> Customers</a></li>
                  <li><a onClick={() => hashHistory.push('/customers/flight/bookings')}> Bookings </a></li>
                  <li onClick={() => hashHistory.push('/support')}><a> Support Tickets </a></li>
                  <li onClick={() => hashHistory.push('/customer/offers')}> <a>Offers </a></li>
                  <li onClick={() => hashHistory.push('/contact')}> <a>Contacts </a></li>                 
                   <li onClick={() => hashHistory.push('/search-history')}> <a>Search History </a></li>
                </ul>
                }
              </li>
              {/* <li>
                <a href="pricing.html"><i className="far fa-money-bill-alt"></i> <span>Pricing</span></a>
              </li>
              <li>
                <a href="calendar.html"><i className="fas fa-calendar-alt"></i> <span>Calendar</span></a>
              </li>
              <li>
                <a href="settings.html"><i className="fas fa-cog"></i> <span>Settings</span></a>
              </li> */}
            </ul>
          </div>
        </div>
      </div>
    );
  }

}


export default SidebarComponent;
