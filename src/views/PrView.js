import React, {
  useState,
  useEffect,
  useContext,
  Suspense,
} from 'react';
import {
  Button,
  notification,
} from 'antd';
import Layout from '../layout/Layout';
import { PrContext } from '../context/PurchaseRequestContext/PurchaseRequestContext';
import { Utils } from '../context/UtilsContext';

import searchArray from '../components/searchArray';
import PurchaseRequestPriceTable from '../components/PurchaseRequestWithPrice/PurchaseRequestPriceTable';
import Filter from '../components/Filter/Filter';

const PurchaseRequestModal = React.lazy(() => import('../components/PurchaseRequest/PurchaseRequestModal'));
const PurchaseRequestPriceModal = React.lazy(() => import('../components/PurchaseRequestWithPrice/PurchaseRequestPriceModal'));
const PurchaseOrderModal = React.lazy(() => import('../components/PurchaseOrder/PurchaseOrderModal'));

const PrView = () => {
  const {
    prValue,
    getPrListPrice,
    getPrDetails,
    deletePrPrice,
    getPrDetailsForPO,
    addPurchaseOrderToPR,
    printPr,
  } = useContext(PrContext);
  const { setLoading } = useContext(Utils);

  useEffect(() => getPrListPrice(setLoading, 1000), []);
  const [filter, setFilter] = useState({
    search: '',
    throttle: 500,
  });
  const [modalData, setModalData] = useState({ data: {}, visible: false, type: '' });
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);

  const { prPriceList, supplierOption } = prValue;

  const filteredPrList = searchArray(filter.search, prPriceList, ['prNum', 'joNum', 'poNum']);
  // modal
  const openModal = (data, type) => setModalData({ visible: true, data, type });

  const closeModal = () => {
    setModalData({ visible: false, data: {}, type: '' });
  }

  const checkifSameSupplier = () => {
    const newModalData = selectedRows.map((row) => ({
      supplier: row.supplier,
      currency: row.currency,
    }));
    return newModalData.every((row) => row.supplier === newModalData[0].supplier
      && row.currency === newModalData[0].currency)
  }

  const onCancelSelectingPO = () => {
    setIsSelecting(false);
    setSelectedRows([])
  }

  const refreshContent = (val = filter.throttle) => getPrListPrice(setLoading, val)
  return (
    <>
      <br />
      <h2>PURCHASE REQUEST LIST</h2>
      <Filter
        filter={filter}
        setFilter={setFilter}
        refreshContent={refreshContent}
      />
      {!isSelecting
        ? (
          <Button
            onClick={() => setIsSelecting(true)}
            style={{ marginRight: 5, marginBottom: 5 }}
            icon="select"
            type="ghost"
            size="default"
          >
            Add purchase order
          </Button>
        )
        : (
          <>
            <Button
              onClick={() => {
                if (checkifSameSupplier()) {
                  openModal(selectedRows, 'po');
                } else {
                  notification.warning({
                    description: 'You can only create purchase order with same supplier & currency',
                    message: 'Warning',
                  });
                }
              }}
              className="bl-cl"
              style={{ marginRight: 5, marginBottom: 5 }}
              icon="form"
              size="default"
              disabled={selectedRows.length < 1}
            >
              Create purchase order
            </Button>
            <Button
              onClick={onCancelSelectingPO}
              className="red-cl"
              style={{ marginRight: 5, marginBottom: 5 }}
              icon="close-circle"
              size="default"
            >
              Cancel
            </Button>
          </>
        )}

      <PurchaseRequestPriceTable
        prList={filteredPrList}
        openModal={openModal}
        deletePrPrice={deletePrPrice}
        setLoading={setLoading}
        isSelecting={isSelecting}
        setSelectedRows={setSelectedRows}
        printPr={printPr}
        supplierOption={supplierOption}
      />

      {modalData.visible && modalData.type === 'pr' && (
        <Suspense fallback={<div>Loading Modal...</div>}>
          <PurchaseRequestModal
            visible={modalData.visible}
            data={modalData.data}
            getPrDetails={getPrDetails}
            closeModal={closeModal}
          />
        </Suspense>
      )}

      {modalData.visible && modalData.type === 'approval' && (
        <Suspense fallback={<div>Loading Modal...</div>}>
          <PurchaseRequestPriceModal
            visible={modalData.visible}
            data={modalData.data}
            closeModal={closeModal}
          />
        </Suspense>
      )}

      {modalData.visible && modalData.type === 'po' && (
        <Suspense fallback={<div>Loading Modal...</div>}>
          <PurchaseOrderModal
            visible={modalData.visible}
            data={modalData.data}
            closeModal={closeModal}
            getPrDetailsForPO={getPrDetailsForPO}
            addPurchaseOrderToPR={addPurchaseOrderToPR}
            setLoading={setLoading}
            onCancelSelectingPO={onCancelSelectingPO}
          />
        </Suspense>
      )}
    </>
  );
}

export default Layout(PrView);
