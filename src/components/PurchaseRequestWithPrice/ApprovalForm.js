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

const ApprovalForm = (props) => {
  const { data, approverList } = props;
  return (
    <Formik
      initialValues={{
        id: data.id,
        approver: '',
        method: 'LAN',
      }}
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
          <FormikDebug />
        </Form>
      )}
    </Formik>
  )
}
ApprovalForm.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  approverList: PropTypes.arrayOf(PropTypes.object).isRequired,
}

export default ApprovalForm
