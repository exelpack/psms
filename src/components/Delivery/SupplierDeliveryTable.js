import React from 'react';
import PropTypes from 'prop-types';
import {
  Table,
  Tooltip,
  Button,
  Icon,
} from 'antd';
import Confirm from '../Confirm';

const SupplierDeliveryTable = (props) => {
  const { supplierDeliveries, onClickOpenForm, onClickDelete } = props;

  const columns = [
    {
      key: 'removedDelivery',
      render: (data) => {
        if (data.receivedQty > 0) return <Icon className="bl-cl" type="stop" />

        return (
          <Tooltip
            placement="right"
            title="Removed delivery record"
          >
            <Button
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                Confirm(onClickDelete, null, data.id)
              }}
              className="red-cl"
              icon="delete"
            />
          </Tooltip>
        )
      },
      align: 'center',
      width: '2%',
    },
    {
      key: 'invoice',
      dataIndex: 'invoice',
      title: 'Invoice Number',
      align: 'center',
    },
    {
      key: 'dr',
      dataIndex: 'dr',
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
      key: 'quantity',
      dataIndex: 'quantity',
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
      onRow={(record) => ({
        onClick: () => onClickOpenForm(record),
      })}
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
  onClickOpenForm: PropTypes.func.isRequired,
  onClickDelete: PropTypes.func.isRequired,
}
export default SupplierDeliveryTable
