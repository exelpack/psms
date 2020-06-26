import React, { useContext, useState } from 'react';
import { Row, Col, Button } from 'antd';
import moment from 'moment';
import {
  Formik, Field, Form, FieldArray,
} from 'formik';
import { FormikDebug } from '@jbuschke/formik-antd';
import PropTypes from 'prop-types';

import {
  AntSelect, AntInputNumber, AntDatePicker,
} from '../AntField';
import PurchaseRequestDetails from './PurchaseRequestDetails';
import { validateAddingPrice } from '../../validation/validation';
import { PrContext } from '../../context/PurchaseRequestContext/PurchaseRequestContext';
import { Utils } from '../../context/UtilsContext';
import Confirm from '../Confirm';
import PurchaseOrderDetails from './PurchaseOrderDetails';

const PurchaseRequestForm = ({
  data, closeModal, supplierList, prReferenceDetails, poItems, poPurchasesHistory,
}) => {
  const { getItemSupplierPrice, addEditPriceToPr } = useContext(PrContext);
  const { setLoading } = useContext(Utils);
  const [viewPoDetails, setViewPoDetails] = useState(false);

  return (
  <>
    <PurchaseRequestDetails
      prReferenceDetails={prReferenceDetails}
    />
    <Formik
      initialValues={data}
      validationSchema={validateAddingPrice}
      onSubmit={(values, { setSubmitting }) => Confirm(addEditPriceToPr,
        setSubmitting, values, setLoading, closeModal)}
      enableReinitialize
    >
      {({
        values, submitCount, handleSubmit, handleReset, errors, isSubmitting,
      }) => {
        const isReadOnly = !!(values.status === 'REJECTED'
          || values.status === 'APPROVED'
          || values.status === 'WITH PO');

        return (
          <Form>
            <Row>
              <Col lg={{ span: 12 }}>
                <Field
                  disabled={isReadOnly}
                  component={AntSelect}
                  value={values.supplier.toString()}
                  name="supplier"
                  label="Supplier"
                  selectOptions={supplierList}
                  keyName="id"
                  displayName="supplierName"
                  customOnChange={(form, field, v1) => {
                    form.setFieldValue(field.name, v1)
                    getItemSupplierPrice(values.id, v1)
                      .then((res) => {
                        const { prPricing } = res;

                        const prItems = values.prItems.map((item) => {
                          const itemIndex = prPricing.findIndex((i) => i.id === item.id);
                          if (itemIndex !== -1) {
                            return {
                              ...item,
                              unitPrice: prPricing[itemIndex].unitPrice,
                            }
                          }
                          return item;
                        })

                        form.setFieldValue('prItems', prItems);
                      });
                  }}
                  labelCol={{ lg: { span: 4 } }}
                  wrapperCol={{ lg: { span: 20 } }}
                  submitCount={submitCount}
                  hasFeedback
                />
              </Col>
              <Col lg={{ span: 12 }}>
                <Field
                  disabled={isReadOnly}
                  component={AntSelect}
                  value={values.currency}
                  name="currency"
                  label="Currency"
                  selectOptions={['PHP', 'USD']}
                  labelCol={{ lg: { span: 4 } }}
                  wrapperCol={{ lg: { span: 20 } }}
                  submitCount={submitCount}
                  hasFeedback
                />
              </Col>
            </Row>
            <Button
              icon={viewPoDetails ? 'eye-invisible' : 'eye'}
              style={{ marginBottom: 15 }}
              onClick={() => setViewPoDetails((curr) => !curr)}
              className="bl-cl"
            >
              {viewPoDetails ? 'Hide' : 'View'}
              {' '}
              purchase order items and history
            </Button>
            {viewPoDetails && (
              <PurchaseOrderDetails
                poItems={poItems}
                poPurchasesHistory={poPurchasesHistory}
              />
            )}
            <FieldArray name="prItems">
              <div style={{
                overflowX: 'auto',
              }}
              >
                <table
                  className="custom-table"
                  border={1}
                >
                  <thead>
                    <tr>
                      <th>Code</th>
                      <th>Item Description</th>
                      <th>Qty</th>
                      <th>Unit</th>
                      <th>Unit Price</th>
                      <th>Amount</th>
                      <th>Date Needed</th>
                      <th>Costing</th>
                      <th>Budget Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {values.prItems && values.prItems.length > 0
                      ? values.prItems.map((item, index) => (
                        <tr key={item.id}>
                          <td width="10%">{item.code}</td>
                          <td width="10%">{item.mspecs}</td>
                          <td>{item.unit}</td>
                          <td>{item.quantity}</td>
                          <td width="15%">
                            {isReadOnly
                              ? item.unitPrice
                              : (
                                <Field
                                  component={AntInputNumber}
                                  formItemStyle={{ margin: '0 2px 0 2px', padding: 0 }}
                                  name={`prItems.${index}.unitPrice`}
                                  value={item.unitPrice}
                                  size="small"
                                  min={0}
                                  submitCount={submitCount}
                                  hasFeedback
                                />
                              )}
                          </td>
                          <td width="10%">{(item.quantity * item.unitPrice).toFixed(values.currency === 'PHP' ? 2 : 4)}</td>
                          <td width="15%">
                            {isReadOnly
                              ? item.dateNeeded
                              : (
                                <Field
                                  component={AntDatePicker}
                                  formItemStyle={{ margin: '0 2px 0 2px', padding: 0 }}
                                  name={`prItems.${index}.dateNeeded`}
                                  value={item.dateNeeded
                                    ? moment(item.dateNeeded, 'YYYY-MM-DD')
                                    : null}
                                  format="YYYY-MM-DD"
                                  size="small"
                                  min={0}
                                  submitCount={submitCount}
                                  hasFeedback
                                />
                              )}
                          </td>
                          <td>{item.costing}</td>
                          <td>
                            {item.budgetPrice}
                            {item.budgetPrice
                              ? `(${(((item.budgetPrice - item.unitPrice) / item.budgetPrice) * 100).toFixed(2)}%)`
                              : null}
                          </td>
                        </tr>
                      )) : null}
                  </tbody>
                </table>
              </div>
            </FieldArray>
            <br />
            {typeof errors.prItems === 'string'
              ? (
                <div style={{ color: 'red', marginLeft: 7 }}>
                  {errors.prItems}
                </div>
              )
              : null}
            {!isReadOnly && (
              <div className="ant-modal-footer" style={{ margin: '0 -20px 0 -20px' }}>
                <Button onClick={handleReset}>Reset</Button>
                <Button icon="save" disabled={isSubmitting} type="primary" onClick={handleSubmit}>Submit</Button>
              </div>
            )}
            {/* <FormikDebug /> */}
          </Form>
        )
      }}
    </Formik>
  </>
  )
}
PurchaseRequestForm.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  closeModal: PropTypes.func.isRequired,
  supplierList: PropTypes.arrayOf(PropTypes.object).isRequired,
  poItems: PropTypes.arrayOf(PropTypes.object).isRequired,
  poPurchasesHistory: PropTypes.arrayOf(PropTypes.object).isRequired,
  prReferenceDetails: PropTypes.objectOf(PropTypes.any).isRequired,
}

export default PurchaseRequestForm
