/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const initialState = {
  supportList: [],
  supportCount: 0
};

const SupportReducer = (state = initialState, action) => {
  const newState = { ...state };
  const data = action.data;
  switch (action.type) {
    case 'SET_SUPPORT_LIST_DATA_RES':
      if (data.status === '200') {
        newState.supportList = data.resData.result.supportList;
        newState.supportCount = data.resData.result.supportListCount;
      } else {
        newState.supportList = [];
        newState.supportCount = 0
      }
      break;
  }

  return newState;
}

export default SupportReducer;
