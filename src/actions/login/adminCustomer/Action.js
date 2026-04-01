/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const PostAdminCustomerList = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_LIST', body, callback});

export const GetAdminCustomerDataById = (recordId, callback) => ({type: 'GET_ADMIN_CUSTOMER_DATA_BY_ID', recordId, callback});

export const PutAdminCustomerDetailsUpdate = (reqBody, recordId, callback) => ({type: 'PUT_ADMIN_CUSTOMER_DETAILS_UPDATE', reqBody, recordId, callback});

export const PutAdminCustomerStatusUpdate = (reqBody, callback) => ({type: 'PUT_ADMIN_CUSTOMER_STATUS_UPDATE', reqBody, callback});

export const PostAdminCustomersBookingsList = (reqBody, callback) => ({type: 'POST_ADMIN_CUSTOMER_BOOKINGS_LIST', reqBody, callback});

export const PostAdminCustomersBookingCancel = (reqBody, callback) => ({type: 'POST_ADMIN_CUSTOMER_BOOKING_CANCEL', reqBody, callback});

export const PutAdminCustPasswordUpdate = (reqBody, callback) => ({type: 'POST_ADMIN_CUSTOMER_PASSWORD_UPDATE', reqBody, callback});