import React, {
  useReducer,
  createContext,
} from 'react'
import PropTypes from 'prop-types';
import Axios from 'axios';
import {
  GET_PO,
  DELETE_PO,
  UPDATE_PO,
  GET_POITEMS,
  UPDATE_POITEM,
  reducer,
} from './PurchaseOrderReducer';
import { headers } from '../../config/token';
import { displayErrors, displayNotification } from '../../config/display';

export const PoContext = createContext({});
const PurchaseOrderContext = ({ children }) => {
  const API = process.env.REACT_APP_API_URL || 'http://api.exelpack.site/api/';
  const defaultValue = ({
    poList: [],
    poInvoiceList: [],
    supplierOption: [],
    poItems: [],
  });
  const [poValue, dispatch] = useReducer(reducer, defaultValue);

  const getPo = (setLoading, recordLimit = 1000) => {
    setLoading(true);
    Axios.get(`${API}psms/po?recordCount=${recordLimit}`, headers())
      .then((res) => {
        const { poList, supplierList } = res.data;
        dispatch({
          type: GET_PO,
          payload: {
            poList,
            supplierList,
          },
        })
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        displayErrors(err);
      })
  }

  const printPo = (setLoading, id) => {
    setLoading(true);
    Axios({
      url: `${API}psms/po/print/${id}`,
      method: 'get',
      responseType: 'blob',
      ...headers(),
    })
      .then((res) => {
        displayNotification('success', 'File successfully generated');
        // Create a Blob from the PDF Stream
        const file = new Blob(
          [res.data],
          { type: 'application/pdf' },
        );
        // Build a URL from the file
        const fileURL = URL.createObjectURL(file);
        // Open the URL on new Window
        window.open(fileURL);
        setLoading(false);
      })
  }

  const cancelPo = (id, setLoading) => {
    setLoading(true);
    Axios.delete(`${API}psms/po/${id}`, headers())
      .then((res) => {
        const { message } = res.data;
        dispatch({
          type: DELETE_PO,
          payload: {
            id,
          },
        })
        displayNotification('success', message);
        setLoading(false);
      })
      .catch((err) => {
        displayErrors(err);
        setLoading(false);
      })
  }

  const updatePo = (values, setLoading) => {
    setLoading(true);
    Axios.put(`${API}psms/po/${values.id}`, values, headers())
      .then((res) => {
        const { message, newPo } = res.data;
        dispatch({
          type: UPDATE_PO,
          payload: {
            newPo,
          },
        })
        displayNotification('success', message);
        setLoading(false);
      })
      .catch((err) => {
        displayErrors(err);
        setLoading(false);
      })
  }

  const getPoInfo = (id) => Axios.get(`${API}psms/po/${id}`, headers())
    .then((res) => {
      const { poItems } = res.data;
      return poItems;
    })
    .catch((err) => {
      displayErrors(err);
      throw new Error('Something wrong with the server')
    })

  const getPoItems = (setLoading, recordLimit = 1000) => {
    setLoading(true);

    Axios.get(`${API}psms/poitem?recordCount=${recordLimit}`, headers())
      .then((res) => {
        const { poItems, supplierList } = res.data;
        dispatch({
          type: GET_POITEMS,
          payload: {
            poItems,
            supplierList,
          },
        });
        setLoading(false);
      })
      .catch((err) => {
        displayErrors(err);
        setLoading(false);
      })
  }

  const getPoItemDeliveries = (id) => Axios.get(`${API}psms/po/invoice/${id}`, headers())
    .then((res) => {
      const { supplierDeliveries } = res.data;
      return supplierDeliveries;
    })
    .catch((err) => {
      displayErrors(err);
      throw new Error('Something wrong with the server');
    })

  const addPoItemDelivery = (values) => Axios.post(`${API}psms/po/invoice`, values, headers())
    .then((res) => {
      const { newDelivery, newItem } = res.data;
      dispatch({
        type: UPDATE_POITEM,
        payload: {
          newItem,
        },
      })
      return newDelivery;
    })
    .catch((err) => {
      displayErrors(err);
      throw new Error('Something wrong with the server');
    })

  const editPoItemDelivery = (values) => Axios.put(`${API}psms/po/invoice/${values.id}`, values, headers())
    .then((res) => {
      const { newDelivery, newItem } = res.data;
      dispatch({
        type: UPDATE_POITEM,
        payload: {
          newItem,
        },
      })
      return newDelivery;
    })
    .catch((err) => {
      displayErrors(err);
      throw new Error('Something wrong with the server');
    })

  const deletePoItemDelivery = (id) => Axios.delete(`${API}psms/po/invoice/${id}`, headers())
    .then((res) => {
      const { newItem } = res.data;
      dispatch({
        type: UPDATE_POITEM,
        payload: {
          newItem,
        },
      })
    })
    .catch((err) => {
      displayErrors(err);
      throw new Error('Something wrong with the server');
    })

  return (
    <PoContext.Provider
      value={{
        poValue,
        getPo,
        printPo,
        cancelPo,
        updatePo,
        getPoInfo,
        getPoItems,
        getPoItemDeliveries,
        addPoItemDelivery,
        editPoItemDelivery,
        deletePoItemDelivery,
      }}
    >
      {children}
    </PoContext.Provider>
  )
}

PurchaseOrderContext.propTypes = {
  children: PropTypes.element.isRequired,
}

export default PurchaseOrderContext
