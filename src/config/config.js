import PrPricingView from '../views/PrPricingView';
import PrView from '../views/PrView';

export const brandnameLg = { name: 'TMPLTE', suffix: 'MS' }; // BRANDNAME TO BE DISPLAY WHEN ON LG MODE,MAX OF 10 CHARACTERS FOR NAME AND 5 FOR SUFFIX
export const brandnameSm = 'TMPLTE'; // SHORTER NAME or acronym for BRANDNAME TO BE DISPLAY WHEN ON MOBILE SIZE, MAX OF 8 CHARACTERS ONLY
export const redirectPath = '/prlist'; // redirect path if successfully logged in
export const API = process.env.REACT_APP_API_URL; // api link

// https://ant.design/components/icon/ for icons
export const routes = [
  // array for routes
  {
    component: PrPricingView,
    title: 'Purchase request',
    icon: 'th-list',
    view: true, // change to false if you dont want this route to be on sidebar menu
    path: '/prlist',
  },
  {
    component: PrView,
    title: 'Pending request',
    icon: 'th-list',
    view: true, // change to false if you dont want this route to be on sidebar menu
    path: '/prprice',
  },
  {
    component: PrPricingView,
    title: 'Purchase order',
    icon: 'th-list',
    view: true, // change to false if you dont want this route to be on sidebar menu
    path: '/po',
  },
];
