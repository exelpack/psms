import React from 'react';
import {
  Table,
  Button,
  Tooltip,
  Icon,
} from 'antd';
import PropTypes from 'prop-types';
import Confirm from '../Confirm';

const PurchaseOrderTable = (props) => {
  const {
    poList, printPo, cancelPo, setLoading,
  } = props;
  const columns = [
    {
      key: 'printBtn',
      render: (data) => (
        <Tooltip
          placement="right"
          title="Print purchase order"
        >
          <Button
            size="small"
            onClick={() => printPo(setLoading, data.id)}
            icon="printer"
            className="bl-cl"
          />
        </Tooltip>
      ),
      width: '2%',
      align: 'center',
    },
    {
      key: 'deleteBtn',
      render: (data) => {
        if (data.status === 'PARTIAL' || data.status === 'DELIVERED') return <Icon type="stop" className="bl-cl" />
        return (
          <Tooltip
            placement="right"
            title="Delete record"
          >
            <Button
              size="small"
              onClick={() => cancelPo(setLoading, data.id)}
              icon="delete"
              className="red-cl"
            />
          </Tooltip>
        )
      },
      width: '2%',
      align: 'center',
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      filters: [
        {
          text: 'PENDING',
          value: 'PENDING',
        },
        {
          text: 'SENT',
          value: 'SENT',
        },
        {
          text: 'PARTIAL',
          value: 'PARTIAL',
        },
        {
          text: 'DELIVERED',
          value: 'DELIVERED',
        },
      ],
      onFilter: (value, record) => record.status.indexOf(value) === 0,
      sorter: (a, b) => {
        const A = a.status ? a.status : '';
        const B = b.status ? b.status : '';
        return A.localeCompare(B);
      },
      align: 'center',
    },
    {
      key: 'itemCount',
      title: 'Item/s',
      dataIndex: 'itemCount',
      width: '2%',
      align: 'center',
    },
    {
      key: 'supplier',
      title: 'Supplier',
      dataIndex: 'supplier',
      align: 'center',
      sorter: (a, b) => {
        const A = a.supplier ? a.supplier : '';
        const B = b.supplier ? b.supplier : '';
        return A.localeCompare(B);
      },
    },
    {
      key: 'poNum',
      title: 'Purchase Order',
      dataIndex: 'poNum',
      align: 'center',
      sorter: (a, b) => {
        const A = a.poNum ? a.poNum : '';
        const B = b.poNum ? b.poNum : '';
        return A.localeCompare(B);
      },
    },
    {
      key: 'prnumbers',
      title: 'Purchase Request',
      dataIndex: 'prnumbers',
      align: 'center',
      sorter: (a, b) => {
        const A = a.prnumbers ? a.prnumbers : '';
        const B = b.prnumbers ? b.prnumbers : '';
        return A.localeCompare(B);
      },
    },
    {
      key: 'currency',
      title: 'Currency',
      dataIndex: 'currency',
      filters: [
        {
          text: 'USD',
          value: 'USD',
        },
        {
          text: 'PHP',
          value: 'PHP',
        },
      ],
      onFilter: (value, record) => record.currency.indexOf(value) === 0,
      sorter: (a, b) => {
        const A = a.currency ? a.currency : '';
        const B = b.currency ? b.currency : '';
        return A.localeCompare(B);
      },
      align: 'center',
    },
  ]

  return (
    <Table
      size="small"
      columns={columns}
      dataSource={poList}
      rowKey="id"
      bodyStyle={{
        fontSize: 12,
        overflowX: 'auto',
      }}
      pagination={{
        showSizeChanger: true,
        pageSizeOptions: ['10', '25', '50'],
        showTotal: (total, range) => `Showing ${range[0]}-${range[1]} of ${total} items`,
        position: 'both',
      }}
      bordered
    />
  )
}
PurchaseOrderTable.propTypes = {
  poList: PropTypes.arrayOf(PropTypes.object).isRequired,
  printPo: PropTypes.func.isRequired,
  cancelPo: PropTypes.func.isRequired,
  setLoading: PropTypes.func.isRequired,
}
export default PurchaseOrderTable
