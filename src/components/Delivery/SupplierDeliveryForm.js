import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { Row, Col, Button } from 'antd';
import { Formik, Form, Field } from 'formik';
import { FormikDebug } from '@jbuschke/formik-antd';
import { AntInput, AntInputNumber, AntDatePicker } from '../AntField';
import { validateAddDeliveredPo } from '../../validation/validation';
import Confirm from '../Confirm';

const SupplierDeliveryForm = (props) => {
  const { formData, onClickSubmitForm, onClickEditForm } = props;
  return (
    <Formik
      initialValues={formData}
      validationSchema={validateAddDeliveredPo}
      onSubmit={(values, { setSubmitting }) => (values.id
        ? Confirm(onClickEditForm, setSubmitting, values)
        : Confirm(onClickSubmitForm, setSubmitting, values))}
      enableReinitialize
    >
      {({
        values,
        isSubmitting,
        handleSubmit,
        handleReset,
      }) => (
        <Form>
          {!formData.receivedQty && (
              <>
                <Field
                  component={AntInputNumber}
                  name="quantity"
                  label="Delivered quantity"
                  value={values.quantity}
                  hasFeedback
                />

                <Field
                  component={AntInputNumber}
                  name="underrun"
                  label="Underrun quantity"
                  value={values.underrun}
                  hasFeedback
                />

                <Field
                  component={AntDatePicker}
                  name="date"
                  label="Delivery date"
                  value={values.date ? moment(values.date, 'YYYY-MM-DD') : null}
                  format="YYYY-MM-DD"
                  allowClear={false}
                  hasFeedback
                />
              </>
          )}

          <Field
            component={AntInput}
            name="invoice"
            label="Invoice Number"
            value={values.invoice}
            hasFeedback
          />

          <Field
            component={AntInput}
            name="dr"
            label="Delivery receipt"
            value={values.dr}
            hasFeedback
          />

          <Row gutter={8}>
            <Col lg={{ span: 12 }}>
              <Button onClick={handleReset} block>Reset</Button>
            </Col>
            <Col lg={{ span: 12 }}>
              <Button
                onClick={handleSubmit}
                icon="save"
                disabled={isSubmitting}
                type="primary"
                block
              >
                  Submit
              </Button>
            </Col>
          </Row>
          {/* <FormikDebug /> */}
        </Form>
      )}
    </Formik>
  )
}

SupplierDeliveryForm.propTypes = {
  formData: PropTypes.objectOf(PropTypes.any).isRequired,
  onClickSubmitForm: PropTypes.func.isRequired,
  onClickEditForm: PropTypes.func.isRequired,
}

export default SupplierDeliveryForm
