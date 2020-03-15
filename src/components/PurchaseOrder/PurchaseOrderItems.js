import React from 'react';
import PropTypes from 'prop-types';

const PurchaseOrderItems = ({ poItems }) => {
  const isViewFromPo = poItems.length > 0
    && Object.prototype.hasOwnProperty.call(poItems[0], 'prnumber')
    && Object.prototype.hasOwnProperty.call(poItems[0], 'delivered');

  let noRecord = (
    <tr>
      <td colSpan="7">NO RECORD</td>
    </tr>
  );
  if (isViewFromPo) {
    noRecord = (
      <tr>
        <td colSpan="9">NO RECORD</td>
      </tr>
    )
  }
  return (
    <table
      style={{ marginTop: 10 }}
      className="custom-table"
      border={1}
    >
      <thead>
        <tr>
          {isViewFromPo && <th>P.R.</th>}
          <th>Code</th>
          <th>Material specification</th>
          <th>Unit</th>
          <th>Quantity</th>
          <th>Unit price</th>
          <th>Amount</th>
          <th>Delivery date</th>
          {isViewFromPo && <th>Delivered</th>}
        </tr>
      </thead>
      <tbody>
        {poItems.map((item) => (
          <tr key={item.id}>
            {isViewFromPo && <td>{item.prnumber}</td>}
            <td>{item.code}</td>
            <td>{item.materialSpecification}</td>
            <td>{item.unit}</td>
            <td>{item.quantity}</td>
            <td>{item.unitprice}</td>
            <td>{(item.unitprice * item.quantity).toFixed(2)}</td>
            <td>{item.deliveryDate}</td>
            {isViewFromPo && <td>{item.delivered}</td>}
          </tr>
        ))}

        {poItems && poItems.length > 0 && !isViewFromPo && (
          <tr>
            <td colSpan="6" />
            <td>
              {poItems.reduce((accu, item) => accu
                + (item.quantity * item.unitprice), 0).toFixed(2)}
            </td>
          </tr>
        )}

        {poItems && poItems.length > 0 && isViewFromPo && (
          <tr>
            <td colSpan="6" />
            <td>
              {poItems.reduce((accu, item) => accu
                + (item.quantity * item.unitprice), 0).toFixed(2)}
            </td>
            <td />
            <td />
          </tr>
        )}
        {!poItems && poItems.length < 1 && noRecord}
      </tbody>
    </table>
  )
}
PurchaseOrderItems.propTypes = {
  poItems: PropTypes.arrayOf(PropTypes.object).isRequired,
}

export default PurchaseOrderItems
