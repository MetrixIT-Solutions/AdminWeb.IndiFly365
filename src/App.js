/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React, { useEffect  } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { connect } from 'react-redux';
import localForage from '../src/hooks/localForage';
import hashHistory from './hashHistory';
import './i18n';

import {UserLogin} from './containers/login';
import {ForgotPassword, UserLoginOtpVerification, UserResetPassword} from './containers/login/ForgotPassword/index';
import {HomePage} from './containers/home';
import {ProductsPage} from './containers/products';
import { AdminUserCreate, AdminUsersList, AdminUserEdit } from './containers/AdminUsersList';
import { SuppTicketList, SuppTicketCreate, SuppTicketEdit, SupportTicketView } from './containers/supportTickets';
import {AdminCustomerList, AdminCustomerCreate, AdminCustomerEdit} from './containers/adminCustomerList';
import {Bookings, BookingViewDetails, CustsBookings} from './containers/bookings';
import {AdminCreateUserRole} from './containers/user-roles';
import {CustOffers, CustOffersCreate, CustOfferUpdate, CustOffersViewParam} from './containers/custOffers/index';
import CustomerContactsList from './containers/contacts/CustContactsList';
import CustomerFlightsSearchList from './containers/flightSearch/CustFilghtsSearchList';
import  {Traveller}  from './containers/travellers/index';

const App = (props) => {
  const location = useLocation();

  useEffect(() => {
    handleUserLogin();
  }, [location]);

  const handleUserLogin = async () => {
    const userObj = await localForage.getItem('userInfo');
    const userData = userObj.value;
    const atObj = await localForage.getItem('accesstoken');
    const accesstoken = atObj.value;
    if(location.pathname !== '/' && location.pathname !== '/login') {
      if(!userData || !userData.userId || !accesstoken) {
        hashHistory.push('/');
      }
    }
    if(location.pathname == '/' || location.pathname == '/login' || location.pathname == '/forgot-password') {
      if(userData && userData.userId && accesstoken) {
        hashHistory.push('/home');
      }
    }
  }

  return (
    <div>
      <Routes>
        <Route path='/' element={<UserLogin />} />
        <Route path='login' element={<UserLogin />} />
        <Route path='forgot-password' element={<ForgotPassword />} />
        <Route path='otp/verification' element={<UserLoginOtpVerification />} />
        <Route path='reset/password' element={<UserResetPassword />} />
        <Route path='home' element={<HomePage />} />
        <Route path='products' element={<ProductsPage />} />
        <Route path='adminusers' element={<AdminUsersList />} />
        <Route path='support' element={<SuppTicketList />} />
        <Route path='support-create' element={<SuppTicketCreate />} />
        <Route path="support/edit/:recordId" element={<SuppTicketEdit />} />
        <Route path='adminuser-create' element={<AdminUserCreate />} />
        <Route path="adminuser/edit/:recordId" element={<AdminUserEdit />} />
        <Route path='admincustomer' element={<AdminCustomerList />} />
        <Route path='adminCustomer-create' element={<AdminCustomerCreate />} />
        <Route path="admincustomer/edit/:recordId" element={<AdminCustomerEdit />} />
        <Route path="admincustomer/bookings/:recordId" element={<Bookings />} />
        <Route path="booking-view-details/:id" element={<BookingViewDetails />} />
        <Route path="booking-view-details/:id" element={<BookingViewDetails />} />
        <Route path="customers/flight/bookings" element={<CustsBookings />} />
        <Route path="create-user-role" element={<AdminCreateUserRole />} />
        <Route path="support/ticket/view/:id" element={<SupportTicketView />} />
        <Route path="customer/offers" element={<CustOffers />} />
        <Route path="customer/offers/create" element={<CustOffersCreate />} />
        <Route path="customer/offer/update/:id" element={<CustOfferUpdate />} />
        <Route path="customer/offer/view/:id" element={<CustOffersViewParam />} />
        <Route path="contact" element ={<CustomerContactsList/>}/>
        <Route path="search-history" element ={<CustomerFlightsSearchList/>}/>
        <Route path="admincustomer/traveller/:recordId" element={<Traveller/>} />
      </Routes>
    </div>
  );
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({});

export default connect(mapStateToProps, mapDistachToProps)(App);
