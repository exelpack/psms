export const GET_PO = 'GET_PO';
export const ADD_INVOICE = 'ADD_INVOICE';
export const EDIT_INVOICE = 'EDIT_INVOICE';
export const DELETE_PO = 'DELETE_PO';

export const reducer = (state = {}, action) => {
  const { payload, type } = action;

  switch (type) {
  case GET_PO:
    return {
      ...state,
      poList: payload.poList,
    }
  default:
    return state;
  }
}
