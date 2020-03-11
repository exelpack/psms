import React, {
  useState,
  useEffect,
} from 'react';
import { Modal } from 'antd';
import PropTypes from 'prop-types';
import PurchaseOrderItems from './PurchaseOrderItems';

const PurchaseOrderInfoModal = (props) => {
  const {
    data,
    visible,
    closeModal,
    getPoInfo,
  } = props;
  const [poItems, setPoItems] = useState([]);

  useEffect(() => {
    getPoInfo(data.id)
      .then((items) => {
        setPoItems(items);
      })
  }, []);

  return (
    <Modal
      title={`Item list for ${data.poNum}`}
      footer={null}
      onCancel={closeModal}
      visible={visible}
      width="60%"
    >
      <PurchaseOrderItems
        poItems={poItems}
      />
    </Modal>
  )
}
PurchaseOrderInfoModal.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  visible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  getPoInfo: PropTypes.func.isRequired,
}

export default PurchaseOrderInfoModal
