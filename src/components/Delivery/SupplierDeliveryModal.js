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
    editPoItemDelivery,
    deletePoItemDelivery,
  } = props;

  const [deliveryForm, setDeliveryForm] = useState({
    formData: {},
    viewForm: false,
  });
  const [spinning, setSpinning] = useState(false);
  const [supplierDeliveries, setSupplierDeliveries] = useState([]);
  const isStatusOpen = data.status === 'OPEN';
  const onClickOpenForm = (defaultData) => {
    let remaining = data.remaining - data.totalInvoiceQty;
    if (defaultData.id) remaining += defaultData.quantity;
    setDeliveryForm({
      formData: {
        item_id: data.id,
        remaining,
        ...defaultData,
      },
      viewForm: true,
    })
  }

  const onClickCloseForm = () => {
    setDeliveryForm({
      formData: {},
      viewForm: false,
    })
  }

  const onClickSubmitForm = (values, setSubmitting) => {
    setSpinning(true);
    addPoItemDelivery(values)
      .then((result) => {
        setSupplierDeliveries([
          ...supplierDeliveries,
          result,
        ])
        setSubmitting(false);
        setSpinning(false);
        onClickCloseForm();
      })
      .catch(() => {
        setSubmitting(false);
        setSpinning(false);
      });
  }

  const onClickEditForm = (values, setSubmitting) => {
    setSpinning(false);
    editPoItemDelivery(values)
      .then((result) => {
        const invoiceIndex = supplierDeliveries.findIndex((invoice) => invoice.id === values.id)
        const copyInvoices = [...supplierDeliveries];
        copyInvoices[invoiceIndex] = result;
        setSupplierDeliveries([
          ...copyInvoices,
        ])
        setSubmitting(false);
        onClickCloseForm();
        setSpinning(false);
      })
      .catch(() => {
        setSpinning(false);
        setSubmitting(false);
      })
  }

  const onClickDelete = (id) => {
    setSpinning(false);
    deletePoItemDelivery(id)
      .then(() => {
        const invoiceIndex = supplierDeliveries.findIndex((invoice) => invoice.id === id)
        const copyInvoices = [...supplierDeliveries];
        copyInvoices.splice(invoiceIndex, 1);
        setSupplierDeliveries([
          ...copyInvoices,
        ])
        onClickCloseForm();
        setSpinning(false);
      })
      .catch(() => {
        setSpinning(false);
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
                onClickEditForm={onClickEditForm}
              />
            </Col>
          )}

          <Col lg={{ span: viewForm ? 16 : 24 }}>
            {isStatusOpen && !viewForm && (
              <Button
                icon="form"
                className="bl-cl"
                onClick={() => onClickOpenForm({
                  quantity: null,
                  underrun: null,
                  date: '',
                  invoice: '',
                  dr: '',
                })}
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
              onClickOpenForm={onClickOpenForm}
              onClickDelete={onClickDelete}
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
  editPoItemDelivery: PropTypes.func.isRequired,
  deletePoItemDelivery: PropTypes.func.isRequired,
}
export default InvoiceSupplierModal
