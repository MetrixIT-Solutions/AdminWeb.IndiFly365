/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import apis from '../../config/apis.json';
import CountryStates from '../../config/data/CountryStates.json';
import StateDistricts from '../../config/data/StateDistricts.json';

const handlePincodeData = async (pincode, countryCode, stateCode, districtCode) => {
  // const subData = {pincode, district: '', mandals: [], mandal: '', villagesList: [], village: '', errMsg: ''};
  const subData = { pincode, errMsg: '' };
  if (countryCode == 'IND' && pincode.length > 5) {
    const url = apis.postPincodesDataAPI + pincode;
    try {
      const response = await fetch(url);
      const resObj = await response.json();
      if (resObj.status == '200') {
        const res = resObj.resData.result.data;
        const pincodeObj = res[pincode];
        if (pincodeObj && !pincodeObj.length) {
          return { statesList: CountryStates[countryCode] ? CountryStates[countryCode] : [], state: pincodeObj.state, stateCode: pincodeObj.stateCode,  ...subData };
          // return { statesList: CountryStates[countryCode] ? CountryStates[countryCode] : [], state: pincodeObj.state, stateCode: pincodeObj.stateCode, districtsList: StateDistricts[pincodeObj.stateCode] ? StateDistricts[pincodeObj.stateCode] : [], districtCode: pincodeObj?.dists[0].cityCode, ...subData };

        } else {
        }
      } else {
        return { statesList: [], state: '', stateCode: '', districtsList: [], ...subData };
      }
    } catch (err) {
      return { statesList: [], state: '', stateCode: '', districtsList: [], ...subData };
    }
  } else {
    return { pincode, statesList: CountryStates[countryCode] ? CountryStates[countryCode] : [], stateCode, districtsList: StateDistricts[stateCode] ? StateDistricts[stateCode] : [], ...subData };
  }
}

const handleStateData = async (stateCode, statesList) => {
  // const subData = {district: '', districtCode: '', mandals: [], mandal: '', villagesList: [], village: '', errMsg: ''};
  const subData = { district: '', districtCode: '', errMsg: '' };
  if (stateCode) {
    const stateData = StateDistricts[stateCode] ? StateDistricts[stateCode] : [];
    // const stateData = await statesList.find(data => data.stateCode == stateCode);
    const state = stateData.state ? stateData.state : '';
    return { state, stateCode, districtsList: stateData };
  } else {
    return { state: '', stateCode, districtsList: [], ...subData };
  }
}

const handleDistrictData = async (districtCode, districtsList) => {
  // const subData = {mandal: '', villagesList: [], village: '', errMsg: ''};
  if (districtCode) {
    // const distData = await districtsList.find(data => data.cityCode == districtCode);
    // const district = distData.city;
    return { districtCode };
    // return {district, districtCode, mandals: distData.mandals, ...subData};
  } else {
    return { district: '', districtCode };
  }
}

const handleMandalData = async (mandal, mandals) => {
  const subData = { mandal, village: '', errMsg: '' };
  if (mandal) {
    const mandalData = await mandals.find(data => data.value == mandal);
    const villagesList = mandalData.areas;
    return { villagesList, ...subData };
  } else {
    return { villagesList: [], ...subData };
  }
}

const handlePincodeExistsData = async (pincode, countryCode, stateCode, districtCode, mandal, village) => {
  const data = await handlePincodeData(pincode, countryCode);
  const statesList = data.statesList;
  // const stateData = statesList.find(data => data.stateCode == stateCode);
  // const state =  stateData ? stateData && stateData.state :  '';
  const districtsList = StateDistricts ? StateDistricts[stateCode] : [];
  // const districtData = districtsList.find(data => data.cityCode == district);
  // const districtCode = districtData ? districtData.cityCode : '';
  // const mandals = districtData ? districtData.mandals : [];
  // const mandalData = mandals.find(data => data.value == mandalValue);
  // const mandal =  mandalData ? mandalData.label : '';
  // const villagesList = mandalData ? mandalData.areas : [];
  return { pincode, errMsg: '', statesList, stateCode, districtCode, districtsList, mandal, village }
}

export { handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData };