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
function* WatchAdminUsersSaga() {
    yield takeLatest('POST_ADMIN_USERS_LIST', workerPostAdminUsersList);
    yield takeLatest('GET_ADMIN_USER_DATA_BY_ID', workerGetAdminUserDataById);
    yield takeLatest('PUT_ADMIN_USER_DETAILS_UPDATE', workerPutAdminUserDetailsUpdate);
    yield takeLatest('PUT_ADMIN_USER_STATUS_UPDATE', workerPutAdminUserStatusUpdate);
    yield takeLatest('PUT_ADMIN_USER_PASSWORD_UPDATE', workerPutAdminUserPasswordUpdate);

  }
  export default WatchAdminUsersSaga;
  //--- End: Saga main Action Watcher generator function


function* workerPostAdminUsersList(action) {
    const timeOutApiCall = setTimeout(() => {  action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminUsersListAPI, body: action.body };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workerGetAdminUserDataById(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminUserViewAPI + action.recordId };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }
  
  function* workerPutAdminUserDetailsUpdate(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminUserDetailsUpdateAPI + action.recordId, body: action.reqBody};
      const resObj = yield call(putApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workerPutAdminUserStatusUpdate(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPutAdminUserStatusUpdateAPI, body: action.reqBody};
      const resObj = yield call(putApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workerPutAdminUserPasswordUpdate(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPutAdminUserPasswordUpdateAPI, body: action.reqBody};
      const resObj = yield call(putApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }