import React, { Fragment } from 'react';
import { Table } from 'antd';

const Logs = props => {
  const {
    logs,
    loading,
    paginate,
    size,
    onPageChange,
    onSizeChange,

  } = props;
  const columns = [
    {
      key: 'user',
      dataIndex: 'user',
      title: 'User',
      align: 'center',
      width: '8%'
    },
    {
      key: 'action',
      title: 'Action',
      width: '25%',
      render: data => {
        return {
          props: {
            style: { whiteSpace: 'normal' }
          },
          children: data.action
        }
      }
    },
    {
      key: 'before',
      title: 'Before',
      render: data => {
        return {
          props: {
            style: { lineHeight: 0.2 }
          },
          children: data.before.split('\n').map((data, key) => <p key={key}>{data}</p>)
        }
      }
    },
    {
      key: 'after',
      title: 'After',
      render: data => {
        return {
          props: {
            style: { lineHeight: 0.2 }
          },
          children: data.after.split('\n').map((data, key) => <p key={key}>{data}</p>)
        }
      }
    },
    {
      key: 'date',
      title: 'Date',
      width: '15%',
      render: data => {
        return {
          props: {
            style: { whiteSpace: 'normal' }
          },
          children: data.date
        }
      }
    }
  ]
  return (
    <>
      <Table
        loading={loading}
        bordered
        size="middle"
        dataSource={logs}
        columns={columns}
        rowKey="id"
        bodyStyle={{
          overflowX: 'auto',
          fontSize: 12,
        }}
        pagination={{
          total: size,
          current: paginate.page,
          pageSize: paginate.pageSize,
          defaultPageSize: paginate.pageSize,
          showSizeChanger: true,
          onChange: onPageChange,
          onShowSizeChange: onSizeChange,
          pageSizeOptions: ['10', '25', '50', '100', '500'],
        }}
      />
    </>
  )
}

export default Logs
