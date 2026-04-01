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
function* WatchCustOffersSaga() {
  yield takeLatest('POST_ADMIN_CUSTOMERS_OFFERS_LIST', workerPostAdminCustomersOffersList);
  yield takeLatest('POST_ADMIN_CUSTOMERS_OFFERS_CREATE', workerPostAdminCustomersOffersCreate);
  yield takeLatest('POST_ADMIN_CUSTOMERS_OFFERS_STATUS_UPDATE', workerPostAdminCustomersOffersStatusUpdate);
  yield takeLatest('POST_ADMIN_CUSTOMERS_OFFERS_VIEW', workerPostAdminCustomersOfferView);
  yield takeLatest('POST_ADMIN_CUSTOMERS_OFFERS_UPDATE', workerPostAdminCustomersOffersUpdate);
}
export default WatchCustOffersSaga;
//--- End: Saga main Action Watcher generator function

function* workerPostAdminCustomersOffersList(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostAdminCustomerOffersAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostAdminCustomersOffersCreate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostAdminCustomerOffersCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostAdminCustomersOffersStatusUpdate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostAdminCustomerOffersStatusUpdateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostAdminCustomersOfferView(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostAdminCustomerOffersViewAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostAdminCustomersOffersUpdate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostAdminCustomerOffersUpdateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}