import React from 'react';
import PropTypes from 'prop-types';
import { Descriptions } from 'antd';

const { Item } = Descriptions;
const PurchaseRequestDetails = (props) => {
  const {
    prReferenceDetails: {
      po,
      code,
      itemDesc,
      partNum,
      poQty,
      unitprice,
      currency,
      totalAmt,
      jo,
      joQty,
      dateNeeded,
    },
  } = props;
  return (
    <Descriptions
      style={{
        marginBottom: '15px',
      }}
      size="small"
      title="CUSTOMER'S PO &amp; JOB ORDER DETAILS"
      column={2}
      bordered
    >
      <Item label="Purchase order">{po}</Item>
      <Item label="Code">{code}</Item>

      <Item label="Item description" span={2}>{itemDesc}</Item>

      <Item label="Part number">{partNum}</Item>
      <Item label="Currency">{currency}</Item>

      <Item label="Quantity">{poQty}</Item>
      <Item label="Job order">{jo}</Item>

      <Item label="Unit price">{unitprice}</Item>
      <Item label="Job order qty.">{joQty}</Item>

      <Item label="Total amount">{totalAmt}</Item>
      <Item label="Date needed">{dateNeeded}</Item>
    </Descriptions>
  )
}

PurchaseRequestDetails.propTypes = {
  prReferenceDetails: PropTypes.objectOf(PropTypes.any).isRequired,
}

export default PurchaseRequestDetails
