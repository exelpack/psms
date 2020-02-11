import React, { createContext, useReducer } from 'react'
import PropTypes from 'prop-types';
import Axios from 'axios';
import {
  reducer,
  GET_PR,
  ADD_PRPRICE,
} from './PurchaseRequestReducer';
import { headers } from '../../config/token';
import { displayErrors, displayNotification } from '../../config/display';

export const PrContext = createContext({});

function PurchaseRequestContext({ children }) {
  const API = process.env.REACT_APP_API_URL || 'http://api.exelpack.site/api/';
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

  const getItemSupplierPrice = (prId, supplierId) => Axios.get(`${API}psms/pr/${prId}/${supplierId}`, headers())
    .then((res) => {
      const { prPricing } = res.data;
      return { prPricing };
    })
    .catch((err) => {
      displayErrors(err);
      throw new Error('Something wrong with the server!');
    })

  const addPriceToPr = (values, setLoading, closeModal, setSubmitting) => {
    setLoading(true);

    Axios.post(`${API}psms/pr`, values, headers())
      .then((res) => {
        const { newPr } = res.data;
        dispatch({
          type: ADD_PRPRICE,
          payload: { newPr },
        })
        setLoading(false);
        closeModal();
      })
      .catch((err) => {
        displayErrors(err);
        setLoading(false);
        setSubmitting(false);
      })
  }

  return (
    <PrContext.Provider
      value={{
        prValue,
        getPrList,
        getPrDetails,
        getItemSupplierPrice,
        addPriceToPr,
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
