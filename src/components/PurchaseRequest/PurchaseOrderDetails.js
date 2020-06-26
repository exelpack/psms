import React from 'react';
import PropTypes from 'prop-types';

const PurchaseOrderDetails = ({ poItems, poPurchasesHistory }) => (
  <div style={{ margin: '15px 0' }}>
    <h4>CUSTOMER&apos;S PURCHASE ORDER ITEMS</h4>
    <table className="custom-table" border={1}>
      <thead>
        <tr>
          <th>Code</th>
          <th>Item Description</th>
          <th>Currency</th>
          <th>Budget Price</th>
          <th>Amount</th>
          <th>Budget Price Amount</th>
        </tr>
      </thead>
      <tbody>
        {poItems.map((item) => (
          <tr
            style={{
              backgroundColor: item.isMatchItem ? '#74b9ff' : '#fffff',
            }}
            key={item.id}
          >
            <td>{item.code}</td>
            <td>{item.itemDescription}</td>
            <td>{item.currency}</td>
            <td>{item.budgetPrice}</td>
            <td>{item.totalAmount.toFixed(2)}</td>
            <td>{item.budgetPriceTotal.toFixed(2)}</td>
          </tr>
        ))}
        {poItems.length > 0 && (
          <tr>
            <td colSpan="4" />
            <td>
              {poItems
                .reduce((acc, val) => acc + val.totalAmount, 0)
                .toFixed(2)}
            </td>
            <td>
              {poItems
                .reduce((acc, val) => acc + val.budgetPriceTotal, 0)
                .toFixed(2)}
            </td>
          </tr>
        )}
        {poItems.length === 0 && (
          <tr>
            <td colSpan="8">NO RECORD</td>
          </tr>
        )}
      </tbody>
    </table>
    <h4>RAW MATERIALS PURCHASED HISTORY</h4>
    <table className="custom-table" border={1}>
      <thead>
        <tr>
          <th>Supplier</th>
          <th>Job Order/s</th>
          <th>Purchase Request/s</th>
          <th>Purchase Order</th>
          <th>Item Description/s</th>
          <th>Total Amount</th>
          <th>Sent to Supplier</th>
        </tr>
      </thead>
      <tbody>
        {poPurchasesHistory.map((history) => (
          <tr key={history.poNumber}>
            <td>{history.supplierName}</td>
            <td>{history.joNumber}</td>
            <td>{history.prNumbers}</td>
            <td>{history.poNumber}</td>
            <td>{history.itemDescription}</td>
            <td>{history.totalAmount.toFixed(2)}</td>
            <td>{history.isSent}</td>
          </tr>
        ))}
        {poPurchasesHistory.length > 0 && (
          <tr>
            <td colSpan="5" />
            <td>
              {poPurchasesHistory
                .reduce((acc, val) => acc + val.totalAmount, 0)
                .toFixed(2)}
            </td>
            <td />
          </tr>
        )}
        {poPurchasesHistory.length === 0 && (
          <tr>
            <td colSpan="7">NO RECORD</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);
PurchaseOrderDetails.propTypes = {
  poItems: PropTypes.arrayOf(PropTypes.object).isRequired,
  poPurchasesHistory: PropTypes.arrayOf(PropTypes.object).isRequired,
}
export default PurchaseOrderDetails
