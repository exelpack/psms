import React from 'react';
import PropTypes from 'prop-types';
import {
  Table,
  Tooltip,
  Button,
  Badge,
} from 'antd';

const PurchaseOrderItemsTable = (props) => {
  const { poItems, openModal, supplierList } = props;

  const columns = [
    {
      key: 'addDelivery',
      width: '2%',
      align: 'center',
      render: (data) => (
        <Badge dot={!!data.invoiceCount}>
          <Tooltip
            placement="right"
            title="Add/View delivered details"
          >
            <Button
              icon="calendar"
              size="small"
              className="bl-cl"
              onClick={() => openModal(data, 'delivery')}
            />
          </Tooltip>
        </Badge>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (data) => {
        let color = '#27ae60';
        if (data.status === 'DELIVERED') color = '#218c74';
        return <div style={{ color, fontWeight: 750 }}>{data.status}</div>
      },
      width: '2%',
      align: 'center',
      filters: [
        {
          value: 'DELIVERED',
          text: 'DELIVERED',
        },
        {
          value: 'OPEN',
          text: 'OPEN',
        },
      ],
      onFilter: (value, record) => record.status.indexOf(value) === 0,
      sorter: (a, b) => {
        const A = a.status ? a.status : '';
        const B = b.status ? b.status : '';
        return A.localeCompare(B);
      },
      sortDirections: ['descend', 'ascend'],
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
      sortDirections: ['descend', 'ascend'],
    },
    {
      key: 'prNum',
      title: 'Purchase Request',
      dataIndex: 'prNum',
      align: 'center',
      sorter: (a, b) => {
        const A = a.prNum ? a.prNum : '';
        const B = b.prNum ? b.prNum : '';
        return A.localeCompare(B);
      },
      sortDirections: ['descend', 'ascend'],
    },
    {
      key: 'supplier',
      title: 'Supplier',
      dataIndex: 'supplier',
      align: 'center',
      filters: supplierList.map((supplier) => ({
        text: supplier.supplierName,
        value: supplier.id,
      })),
      onFilter: (value, record) => record.status.indexOf(value) === 0,
      sorter: (a, b) => {
        const A = a.supplier ? a.supplier : '';
        const B = b.supplier ? b.supplier : '';
        return A.localeCompare(B);
      },
      sortDirections: ['descend', 'ascend'],
    },
    {
      key: 'code',
      title: 'Code',
      dataIndex: 'code',
      align: 'center',
    },
    {
      key: 'materialSpecification',
      title: 'Material Specification',
      dataIndex: 'materialSpecification',
      align: 'center',
    },
    {
      key: 'unitPrice',
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      align: 'center',
    },
    {
      key: 'quantity',
      title: 'Quantity',
      dataIndex: 'quantity',
      align: 'center',
    },
    {
      key: 'totalAmount',
      title: 'Total Amount',
      dataIndex: 'totalAmount',
      align: 'center',
    },
    {
      key: 'totalDelivered',
      title: 'Total Delivered',
      dataIndex: 'totalDelivered',
      align: 'center',
    },
    {
      key: 'remaining',
      title: 'Remaining',
      dataIndex: 'remaining',
      align: 'center',
    },
    {
      key: 'deliverydate',
      title: 'Delivery date',
      dataIndex: 'deliverydate',
      align: 'center',
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={poItems}
      size="small"
      bodyStyle={{
        overflowX: 'auto',
        fontSize: 12,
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
PurchaseOrderItemsTable.propTypes = {
  poItems: PropTypes.arrayOf(PropTypes.object).isRequired,
  supplierList: PropTypes.arrayOf(PropTypes.object).isRequired,
  openModal: PropTypes.func.isRequired,
}

export default PurchaseOrderItemsTable
