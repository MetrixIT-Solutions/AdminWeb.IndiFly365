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
function* WatchUserLoginSaga() {
  yield takeLatest('POST_ADMIN_USER_LOGIN', workerPostAdminUserLogin);
  yield takeLatest('POST_ADMIN_USER_FORGOT_PASSWORD', workerPostUserForgotPassword);
  yield takeLatest('POST_ADMIN_USER_OTP_VERIFICATION', workerPostUserOtpVerification);
  yield takeLatest('POST_ADMIN_USER_RESET_PASSWORD', workerPostUserResetPassword);

}
export default WatchUserLoginSaga;
//--- End: Saga main Action Watcher generator function

function* workerPostAdminUserLogin(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostAdminUserLoginAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostUserForgotPassword(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostUserForgotPasswordAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    // yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}


function* workerPostUserOtpVerification(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostUserOtpVerificationAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    // yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostUserResetPassword(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.caadPostUserResetPasswordAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    // yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}