import React, {
  useState,
  useEffect,
  useContext,
  Suspense,
  lazy,
} from 'react';
import {
  Modal,
} from 'antd';
import PropTypes from 'prop-types';
import { PrContext } from '../../context/PurchaseRequestContext/PurchaseRequestContext';
import { Utils } from '../../context/UtilsContext';
import { PoContext } from '../../context/PurchaseOrderContext/PurchaseOrderContext';

const ApprovalTable = lazy(() => import('./ApprovalTable'));
const ApprovalForm = lazy(() => import('./ApprovalForm'));

const PurchaseRequestPriceModal = (props) => {
  const { data, visible, closeModal } = props;
  const { fetchApprovalList, createApprovalRequest, deleteApprovalRequest } = useContext(PrContext);
  const { createPoApprovalRequest, deletePoApprovalRequest } = useContext(PoContext)
  const { setLoading } = useContext(Utils);
  const [approvalDetails, setApprovalDetails] = useState({ approvalList: {}, approverList: [] });
  const isPurchaseOrder = Object.hasOwnProperty.call(data, 'forPO');
  useEffect(() => {
    fetchApprovalList(setLoading, isPurchaseOrder ? data.id : data.price_id, isPurchaseOrder && 'po')
      .then((res) => {
        const { approvalList, approverList } = res;
        setApprovalDetails({ approvalList, approverList });
      })
  }, []);

  const onSubmitRequest = (values, setSubmitting) => {
    const approvalRequest = () => (isPurchaseOrder
      ? createPoApprovalRequest(values)
      : createApprovalRequest(values));

    approvalRequest()
      .then((res) => {
        const { newApprovalRequest } = res;
        setApprovalDetails({
          ...approvalDetails,
          approvalList: {
            ...newApprovalRequest,
          },
        })
        setLoading(false);
        setSubmitting(false);
        closeModal();
      })
      .catch(() => {
        setLoading(false);
        setSubmitting(false);
      })
  }
  // createPoApprovalRequest

  const onDeleteRequest = (id) => {
    setLoading(true);
    const approvalRequest = () => (isPurchaseOrder
      ? deletePoApprovalRequest(id)
      : deleteApprovalRequest(id));

    approvalRequest()
      .then(() => {
        setLoading(false);
        closeModal();
      })
      .catch(() => setLoading(false));
  }
  return (
    <Modal
      title="APPROVAL REQUEST LIST"
      visible={visible}
      style={{ top: 20 }}
      onCancel={closeModal}
      footer={null}
      width="40%"
    >
      {!Object.prototype.hasOwnProperty.call(approvalDetails.approvalList, 'id')
        ? (
          <Suspense fallback={<div>Loading form...</div>}>
            <ApprovalForm
              data={data}
              approverList={approvalDetails.approverList}
              onSubmitRequest={onSubmitRequest}
            />
          </Suspense>
        )
        : (
          <Suspense fallback={<div>Loading details...</div>}>
            <ApprovalTable
              approvalList={approvalDetails.approvalList}
              onDeleteRequest={onDeleteRequest}
            />
          </Suspense>
        )}
    </Modal>
  )
}

PurchaseRequestPriceModal.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  visible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
}

export default PurchaseRequestPriceModal
