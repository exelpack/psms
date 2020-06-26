import React, {
  useState,
  useEffect,
} from 'react';
import PropTypes from 'prop-types';
import { Modal, Spin } from 'antd';
import PurchaseRequestForm from './PurchaseRequestForm';

const PurchaseRequestModal = (props) => {
  const {
    visible, data, closeModal, getPrDetails,
  } = props;
  const [prDetails, setPrDetails] = useState({
    supplierList: [],
    data: {
      supplier: data.supplier ? data.supplier : '',
      currency: 'PHP',
    },
    prReferenceDetails: {},
    poItems: [],
    poPurchasesHistory: [],
  });
  const [spinning, setSpin] = useState(true);

  useEffect(() => {
    getPrDetails(data.id)
      .then((result) => {
        const {
          prItems, supplierList, poJoDetails, poItems, poPurchasesHistory,
        } = result;
        setPrDetails({
          data: {
            ...data,
            ...prDetails.data,
            prItems,
          },
          supplierList,
          prReferenceDetails: poJoDetails,
          poItems,
          poPurchasesHistory,
        })
        setSpin(false);
      })
      .catch(() => {
        setSpin(false);
      })
  }, []);

  return (
    <Modal
      title="Purchase request details"
      width={1200}
      style={{ top: 20 }}
      onCancel={closeModal}
      footer={null}
      visible={visible}
    >
      <Spin spinning={spinning}>
        <PurchaseRequestForm
          data={prDetails.data}
          supplierList={prDetails.supplierList}
          closeModal={closeModal}
          prReferenceDetails={prDetails.prReferenceDetails}
          poPurchasesHistory={prDetails.poPurchasesHistory}
          poItems={prDetails.poItems}
        />
      </Spin>
    </Modal>
  );
}
PurchaseRequestModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  closeModal: PropTypes.func.isRequired,
  getPrDetails: PropTypes.func.isRequired,
}

export default PurchaseRequestModal
