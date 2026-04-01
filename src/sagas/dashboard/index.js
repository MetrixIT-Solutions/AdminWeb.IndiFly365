/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import {postApiCall} from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

//--- Begin: Saga main Action Watcher generator function
function* WatchUserDashboardSaga() {
  yield takeLatest('POST_CUSTOMER_BOOKINGS_COUNT', workerPostCustomerBookingsCount);
  yield takeLatest('POST_CUSTOMER_BOOKINGS_COUNT_BY_DATE', workerPostCustomerBookingsCountByDate);
}
export default WatchUserDashboardSaga;
//--- End: Saga main Action Watcher generator function

function* workerPostCustomerBookingsCount(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadUserBookingsCountAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostCustomerBookingsCountByDate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadUserBookingsCountByDateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

