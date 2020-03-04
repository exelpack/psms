import React, {
  useState,
  useEffect,
  useContext,
  Suspense,
  lazy,
} from 'react';
import {
  Modal,
  notification,
} from 'antd';
import PropTypes from 'prop-types';
import { PrContext } from '../../context/PurchaseRequestContext/PurchaseRequestContext';
import { Utils } from '../../context/UtilsContext';

const ApprovalTable = lazy(() => import('./ApprovalTable'));
const ApprovalForm = lazy(() => import('./ApprovalForm'));

const PurchaseRequestPriceModal = (props) => {
  const { data, visible, closeModal } = props;
  const { fetchApprovalList, createApprovalRequest, deleteApprovalRequest } = useContext(PrContext);
  const { setLoading } = useContext(Utils);
  const [approvalDetails, setApprovalDetails] = useState({ approvalList: {}, approverList: [] });
  useEffect(() => {
    fetchApprovalList(setLoading, data.price_id)
      .then((res) => {
        const { approvalList, approverList } = res;
        setApprovalDetails({ approvalList, approverList });
      })
  }, []);

  const submitLanType = (values, setSubmitting) => createApprovalRequest(values)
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

  const onSubmitRequest = (values, setSubmitting) => {
    setLoading(true);
    if (values.method === 'ONLINE') {
      if (navigator.onLine) {
        console.log('You have an internet')
      } else {
        notification.error({ message: 'No internet connection' });
        setSubmitting(false);
        setLoading(false);
      }
    } else submitLanType(values, setSubmitting);
  }

  const onDeleteRequest = (id) => {
    setLoading(true);
    deleteApprovalRequest(id)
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
