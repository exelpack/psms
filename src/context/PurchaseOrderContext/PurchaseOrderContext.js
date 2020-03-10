import React, {
  useReducer,
  createContext,
} from 'react'
import PropTypes from 'prop-types';
import Axios from 'axios';
import {
  GET_PO,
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
  });
  const [poValue, dispatch] = useReducer(reducer, defaultValue);

  const getPo = (setLoading, recordLimit = 1000) => {
    setLoading(true);
    Axios.get(`${API}psms/po?recordCount=${recordLimit}`, headers())
      .then((res) => {
        const { poList } = res.data;
        dispatch({
          type: GET_PO,
          payload: {
            poList,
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

  const cancelPo = (setLoading, id) => {
    console.log('test');
  }

  return (
    <PoContext.Provider
      value={{
        poValue,
        getPo,
        printPo,
        cancelPo,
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
