/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { useParams } from "react-router-dom";

import SupportTcktViewComponent from '../../components/supportTickets/supTcktViewComponent';

const SuppTicketView = () => {
    let { id } = useParams();

    return  <SupportTcktViewComponent id={id}/>
  }

export default SuppTicketView;