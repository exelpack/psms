export const GET_PR = 'GET_PR';
export const GET_SUPPLIER = 'GET_SUPPLIER';
export const ADD_PRPRICE = 'ADD_PRPRICE';

export const reducer = (state = {}, action) => {
  const { payload, type } = action;

  switch (type) {
  case GET_PR:
    return {
      ...state,
      prList: payload.prList,
      prListLength: payload.prListLength,
    }
  case ADD_PRPRICE:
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
