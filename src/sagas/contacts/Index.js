/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import {put, select, call, takeLatest } from 'redux-saga/effects';
import {postApiCall, putApiCall} from '../../server/ApiCallManager';
import config from '../../../config/apis.json';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

//--- Begin: Saga main Action Watcher generator function
function* WatchAdminCustomerContactsSaga() {
    yield takeLatest('POST_ADMIN_CUSTOMERS_CONTACTS_LIST', workerPostAdminCustomerContactsList);
    yield takeLatest('POST_ADMIN_CUSTOMERS_CONTACTS_STATUS_COUNTS', workerPostAdminCustomerContactsStatusCount);
    yield takeLatest('POST_ADMIN_CUSTOMERS_CONTACTS_STATUS_UPDATE', workerPostAdminCustomerContactsStatusUpdate);
  }
  export default WatchAdminCustomerContactsSaga;
  //--- End: Saga main Action Watcher generator function

function* workerPostAdminCustomerContactsList(action) {
    const timeOutApiCall = setTimeout(() => {  action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerContactsListAPI, body: action.body };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workerPostAdminCustomerContactsStatusCount(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
    try {
      const reqBody = { apiUrl: config.caadPostAdminCustomerContactsStatusCountsAPI, body: action.body };
      const resObj = yield call(postApiCall, reqBody);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }


  function* workerPostAdminCustomerContactsStatusUpdate(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
    try {
      const reqBody = { apiUrl: config.caadPostAdminCustomerContactsStatusUpdateAPI, body: action.body };
      const resObj = yield call(postApiCall, reqBody);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }
