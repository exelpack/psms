import React, {
  useState,
  useEffect,
} from 'react';
import PropTypes from 'prop-types';
import {
  Modal,
  Descriptions,
  Spin,
} from 'antd';

const Item = Descriptions;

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
      width="60%"
      okText="Submit"
      onOk={() => addPurchaseOrderToPR(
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
        <Descriptions
          size="small"
          column={1}
          bordered
        >
          <Item label="Purchase order">
            {poSeries}
          </Item>
          <Item label="Purchase request number/s">
            {prNumbers}
          </Item>
          <Item label="Supplier name">
            {supplierDetails.supplierName}
          </Item>
          <Item label="Address">
            {supplierDetails.address}
          </Item>
          <Item label="TIN">
            {supplierDetails.tin}
          </Item>
          <Item label="Attention to">
            {supplierDetails.attention}
          </Item>
          <Item label="Payment terms">
            {supplierDetails.paymentTerms}
          </Item>
        </Descriptions>
        <p
          style={{
            fontWeight: 600,
            fontSize: 16,
            marginTop: 10,
          }}
        >
          List of all items from purchase request
        </p>
        <table
          style={{ marginTop: 10 }}
          className="custom-table"
          border={1}
        >
          <thead>
            <tr>
              <th>Code</th>
              <th>Material specification</th>
              <th>Unit</th>
              <th>Quantity</th>
              <th>Unit price</th>
              <th>Amount</th>
              <th>Delivery date</th>
            </tr>
          </thead>
          <tbody>
            {poItems.map((item) => (
              <tr key={item.id}>
                <td>{item.code}</td>
                <td>{item.materialSpecification}</td>
                <td>{item.unit}</td>
                <td>{item.quantity}</td>
                <td>{item.unitprice}</td>
                <td>{(item.unitprice * item.quantity).toFixed(2)}</td>
                <td>{item.deliveryDate}</td>
              </tr>
            ))}

            {poItems && poItems.length > 0 && (
              <tr>
                <td colSpan="5" />
                <td>
                  {poItems.reduce((accu, item) => accu
                    + (item.quantity * item.unitprice), 0).toFixed(2)}
                </td>
                <td />
              </tr>
            )}

            {(!poItems || poItems.length < 1) && (
              <tr>
                <td colSpan="7">NO RECORD</td>
              </tr>
            )}
          </tbody>
        </table>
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
