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
