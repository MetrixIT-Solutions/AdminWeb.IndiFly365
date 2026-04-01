/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const PostCustomersFlightBookingsList = (body, callback) => ({type: 'POST_CUSTOMERS_FLIGHTS_BOOKINGS_LIST', body, callback});
export const PostCustomersSendBookingConfirmationMail = (body, callback) => ({type: 'POST_CUSTOMERS_SEND_BOOKING_CONFIRMATION_MAIL', body, callback});