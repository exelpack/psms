import React from 'react';
import {
  Formik,
  Field,
  Form,
} from 'formik';
import PropTypes from 'prop-types';
import { Button } from 'antd';
import { FormikDebug } from '@jbuschke/formik-antd';
import { AntSelect } from '../AntField';
import Confirm from '../Confirm';
import { validateAddApprovalRequest } from '../../validation/validation';

const ApprovalForm = (props) => {
  const { data, approverList, onSubmitRequest } = props;
  return (
    <Formik
      initialValues={{
        price_id: data.price_id,
        approver: '',
        method: 'LAN',
      }}
      onSubmit={(values, { setSubmitting }) => Confirm(onSubmitRequest, setSubmitting, values)}
      validationSchema={validateAddApprovalRequest}
    >
      {({
        values, isSubmitting, handleSubmit, handleReset,
      }) => (
        <Form>
          <Field
            label="Approver"
            name="approver"
            value={values.approver}
            component={AntSelect}
            selectOptions={approverList}
            displayName="username"
            keyName="id"
          />
          <Field
            label="Method"
            name="method"
            value={values.method}
            component={AntSelect}
            selectOptions={['LAN', 'ONLINE']}
          />
          <div className="ant-modal-footer" style={{ margin: '0 -20px 0 -20px' }}>
            <Button onClick={handleReset}>Reset</Button>
            <Button icon="save" disabled={isSubmitting} type="primary" onClick={handleSubmit}>Submit</Button>
          </div>
          {/* <FormikDebug /> */}
        </Form>
      )}
    </Formik>
  )
}
ApprovalForm.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  approverList: PropTypes.arrayOf(PropTypes.object).isRequired,
  onSubmitRequest: PropTypes.func.isRequired,
}

export default ApprovalForm
