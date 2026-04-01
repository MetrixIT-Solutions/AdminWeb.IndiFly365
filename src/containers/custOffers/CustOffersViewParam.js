/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */


import React from 'react';
import { useParams } from "react-router-dom";
import CustOffersView from '../custOffers/CustOffersView';

const CustOffersParam = () => {
  let { id } = useParams();

  return (
    <CustOffersView id = {id}/>
  );
}

export default CustOffersParam;