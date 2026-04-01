/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const PostAdminCustomersOffersList = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_OFFERS_LIST', body, callback});
export const PostAdminCustomersOffersCreate = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_OFFERS_CREATE', body, callback});
export const PostAdminCustomersOffersStatusUpdate = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_OFFERS_STATUS_UPDATE', body, callback});
export const PostAdminCustomersOffersView = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_OFFERS_VIEW', body, callback});
export const PostAdminCustomersOffersUpdate = (body, callback) => ({type: 'POST_ADMIN_CUSTOMERS_OFFERS_UPDATE', body, callback});