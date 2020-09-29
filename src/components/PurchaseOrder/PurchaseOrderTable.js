import React from 'react';
import {
  Table,
  Button,
  Tooltip,
  Icon,
  Badge,
} from 'antd';
import moment from 'moment';
import PropTypes from 'prop-types';
import Confirm from '../Confirm';

const PurchaseOrderTable = (props) => {
  const {
    poList,
    printPo,
    cancelPo,
    setLoading,
    updatePo,
    supplierOption,
    openModal,
  } = props;
  const columns = [
    {
      key: 'printBtn',
      render: (data) => {
        // if (data.requestStatus === 'APPROVED') {
          return (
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
          )
        // }

        // return <Icon type="stop" className="bl-cl" />
      },
      width: '2%',
      align: 'center',
    },
    {
      key: 'deleteBtn',
      render: (data) => {
        if (data.quantityDelivered === 'PARTIAL'
          || data.quantityDelivered > 0
          || data.status === 'DELIVERED') return <Icon type="stop" className="bl-cl" />
        return (
          <Tooltip
            placement="right"
            title="Delete record"
          >
            <Button
              size="small"
              onClick={() => Confirm(cancelPo, null, data.id, setLoading)}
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
      key: 'markBtn',
      render: (data) => {
        if (data.requestStatus !== 'APPROVED' || data.status !== 'PENDING') return <Icon type="stop" className="bl-cl" />
        return (
          <Tooltip
            placement="right"
            title="Mark as sent to supplier"
          >
            <Button
              size="small"
              onClick={() => Confirm(updatePo, null, data, setLoading)}
              icon="check-circle"
              className="bl-cl"
            />
          </Tooltip>
        )
      },
      width: '2%',
      align: 'center',
    },
    {
      key: 'requestBtn',
      render: (data) => (
        <Tooltip
          placement="right"
          title="View approval request/s"
        >
          <Badge dot={data.requestStatus !== 'NO REQUEST'}>
            <Button
              onClick={() => openModal({ ...data, forPO: true }, 'approval')}
              size="small"
              icon="file-done"
              className="bl-cl"
            />
          </Badge>
        </Tooltip>
      ),
      width: '2%',
      align: 'center',
    },
    {
      key: 'viewPoDetails',
      render: (data) => (
        <Tooltip
          placement="right"
          title="View purchase order details"
        >
          <Button
            size="small"
            onClick={() => openModal(data, 'poinfo')}
            icon="profile"
            className="bl-cl"
          />
        </Tooltip>
      ),
      width: '2%',
      align: 'center',
    },
    {
      key: 'status',
      title: 'Status',
      filters: [
        {
          text: 'PENDING',
          value: 'PENDING',
        },
        {
          text: 'OPEN',
          value: 'OPEN',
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
      render: (data) => {
        let color = '#27ae60';
        let { status } = data;
        if (data.status === 'DELIVERED') color = '#218c74';

        if (data.status === 'PENDING' && data.requestStatus === 'APPROVED') {
          status = data.requestStatus;
        }

        if (data.requestStatus === 'REJECTED') {
          color = '#c0392b';
          status = data.requestStatus;
        }
        return <div style={{ color, fontWeight: 750 }}>{status}</div>
      },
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
      filters: supplierOption.map((supplier) => ({
        text: supplier.supplierName,
        value: supplier.id,
      })),
      onFilter: (value, record) => record.status.indexOf(value) === 0,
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
      key: 'total',
      title: 'Delivered/ Quantity',
      align: 'center',
      render: (data) => `${data.quantityDelivered}/${data.totalPoQuantity}`,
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
    {
      key: 'date',
      title: 'Date',
      dataIndex: 'date',
      sorter: (a, b) => {
        const A = a.date ? a.date : null;
        const B = b.date ? b.date : null;
        return moment(A).unix() - moment(B).unix();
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
  supplierOption: PropTypes.arrayOf(PropTypes.object).isRequired,
  printPo: PropTypes.func.isRequired,
  updatePo: PropTypes.func.isRequired,
  cancelPo: PropTypes.func.isRequired,
  openModal: PropTypes.func.isRequired,
  setLoading: PropTypes.func.isRequired,
}
export default PurchaseOrderTable
