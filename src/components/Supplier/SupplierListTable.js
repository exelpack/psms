import React from 'react';
import PropTypes from 'prop-types';
import { Table, Tooltip, Button } from 'antd';
import Confirm from '../Confirm';

const SupplierListTable = (props) => {
  const { supplierList, selectSupplier, deleteSupplier, setLoading } = props;
  const columns = [
    {
      key: 'btnDelete',
      render: (data) => (
        <Tooltip placement="right" title="Delete record">
          <Button
            icon="delete"
            onClick={() => Confirm(deleteSupplier, null, data.id, setLoading)}
            className="red-cl"
            size="small"
          />
        </Tooltip>
      ),
      align: 'center',
      width: '2%',
    },
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      align: 'center',
    },
    {
      key: 'address',
      title: 'Address',
      dataIndex: 'address',
      align: 'center',
    },
    {
      key: 'tin',
      title: 'Tin',
      dataIndex: 'tin',
      align: 'center',
    },
    {
      key: 'attention',
      title: 'Attention',
      dataIndex: 'attention',
      align: 'center',
    },
    {
      key: 'paymentTerms',
      title: 'Terms',
      dataIndex: 'paymentTerms',
      align: 'center',
    },
  ]

  return (
    <Table
      columns={columns}
      dataSource={supplierList}
      rowKey="id"
      size="small"
      bodyStyle={{
        overflowX: 'auto',
        fontSize: 12,
      }}
      onRow={(record) => ({
        onClick: () => selectSupplier(record),
      })}
      bordered
    />
  )
}
SupplierListTable.propTypes = {
  supplierList: PropTypes.arrayOf(PropTypes.object).isRequired,
  selectSupplier: PropTypes.func.isRequired,
  setLoading: PropTypes.func.isRequired,
  deleteSupplier: PropTypes.func.isRequired,
}

export default SupplierListTable
