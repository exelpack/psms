import React, {
  useState,
  useEffect,
} from 'react';
import PropTypes from 'prop-types';
import {
  Modal,
  Spin,
} from 'antd';
import Confirm from '../Confirm';
import PurchaseOrderDescription from './PurchaseOrderDescription';
import PurchaseOrderItems from './PurchaseOrderItems';

const PurchaseOrderModal = (props) => {
  const {
    visible,
    data,
    closeModal,
    getPrDetailsForPO,
    addPurchaseOrderToPR,
    setLoading,
    onCancelSelectingPO,
  } = props;
  const [values, setValues] = useState({
    poSeries: '',
    supplierDetails: {},
    poItems: [],
    prNumbers: '',
  });
  useEffect(() => {
    const prsID = data.map((pr) => pr.price_id);
    getPrDetailsForPO(prsID)
      .then((res) => setValues({ ...res }))
  }, []);
  const {
    poItems, supplierDetails, poSeries, prNumbers,
  } = values;
  return (
    <Modal
      visible={visible}
      onCancel={closeModal}
      title="Create purchase order"
      width={1100}
      okText="Submit"
      onOk={() => Confirm(
        addPurchaseOrderToPR,
        null,
        {
          poSeries,
          prsID: data.map((pr) => pr.price_id),
        },
        setLoading,
        onCancelSelectingPO,
        closeModal,
      )}
    >
      <Spin spinning={poSeries === ''}>
        <div
          className="red-cl"
          style={{
            fontWeight: 600,
            fontSize: 18,
            margin: 1,
          }}
        >
          Please double check details before proceeding
        </div>
        <PurchaseOrderDescription
          poSeries={poSeries}
          supplierDetails={supplierDetails}
          prNumbers={prNumbers}
        />
        <p
          style={{
            fontWeight: 600,
            fontSize: 16,
            marginTop: 10,
          }}
        >
          List of all items from purchase request
        </p>
        <PurchaseOrderItems
          poItems={poItems}
        />
        <ul>
          <li className="red-cl">
            All items with same material specification,
            unit price and unit of measure will be merge as one item.
          </li>
          <li className="red-cl">Merged item will use the longest delivery date.</li>
        </ul>
      </Spin>
    </Modal>
  )
}

PurchaseOrderModal.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  visible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  getPrDetailsForPO: PropTypes.func.isRequired,
  addPurchaseOrderToPR: PropTypes.func.isRequired,
  setLoading: PropTypes.func.isRequired,
  onCancelSelectingPO: PropTypes.func.isRequired,
}

export default PurchaseOrderModal
