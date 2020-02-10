import React, { createContext, useReducer } from 'react'
import PropTypes from 'prop-types';
import Axios from 'axios';
import {
  reducer,
  GET_PR,
} from './PurchaseRequestReducer';
import { headers } from '../../config/token';
import { displayErrors, displayNotification } from '../../config/display';

export const PrContext = createContext({});

function PurchaseRequestContext({ children }) {
  const API = process.env.REACT_APP_API_URL || 'http://api.exelpack.site/api';
  const defaultValue = {
    prList: [],
    prListLength: 0,
  }
  const [prValue, dispatch] = useReducer(reducer, defaultValue);
  // functions
  const getPrList = (setLoading, recordLimit = 1000) => {
    setLoading(true);

    Axios.get(`${API}psms/pr?recordCount=${recordLimit}`, headers())
      .then((res) => {
        const { prList, prListLength } = res.data;

        dispatch({
          type: GET_PR,
          payload: {
            prList,
            prListLength,
          },
        });
        setLoading(false);
      })
      .catch((err) => {
        displayErrors(err);
        setLoading(false);
      })
  }

  const getPrDetails = (id) => {

    const supplierPromise = () => Axios.get(`${API}psms/supplier`, headers());
    const prDetailsPromise = () => Axios.get(`${API}psms/pr/${id}`, headers());

    return Axios.all([supplierPromise(), prDetailsPromise()])
      .then(Axios.spread((supplier, prDetails) => {
        const { supplierList } = supplier.data;
        const { poJoDetails, prItems } = prDetails.data;
        return { supplierList, poJoDetails, prItems };
      }))
      .catch((err) => {
        displayErrors(err);
        throw new Error('Something wrong with the server!');
      })
  }

  return (
    <PrContext.Provider
      value={{
        prValue,
        getPrList,
        getPrDetails,
      }}
    >
      {children}
    </PrContext.Provider>
  )
}

PurchaseRequestContext.propTypes = {
  children: PropTypes.element.isRequired,
}

export default PurchaseRequestContext
