import React from 'react';
import {
  Table,
  Tooltip,
  Button,
  Icon,
} from 'antd';
import PropTypes from 'prop-types';
import Confirm from '../Confirm';

const ApprovalTable = (props) => {
  const { approvalList, onDeleteRequest } = props;

  const columns = [
    {
      key: 'cancelRequest',
      render: (data) => {
        if (data.isApproved > 0 || data.isRejected > 0) return <Icon type="stop" className="bl-cl" />;
        return (
          <Tooltip
            placement="right"
            title="Cancel request"
          >
            <Button
              size="small"
              onClick={() => Confirm(onDeleteRequest, null, data.id)}
              className="red-cl"
              icon="delete"
            />
          </Tooltip>
        )
      },
      width: '2%',
    },
    {
      key: 'key',
      title: 'Key',
      render: (data) => ({
        props: {
          style: {
            maxWidth: '100px',
          },
        },
        children: data.key,
      }),
      align: 'center',
    },
    {
      key: 'approver',
      title: 'Approver',
      dataIndex: 'approver',
      align: 'center',
    },
    {
      key: 'otherInfo',
      title: 'Other Info',
      dataIndex: 'otherInfo',
      align: 'center',
    },
    {
      key: 'method',
      title: 'Method',
      dataIndex: 'method',
      align: 'center',
    },
    {
      key: 'status',
      title: 'Status',
      render: (data) => {
        if (data.isApproved > 0) return <div style={{ color: '#218c74', fontWeight: 750 }}>APPROVED</div>
        if (data.isRejected > 0) return <div style={{ fontWeight: 750 }} className="red-cl">REJECTED</div>
        return <div style={{ fontWeight: 750 }} className="gr-cl">PENDING</div>;
      },
      align: 'center',
      width: '2%',
    },
    {
      key: 'remarks',
      title: 'Remarks',
      dataIndex: 'remarks',
      align: 'center',
    },
    {
      key: 'date',
      title: 'Date',
      dataIndex: 'date',
      align: 'center',
    },
  ]

  return (
    <Table
      size="small"
      columns={columns}
      dataSource={approvalList}
      rowKey="id"
      pagination={false}
      bodyStyle={{
        fontSize: 12,
        overflowX: 'auto',
      }}
      bordered
    />
  )
}

ApprovalTable.propTypes = {
  approvalList: PropTypes.arrayOf(PropTypes.object).isRequired,
  onDeleteRequest: PropTypes.func.isRequired,
}

export default ApprovalTable
