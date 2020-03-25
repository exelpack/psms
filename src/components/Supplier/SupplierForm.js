import React from 'react';
import PropTypes from 'prop-types';
import { Formik, Form, Field } from 'formik';
import { Button } from 'antd';
import { FormikDebug } from '@jbuschke/formik-antd';
import { AntInput, AntInputNumber } from '../AntField';
import Confirm from '../Confirm';
import { validateSupplier } from '../../validation/validation';

const SupplierForm = (props) => {
  const {
    defaultVal, cancelEditSupplier, addSupplier, updateSupplier, setLoading,
  } = props;
  return (
    <Formik
      initialValues={defaultVal}
      onSubmit={(values, { setSubmitting }) => (!values.id
        ? Confirm(addSupplier, setSubmitting, values, cancelEditSupplier, setLoading)
        : Confirm(updateSupplier, setSubmitting, values, cancelEditSupplier, setLoading)
      )}
      validationSchema={validateSupplier}
      enableReinitialize
    >
      {({
        values, submitCount, handleSubmit, handleReset,
      }) => (
        <Form>
          <Field
            component={AntInput}
            label="Supplier Name"
            name="name"
            value={values.name}
            submitCount={submitCount}
            hasFeedback
          />
          <Field
            component={AntInput}
            label="Address"
            name="address"
            value={values.address}
            submitCount={submitCount}
            hasFeedback
          />
          <Field
            component={AntInput}
            label="Tin"
            name="tin"
            value={values.tin}
            submitCount={submitCount}
            hasFeedback
          />
          <Field
            component={AntInput}
            label="Attention"
            name="attention"
            value={values.attention}
            submitCount={submitCount}
            hasFeedback
          />
          <Field
            component={AntInputNumber}
            label="Payment Terms"
            name="paymentTerms"
            value={values.paymentTerms}
            submitCount={submitCount}
            hasFeedback
          />
          <Button onClick={handleSubmit} icon="form" style={{ marginBottom: 5 }} type="primary" block>Submit</Button>
          <Button onClick={handleReset} icon="reload" style={{ marginBottom: 5 }} block>Reset</Button>
          {defaultVal.id && (
            <Button
              className="red-cl"
              onClick={cancelEditSupplier}
              icon="close"
              style={{ marginBottom: 5 }}
              block
            >
              Cancel Edit
            </Button>
          )}
          {/* <FormikDebug /> */}
        </Form>
      )}
    </Formik>
  )
}
SupplierForm.propTypes = {
  defaultVal: PropTypes.objectOf(PropTypes.any).isRequired,
  cancelEditSupplier: PropTypes.func.isRequired,
  addSupplier: PropTypes.func.isRequired,
  updateSupplier: PropTypes.func.isRequired,
  setLoading: PropTypes.func.isRequired,
}
export default SupplierForm;
