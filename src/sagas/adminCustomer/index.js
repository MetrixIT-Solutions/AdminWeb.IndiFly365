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
function* WatchAdminCustomersSaga() {
    yield takeLatest('POST_ADMIN_CUSTOMERS_LIST', workercaadPostAdminCustomerList);
    yield takeLatest('GET_ADMIN_CUSTOMER_DATA_BY_ID', workerPostAdminCustomerViewById);
    yield takeLatest('PUT_ADMIN_CUSTOMER_DETAILS_UPDATE', workerPutAdminCustomerDetailsUpdate);
    yield takeLatest('PUT_ADMIN_CUSTOMER_STATUS_UPDATE', workerPutAdminCustomerStatusUpdate);
    yield takeLatest('POST_ADMIN_CUSTOMER_BOOKINGS_LIST', workerPostAdminCustomerBookingsList);
    yield takeLatest('POST_ADMIN_CUSTOMER_BOOKING_CANCEL', workerPostAdminCustomerBookingCancel);
    yield takeLatest('POST_ADMIN_CUSTOMER_PASSWORD_UPDATE', workerPutAdminCustomerPasswordUpdate);
    
  }
  export default WatchAdminCustomersSaga;
  //--- End: Saga main Action Watcher generator function


function* workercaadPostAdminCustomerList(action) {
    const timeOutApiCall = setTimeout(() => {  action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerListAPI, body: action.body };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }


  function* workerPostAdminCustomerViewById(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerViewAPI + action.recordId };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }
  
  function* workerPutAdminCustomerDetailsUpdate(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerDetailsUpdateAPI + action.recordId, body: action.reqBody};
      const resObj = yield call(putApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workerPutAdminCustomerStatusUpdate(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPutAdminCustomerStatusUpdateAPI, body: action.reqBody};
      const resObj = yield call(putApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }
  
  function* workerPostAdminCustomerBookingsList(action) {    
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerBookingListApi, body: action.reqBody};
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workerPostAdminCustomerBookingCancel(action) {    
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerBookingCancelApi, body: action.reqBody};
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workerPutAdminCustomerPasswordUpdate(action) {
    const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPutAdminCustomerPasswordUpdateAPI, body: action.reqBody};
      const resObj = yield call(putApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }
