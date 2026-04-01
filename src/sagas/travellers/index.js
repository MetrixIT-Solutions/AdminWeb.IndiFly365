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
function* WatchAdminCustomersTravellerSaga() {
    yield takeLatest('POST_ADMIN_TRAVELLERS_LIST', workercaadPostAdminCusTravellerList);
  }

  export default WatchAdminCustomersTravellerSaga;
  //--- End: Saga main Action Watcher generator function

  function* workercaadPostAdminCusTravellerList(action) {
    const timeOutApiCall = setTimeout(() => {  action.callback(timeOutRes); }, 50000);
    try {
      const reqObj = { apiUrl: config.caadPostAdminCustomerTravallersListAPI, body: action.body };
      const resObj = yield call(postApiCall, reqObj);
      clearTimeout(timeOutApiCall);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(timeOutApiCall);
      action.callback(errEmptyRes);
    }
  }