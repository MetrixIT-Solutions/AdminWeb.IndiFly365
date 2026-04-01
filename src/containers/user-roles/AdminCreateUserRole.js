/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */


import React from 'react';
import { useParams } from "react-router-dom";
import {AdminCreateUserRoleComponent} from '../../components/user-roles';

const AdminCreateUserRole = () => {
  let { recordId } = useParams();

  return (
    <AdminCreateUserRoleComponent recordId = {recordId}/>
  );
}

export default AdminCreateUserRole;