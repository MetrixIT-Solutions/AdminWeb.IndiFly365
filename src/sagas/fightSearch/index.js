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
function* WatchCustomersFlightsSearchListSaga() {
    yield takeLatest('POST_CUSTOMERS_FLIGHT_SEARCH_LIST', workercaadPostAdCustFlightSearchList);
    yield takeLatest('POST_CUSTOMERS_FLIGHT_SEARCH_CALENDER_LIST', workercaadPostAdCustFlightSearchCalenderList);  
  }
  export default WatchCustomersFlightsSearchListSaga;
  //--- End: Saga main Action Watcher generator function


function* workercaadPostAdCustFlightSearchList(action) {
    const timeOutApiCall = setTimeout(() => {  action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerFlightSerachListAPI, body: action.body };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

  function* workercaadPostAdCustFlightSearchCalenderList(action) {
    const timeOutApiCall = setTimeout(() => {  action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerFlightSerachCalnderListAPI, body: action.body };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }

