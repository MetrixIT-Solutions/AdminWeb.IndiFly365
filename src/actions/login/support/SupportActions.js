/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const PostAdminSprtTcktList = (body, callback) => ({type: 'POST_ADMIN_SPRT_TICKET_LIST', body, callback});
export const PostAdminSprtTcktCreate = (body, callback) => ({type: 'POST_ADMIN_SPRT_TICKET_CREATE', body, callback});
export const PutAdminSprtTcktStatusUpdate = (body, callback) => ({type: 'PUT_ADMIN_SPRT_TICKET_STATUS_UPDATE', body, callback});
export const GetAdminSprtTcktDataById = (recordId, callback) => ({type: 'GET_ADMIN_SPRT_TICKET_DATA_BY_ID', recordId, callback});
export const PutAdminSprtTcktDetailsUpdate = (reqBody, recordId, callback) => ({type: 'PUT_ADMIN_SPRT_TICKET_DETAILS_UPDATE', reqBody, recordId, callback});
export const PutAdminSprtTcktLifecycleList = (body, callback) => ({type: 'POST_ADMIN_SPRT_TICKET_LIFE_CYCLE_LIST', body, callback});
