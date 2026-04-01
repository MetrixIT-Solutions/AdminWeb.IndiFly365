/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const PostCustomerBookingsCount = (callback) => ({type: 'POST_CUSTOMER_BOOKINGS_COUNT', callback});
export const PostCustomerBookingsCountByDate = (body, callback) => ({type: 'POST_CUSTOMER_BOOKINGS_COUNT_BY_DATE', body, callback});