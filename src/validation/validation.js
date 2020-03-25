/* eslint-disable no-restricted-globals */
/* eslint-disable import/prefer-default-export */
import * as Yup from 'yup';
import moment from 'moment';

const rqdmsg = 'Required!';

export const validateAddingPrice = Yup.object().shape({
  supplier: Yup.string()
    .required(rqdmsg)
    .nullable()
    .label('Supplier'),
  currency: Yup.string()
    .required(rqdmsg)
    .nullable()
    .label('Currency'),
  prItems: Yup.array().of(
    Yup.object().shape({
      unitPrice: Yup.number()
        .transform((cv) => (isNaN(cv) ? undefined : cv))
        .required(rqdmsg)
        .min(0)
        .positive()
        .label('Unit price'),
      dateNeeded: Yup.date()
        .min(moment().format('YYYY-MM-DD'))
        .required(rqdmsg)
        .nullable()
        .label('Date needed'),
    }),
  ),
});

export const validateAddApprovalRequest = Yup.object().shape({
  approver: Yup.number()
    .transform((cv) => (isNaN(cv) ? undefined : cv))
    .required(rqdmsg)
    .label('Approver username'),
  method: Yup.string()
    .required(rqdmsg)
    .label('Method'),
});

export const validateAddDeliveredPo = Yup.object().shape({
  quantity: Yup.number()
    .transform((cv) => (!cv ? undefined : cv))
    .min(0)
    .positive()
    .integer()
    .when('underrun', (underrun, schema) => (underrun ? schema : schema.required(rqdmsg)))
    .test(
      'checkTotalQuantity',
      'Cannot be more than remaining quantity',
      function check(value) {
        const { underrun, remaining } = this.options.parent;
        const ud = underrun || 0;
        if ((ud + value) > remaining) return false;
        return true;
      },
    )
    .label('Quantity'),
  underrun: Yup.number()
    .transform((cv) => (!cv ? undefined : cv))
    .min(0)
    .integer()
    .positive()
    .test(
      'checkTotalQuantity',
      'Cannot be more than remaining quantity',
      function check(value) {
        const { quantity, remaining } = this.options.parent;
        const qty = quantity || 0;
        if ((qty + value) > remaining) return false;
        return true;
      },
    )
    .test(
      'requiredUnderrun',
      rqdmsg,
      function check(value) {
        const { quantity } = this.options.parent;
        if (quantity) return true;
        if (!quantity && !value) return false;
        return true;
      },
    )
    .label('Underrun'),
  date: Yup.date()
    .max(moment().format('YYYY-MM-DD'))
    .required(rqdmsg)
    .label('Date'),
  invoice: Yup.string()
    .max(50)
    .min(2)
    .matches(/^[a-zA-Z0-9-_ ]*$/, 'Invalid format')
    .required(rqdmsg)
    .label('Invoice'),
  dr: Yup.string()
    .max(50)
    .min(2)
    .matches(/^[a-zA-Z0-9-_ ]*$/)
    .required(rqdmsg)
    .label('Delivery receipt', 'Invalid format'),
})

export const validateSupplier = Yup.object().shape({
  name: Yup.string()
    .max(250)
    .required(rqdmsg)
    .matches(/^[a-zA-Z0-9-_ ]*$/)
    .label('Supplier name'),
  address: Yup.string()
    .max(250)
    .nullable(),
  tin: Yup.string()
    .max(50)
    .nullable(),
  attention: Yup.string()
    .max(50)
    .nullable(),
  paymentTerms: Yup.number()
    .integer()
    .min(0)
    .positive()
    .nullable()
    .label('Payment terms'),
})
