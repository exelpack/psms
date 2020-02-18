export const GET_PR = 'GET_PR';
export const GET_PRPRICE = 'GET_PRPRICE';
export const GET_SUPPLIER = 'GET_SUPPLIER';
export const ADDEDIT_PRPRICE = 'ADDEDIT_PRPRICE';

export const reducer = (state = {}, action) => {
  const { payload, type } = action;

  switch (type) {
  case GET_PR:
    return {
      ...state,
      prList: payload.prList,
      prListLength: payload.prListLength,
    }
  case GET_PRPRICE:
    return {
      ...state,
      prPriceList: payload.prPriceList,
      prPriceListLength: payload.prPriceListLength,
    }
  case ADDEDIT_PRPRICE:
    return {
      ...state,
      prList: [
        ...state.prList.slice(0, state.prList.findIndex((pr) => pr.id === payload.newPr.id)),
        { ...payload.newPr },
        ...state.prList.slice(state.prList.findIndex((pr) => pr.id === payload.newPr.id) + 1),
      ],
    }
  default:
    return state;
  }
}
