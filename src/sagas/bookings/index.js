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
function* WatchCustBookingsSaga() {
  yield takeLatest('POST_CUSTOMERS_FLIGHTS_BOOKINGS_LIST', workerPostCustomersFLightBookingsList);
  yield takeLatest('POST_CUSTOMERS_SEND_BOOKING_CONFIRMATION_MAIL', workerPostCustomersSendBookingConfirmationMail);
}
export default WatchCustBookingsSaga;
//--- End: Saga main Action Watcher generator function


function* workerPostCustomersFLightBookingsList(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadCustsFlightBookingsListAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostCustomersSendBookingConfirmationMail(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadCustsSendBkngConfirmationMailAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}