/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

export const PostAdminUserLogin = (body, callback) => ({type: 'POST_ADMIN_USER_LOGIN', body, callback});
export const PostUserForgotPassword = (body, callback) => ({type: 'POST_ADMIN_USER_FORGOT_PASSWORD', body, callback});
export const PostUserOtpVerification = (body, callback) => ({type: 'POST_ADMIN_USER_OTP_VERIFICATION', body, callback});
export const PostUserResetPassword = (body, callback) => ({type: 'POST_ADMIN_USER_RESET_PASSWORD', body, callback});
