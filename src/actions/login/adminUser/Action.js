/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const PostAdminUsersList = (body, callback) => ({type: 'POST_ADMIN_USERS_LIST', body, callback});

export const GetAdminUserDataById = (recordId, callback) => ({type: 'GET_ADMIN_USER_DATA_BY_ID', recordId, callback});

export const PutAdminUserDetailsUpdate = (reqBody, recordId, callback) => ({type: 'PUT_ADMIN_USER_DETAILS_UPDATE', reqBody, recordId, callback});

export const PutAdminUserStatusUpdate = (reqBody, callback) => ({type: 'PUT_ADMIN_USER_STATUS_UPDATE', reqBody, callback});

export const PutAdminUserPasswordUpdate = (reqBody, callback) => ({type: 'PUT_ADMIN_USER_PASSWORD_UPDATE', reqBody, callback});