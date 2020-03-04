import React from 'react';
import PropTypes from 'prop-types';
import { Descriptions } from 'antd';

const { Item } = Descriptions;

const PurchaseOrderDescription = ({ poSeries, prNumbers, supplierDetails }) => (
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
)

PurchaseOrderDescription.propTypes = {
  poSeries: PropTypes.string.isRequired,
  prNumbers: PropTypes.string.isRequired,
  supplierDetails: PropTypes.objectOf(PropTypes.any).isRequired,
}

export default PurchaseOrderDescription
