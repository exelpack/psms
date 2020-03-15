import React, {
  useState,
  useEffect,
} from 'react';
import PropTypes from 'prop-types';
import {
  Modal,
  Button,
  Row,
  Col,
  Spin,
} from 'antd';

import SupplierDeliveryTable from './SupplierDeliveryTable';
import SupplierDeliveryForm from './SupplierDeliveryForm';

const InvoiceSupplierModal = (props) => {
  const {
    data,
    closeModal,
    getPoItemDeliveries,
    visible,
    addPoItemDelivery,
  } = props;

  const [deliveryForm, setDeliveryForm] = useState({
    formData: {},
    viewForm: false,
  });
  const [spinning, setSpinning] = useState(false);
  const [supplierDeliveries, setSupplierDeliveries] = useState([]);
  const isStatusOpen = data.status === 'OPEN';
  const onClickOpenForm = () => {
    setDeliveryForm({
      formData: {
        item_id: data.id,
        remaining: data.remaining,
        quantity: null,
        underrun: null,
        date: '',
        invoice: '',
        dr: '',
      },
      viewForm: true,
    })
  }

  const onClickSubmitForm = (values, setSubmitting) => {
    addPoItemDelivery(values)
      .then((result) => {
        setSupplierDeliveries([
          ...supplierDeliveries,
          result,
        ])
        setSubmitting(false);
      })
      .catch(() => setSubmitting(false));
  }

  const onClickCloseForm = () => {
    setDeliveryForm({
      formData: {},
      viewForm: false,
    })
  }

  useEffect(() => {
    setSpinning(true);
    getPoItemDeliveries(data.id)
      .then((result) => {
        setSupplierDeliveries(result);
        setSpinning(false);
      })
      .catch(() => setSpinning(false))
  }, []);
  const { viewForm, formData } = deliveryForm;
  return (
    <Modal
      title="Delivery details"
      onCancel={closeModal}
      visible={visible}
      footer={null}
      width={viewForm ? '75%' : '60%'}
      style={{
        transition: 'width 200ms',
        top: 20,
      }}
    >
      <Spin spinning={spinning}>
        <Row gutter={16}>
          {viewForm && (
            <Col lg={{ span: 8 }}>
              <SupplierDeliveryForm
                formData={formData}
                onClickSubmitForm={onClickSubmitForm}
              />
            </Col>
          )}

          <Col lg={{ span: viewForm ? 16 : 24 }}>
            {isStatusOpen && !viewForm && (
              <Button
                icon="form"
                className="bl-cl"
                onClick={onClickOpenForm}
              >
                Add Delivery
              </Button>
            )}

            {viewForm && (
              <Button
                icon="close"
                className="red-cl"
                onClick={onClickCloseForm}
              >
                Close Form
              </Button>
            )}
            <SupplierDeliveryTable
              supplierDeliveries={supplierDeliveries}
            />
          </Col>
        </Row>
      </Spin>
    </Modal>
  )
}

InvoiceSupplierModal.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  closeModal: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired,
  getPoItemDeliveries: PropTypes.func.isRequired,
  addPoItemDelivery: PropTypes.func.isRequired,
}
export default InvoiceSupplierModal
