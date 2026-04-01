/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const postAdminCustomerContactsList = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_CONTACTS_LIST', body, callback});
export const postAdminCustomerContactsStatusCounts = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_CONTACTS_STATUS_COUNTS', body, callback});
export const postAdminCustomerContactsStatusUpdate = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_CONTACTS_STATUS_UPDATE', body, callback});