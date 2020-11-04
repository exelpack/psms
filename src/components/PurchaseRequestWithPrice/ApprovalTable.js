import React from 'react';
import {
  Tooltip,
  Button,
  Descriptions,
} from 'antd';
import PropTypes from 'prop-types';
import Confirm from '../Confirm';

const { Item } = Descriptions;
const ApprovalTable = (props) => {
  const { approvalList, onDeleteRequest } = props;

  let status = <div style={{ fontWeight: 750 }} className="gr-cl">PENDING</div>
  let DeleteBtn = (
    <Tooltip
      placement="bottom"
      title="Cancel request"
    >
      <Button
        onClick={() => Confirm(onDeleteRequest, null, approvalList.id)}
        type="danger"
        icon="delete"
        style={{
          margin: '5px 0',
        }}
        block
      >
        Cancel request
      </Button>
    </Tooltip>
  )
  if (approvalList.isApproved > 0 && approvalList.isRecommended > 0) status = <div style={{ color: '#218c74', fontWeight: 750 }}>APPROVED</div>
  if (approvalList.isApproved < 1 && approvalList.isRecommended > 0) status = <div style={{ color: '#218c74', fontWeight: 750 }}>RECOMMENDED</div>
  if (approvalList.isRejected) status = <div style={{ fontWeight: 750 }} className="red-cl">REJECTED</div>
  if (approvalList.isApproved > 0 || approvalList.isRejected > 0) DeleteBtn = null;

  return (
    <>
      <Descriptions
        size="small"
        column={1}
        bordered
      >
        <Item label="Recommendee">
          {approvalList.recommendee}
        </Item>
        <Item label="Approver">
          {approvalList.approver}
        </Item>
        <Item label="Other Info">
          {approvalList.otherInfo}
        </Item>
        <Item label="Status">
          {status}
        </Item>
        <Item label="Remarks">
          {approvalList.remarks}
        </Item>
        <Item label="Date">
          {approvalList.date}
        </Item>
      </Descriptions>
      {DeleteBtn}
    </>
  )
}

ApprovalTable.propTypes = {
  approvalList: PropTypes.objectOf(PropTypes.any).isRequired,
  onDeleteRequest: PropTypes.func.isRequired,
}

export default ApprovalTable
