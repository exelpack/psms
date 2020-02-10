export const GET_PR = 'GET_PR';
export const GET_SUPPLIER = 'GET_SUPPLIER';

export const reducer = (state = {}, action) => {
  const { payload, type } = action;

  switch (type) {
    case GET_PR:
      return {
        ...state,
        prList: payload.prList,
        prListLength: payload.prListLength,
      }
    default:
      return state;
  }
}
