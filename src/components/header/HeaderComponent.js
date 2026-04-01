/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */


import React from 'react';

import hashHistory from '../../hashHistory';
import classnames from 'classnames';
import localForage from '../../hooks/localForage';

import logo from '../../assets/img/latest-logo.png';
import avatar from '../../assets/img/if365-favicon.png';

class HeaderComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpenProfileMenu: false,
      name: ''
    };
  }


  handleProfileMenu = () => {
    this.setState({
      isOpenProfileMenu: !this.state.isOpenProfileMenu
    })
  }

 componentDidMount = () => {
  this.getUserInfoData();
 }

 getUserInfoData = async () => {
  const userObj = await localForage.getItem('userInfo');
  this.setState({name: userObj.value.name });
}

handleLogOut = async () => {
  await localForage.setItem('userInfo', {});
  hashHistory.push('/');
}

  render() {
    return (
      <div className="header">
        <div className="header-left">
          <a className="logo" onClick={() => hashHistory.push('/home')}>
            <img className='img-fluid' src={logo} alt='Logo' />
          </a>
        </div>

        <a id="toggle_btn">
          <i className="fa fa-align-left"></i>
        </a>
        <a className="mobile_btn" id="mobile_btn">
          <i className="fas fa-bars"></i>
        </a>

        <ul className="nav user-menu">

          <li className="nav-item dropdown noti-dropdown">
            <a className="dropdown-toggle nav-link" data-toggle="dropdown">
              <i className="fas fa-bell"></i> <span className="badge badge-pill">3</span>
            </a>
            <div className="dropdown-menu notifications">
              <div className="topnav-dropdown-header">
                <span className="notification-title">Notifications</span>
                <a className="clear-noti"> Clear All </a>
              </div>
              <div className="noti-content">
                <ul className="notification-list">
                  <li className="notification-message">
                    <a>
                      <div className="media">
                        <span className="avatar avatar-sm">
                          <img className="avatar-img rounded-circle" alt="User Image" src="" />
                        </span>
                        <div className="media-body">
                          <p className="noti-details"><span className="noti-title">Carlson Tech</span> has
                            approved <span className="noti-title">your estimate</span></p>
                          <p className="noti-time"><span className="notification-time">4 mins ago</span>
                          </p>
                        </div>
                      </div>
                    </a>
                  </li>
                  <li className="notification-message">
                    <a>
                      <div className="media">
                        <span className="avatar avatar-sm">
                          <img className="avatar-img rounded-circle" alt="User Image" src={avatar} />
                        </span>
                        <div className="media-body">
                          <p className="noti-details"><span className="noti-title">International Software
                            Inc</span> has sent you a invoice in the amount of <span className="noti-title">$218</span></p>
                          <p className="noti-time"><span className="notification-time">6 mins ago</span>
                          </p>
                        </div>
                      </div>
                    </a>
                  </li>
                  <li className="notification-message">
                    <a>
                      <div className="media">
                        <span className="avatar avatar-sm">
                          <img className="avatar-img rounded-circle" alt="User Image" src={avatar} />
                        </span>
                        <div className="media-body">
                          <p className="noti-details"><span className="noti-title">John Hendry</span> sent
                            a cancellation request <span className="noti-title">Apple iPhone
                              XR</span></p>
                          <p className="noti-time"><span className="notification-time">8 mins ago</span>
                          </p>
                        </div>
                      </div>
                    </a>
                  </li>
                  <li className="notification-message">
                    <a>
                      <div className="media">
                        <span className="avatar avatar-sm">
                          <img className="avatar-img rounded-circle" alt="User Image" src={avatar} />
                        </span>
                        <div className="media-body">
                          <p className="noti-details"><span className="noti-title">Mercury Software
                            Inc</span> added a new product <span className="noti-title">Apple
                              MacBook Pro</span></p>
                          <p className="noti-time"><span className="notification-time">12 mins ago</span>
                          </p>
                        </div>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="topnav-dropdown-footer">
                <a>View all Notifications</a>
              </div>
            </div>
          </li>


          <li className="nav-item dropdown">
            <a onClick={this.handleProfileMenu} className="dropdown-toggle nav-link" data-toggle="dropdown">
              <span className="user-img"><img className="rounded-circle" src={avatar} width="31" alt="Dexter Smith" /> {this.state.name} </span>
            </a>
            <div className={classnames('dropdown-menu', {'show': this.state.isOpenProfileMenu})} >
              <div className="user-header">
                <div className="avatar avatar-sm">
                  <img src={avatar} alt="User Image" className="avatar-img rounded-circle" />
                </div>
                <div className="user-text">
                  <h6>{this.state.name}</h6>
                  <p className="text-muted mb-0">Administrator</p>
                </div>
              </div>
              <a className="dropdown-item">My Profile</a>
              <a className="dropdown-item">Account Settings</a>
              <a className="dropdown-item" onClick={this.handleLogOut}>Logout</a>
            </div>
          </li>

        </ul>

        <div className="top-nav-search">
          <form>
            <input type="text" className="form-control" placeholder="Search here" />
            <button className="btn" type="submit"><i className="fas fa-search"></i></button>
          </form>
        </div>
      </div>
    );
  }

}

export default HeaderComponent;
