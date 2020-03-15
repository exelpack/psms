import React from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';

const SupplierDeliveryTable = (props) => {
  const { supplierDeliveries } = props;

  const columns = [
    {
      key: 'invoiceNumber',
      dataIndex: 'invoiceNumber',
      title: 'Invoice Number',
      align: 'center',
    },
    {
      key: 'drNumber',
      dataIndex: 'drNumber',
      title: 'Delivery Receipt',
      align: 'center',
    },
    {
      key: 'date',
      dataIndex: 'date',
      title: 'Date',
      align: 'center',
    },
    {
      key: 'drquantity',
      dataIndex: 'drquantity',
      title: 'DR Quantity',
      align: 'center',
    },
    {
      key: 'inspectedQty',
      dataIndex: 'inspectedQty',
      title: 'Inspected Qty.',
      align: 'center',
    },
    {
      key: 'receivedQty',
      dataIndex: 'receivedQty',
      title: 'Received Qty.',
      align: 'center',
    },
  ]

  return (
    <Table
      rowKey="id"
      dataSource={supplierDeliveries}
      columns={columns}
      size="small"
      pagination={false}
      style={{
        marginTop: 5,
      }}
      bodyStyle={{
        overFlowX: 'auto',
        fontSize: 12,
      }}
      bordered
    />
  )
}

SupplierDeliveryTable.propTypes = {
  supplierDeliveries: PropTypes.arrayOf(PropTypes.object).isRequired,
}
export default SupplierDeliveryTable
