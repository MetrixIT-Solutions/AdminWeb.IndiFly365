/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import HeaderComponent from '../header/HeaderComponent';
import SidebarComponent from '../sidebar/SidebarComponent';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import moment from 'moment';
import Countries from '../../../config/data/Countries.json';

class AdminCreateUserRoleComponent extends React.Component {
  render() {


    return (
      <div>
        <HeaderComponent />

        <SidebarComponent />

        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="page-header">
              <div className="row align-items-center">
                <div className="col">
                  <h3 className="page-title mt-5">Create User Role</h3>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <div className='card'>
                  <div className='card-body'>
                    <div className='row'>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Enter group</label>
                          <input className="form-control" type="text" value='group' placeholder='Enter Group' />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Enter role</label>
                          <input className="form-control" type="text" value='role' placeholder='Enter role' />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Enter designation</label>
                          <input className="form-control" type="text" value='designation' placeholder='Enter designation' />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label>Status<span className='text-danger'>*</span></label>
                          <select className='form-control' id="sel2"  >
                            <option value=''>Select</option>
                            <option value='Email'>Active</option>
                            <option value='Mobile'>Inactive</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-12 text-center">
                        <p className='text-danger'>errorMessage</p>
                        <button className='btn btn-primary' type='button' >Create User Role</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

}


export default AdminCreateUserRoleComponent;