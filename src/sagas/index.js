/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import { all, fork } from 'redux-saga/effects';

import WatchUserLoginSaga from './login';
import WatchAdminUsersSaga from './adminUser/Index';
import WatchAdminSupportSaga from './support';
import WatchAdminCustomersSaga from './adminCustomer/index';
import WatchUserDashboardSaga from './dashboard/index';
import WatchCustOffersSaga from './custOffers/index';
import WatchCustBookingsSaga from './bookings/index';
import WatchAdminCustomerContactsSaga from './contacts/Index'
import WatchCustomersFlightsSearchListSaga from './fightSearch/index';
import WatchAdminCustomersTravellerSaga from './travellers/index'

function* RootSaga() {
  yield all([
    fork(WatchUserLoginSaga),
    fork(WatchAdminUsersSaga),
    fork(WatchAdminSupportSaga),
    fork(WatchAdminCustomersSaga),
    fork(WatchUserDashboardSaga),
    fork(WatchCustOffersSaga),
    fork(WatchCustBookingsSaga),
    fork(WatchAdminCustomerContactsSaga),
    fork(WatchCustomersFlightsSearchListSaga),
    fork(WatchAdminCustomersTravellerSaga)
  ]);
}

export default RootSaga;
