import { wasteMap } from './wasteMap.js';

export function getWasteInfo(className) {

  return wasteMap[className] || {

    category: 'Không xác định',

    recyclable: false,

    binColor: 'white',

    instruction: 'Không xác định nơi bỏ'
  };
}