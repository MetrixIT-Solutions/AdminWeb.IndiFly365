/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import { put, select, call, takeLatest } from 'redux-saga/effects';
import { postApiCall, putApiCall } from '../../server/ApiCallManager';
import config from '../../../config/apis.json';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

//--- Begin: Saga main Action Watcher generator function
function* WatchAdminSupportSaga() {
  yield takeLatest('POST_ADMIN_SPRT_TICKET_LIST', workerPostAdminSprtList);
  yield takeLatest('POST_ADMIN_SPRT_TICKET_CREATE', workerPostAdminSprtCreate);
  yield takeLatest('PUT_ADMIN_SPRT_TICKET_STATUS_UPDATE', workerPutAdminSprtStatusUpdate);
  yield takeLatest('PUT_ADMIN_SPRT_TICKET_DETAILS_UPDATE', workerPutAdminSprtDetailsUpdate);
  yield takeLatest('GET_ADMIN_SPRT_TICKET_DATA_BY_ID', workerGetAdminSprtDetailsViewById);
  yield takeLatest('POST_ADMIN_SPRT_TICKET_LIFE_CYCLE_LIST', workerPostAdminSprtLifecycleList);
}
export default WatchAdminSupportSaga;
//--- End: Saga main Action Watcher generator function


function* workerPostAdminSprtList(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.caPostAdminSupTcktListAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    yield put({ type: 'SET_SUPPORT_LIST_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostAdminSprtCreate(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.caPostAdminSupTcktCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPutAdminSprtStatusUpdate(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.caPutAdminSupTcktUpdateAPI, body: action.body };
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPutAdminSprtDetailsUpdate(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.caPutAdminSupTcktDetailsUpdateAPI + action.recordId, body: action.reqBody };
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerGetAdminSprtDetailsViewById(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.caadPostAdminSupTcktViewAPI + action.recordId };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostAdminSprtLifecycleList(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.caPostAdminSupTcktLifeCycleListAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}