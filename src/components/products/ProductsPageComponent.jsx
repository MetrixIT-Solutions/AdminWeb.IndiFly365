/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';

import hashHistory from '../../hashHistory';

const ProductsPageComponent = () => {

  return (
    <main style={{ padding: '1rem 0' }}>
      <h1>Welcome to Admin @IndiFly365 App!</h1>
      <h2 style={{color: 'yellow'}}>Products Page</h2>
      <button style={{color: 'yellow'}} onClick={() => hashHistory.push('/login')}>Logout</button>
    </main>
  );

}

export default ProductsPageComponent;
