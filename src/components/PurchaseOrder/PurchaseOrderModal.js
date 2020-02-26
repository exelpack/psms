import React, {
  useState,
  useEffect,
} from 'react';
import PropTypes from 'prop-types';
import { Modal } from 'antd';

const PurchaseOrderModal = (props) => {
  const { visible, data, closeModal } = props;
  useEffect(() => console.log('hehe'), []);
  console.log(data);
  return (
    <Modal
      visible={visible}
      onCancel={closeModal}
      title="Create purchase order"
      width="60%"
    >
      test
    </Modal>
  )
}

PurchaseOrderModal.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  visible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
}

export default PurchaseOrderModal
