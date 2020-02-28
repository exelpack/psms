import React, {
  useState,
  useEffect,
  useContext,
  Suspense,
  lazy,
} from 'react';
import {
  Modal,
  Row,
  Col,
  Button,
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
  const [approvalDetails, setApprovalDetails] = useState({ approvalList: [], approverList: [] });
  const [showForm, setShowForm] = useState(false);
  useEffect(() => {
    if (data.status !== 'APPROVED' || data.status !== 'REJECTED' || data.status !== 'WITH PO') {
      fetchApprovalList(setLoading, data.price_id)
        .then((res) => {
          const { approvalList, approverList } = res;
          setApprovalDetails({ approvalList, approverList });
        })
    }
  }, []);

  const submitLanType = (values, setSubmitting) => createApprovalRequest(values)
    .then((res) => {
      const { newApprovalRequest } = res;
      setApprovalDetails({
        ...approvalDetails,
        approvalList: [
          newApprovalRequest,
          ...approvalDetails.approvalList,
        ],
      })
      setLoading(false);
      setSubmitting(false);
      setShowForm(false);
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
        const { approvalList } = approvalDetails;
        const copyApprovalList = approvalList;
        const approvalIndex = copyApprovalList.findIndex((list) => list.id === id);
        copyApprovalList.splice(approvalIndex, 1);
        setApprovalDetails({
          ...approvalDetails,
          approvalList: copyApprovalList,
        })
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }
  return (
    <Modal
      title="APPROVAL REQUEST LIST"
      visible={visible}
      style={{
        top: 20,
        transition: 'width 100ms',
      }}
      onCancel={closeModal}
      footer={null}
      width={showForm ? '80%' : '65%'}
    >
      <Row gutter={8}>
        {showForm && (
          <Col lg={{ span: 8 }}>
            <Suspense fallback={<div>Loading form...</div>}>
              <ApprovalForm
                data={data}
                approverList={approvalDetails.approverList}
                onSubmitRequest={onSubmitRequest}
              />
            </Suspense>
          </Col>
        )}
        <Col lg={{ span: showForm ? 16 : 24 }}>
          {showForm && (
            <Button
              className="red-cl"
              icon="close-circle"
              onClick={() => setShowForm(false)}
            >
              CLOSE FORM
            </Button>
          )}
          {!showForm && (data.status !== 'APPROVED'
            && data.status !== 'REJECTED'
            && data.status !== 'WITH PO') && (
            <Button
              className="bl-cl"
              icon="form"
              onClick={() => setShowForm(true)}
            >
              ADD REQUEST
            </Button>
          )}
          <Suspense fallback={<div>Loading table...</div>}>
            <ApprovalTable
              approvalList={approvalDetails.approvalList}
              onDeleteRequest={onDeleteRequest}
            />
          </Suspense>
        </Col>
      </Row>
    </Modal>
  )
}

PurchaseRequestPriceModal.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  visible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
}

export default PurchaseRequestPriceModal
