import React, {
  useContext,
  useEffect,
  useState,
  Suspense,
  lazy,
} from 'react';
import { PoContext } from '../context/PurchaseOrderContext/PurchaseOrderContext';
import { Utils } from '../context/UtilsContext';
import Filter from '../components/Filter/Filter';
import searchArray from '../components/searchArray';
import PrFilter from '../components/Filter/PrFilter';

const PurhcaseOrderItemsTable = lazy(() => import('../components/PurchaserOrderItems/PurchaseOrderItemsTable'));
const SupplierDeliveryModal = lazy(() => import('../components/Delivery/SupplierDeliveryModal'));
const PoItemsView = () => {
  const {
    poValue,
    getPoItems,
    getPoItemDeliveries,
    addPoItemDelivery,
    editPoItemDelivery,
    deletePoItemDelivery,
    exportPoItemSupplierCsv,
  } = useContext(PoContext);
  const { setLoading } = useContext(Utils);
  const [modalData, setModalData] = useState({ visible: false, data: {}, view: '' });

  const openModal = (data, view) => setModalData({ visible: true, data, view });
  const closeModal = () => setModalData({ visible: false, data: {}, view: '' });

  const { poItems, supplierOption } = poValue;

  // search
  const [searchRecord, setSearchRecord] = useState({
    search: '',
    throttle: 500,
  });

  const filtered = searchArray(searchRecord.search, poItems, [
    'supplier',
    'poNum',
    'currency',
    'status',
  ]);

  // filter
  const defaultFilter = {
    supplier: null,
    currency: null,
    month: null,
    year: null,
    poItemStatus: null,
  }
  const [filter, setFilter] = useState(defaultFilter);
  const onFilter = () => getPoItems(setLoading, filter, searchRecord.throttle);
  const onResetFilter = () => {
    setFilter(defaultFilter);
    getPoItems(setLoading, defaultFilter, searchRecord.throttle);
  };
  // end filter

  const refreshContent = (val = filter.throttle) => getPoItems(setLoading, filter, val);
  const exportRecordToCsv = () => exportPoItemSupplierCsv(setLoading, filter, searchRecord.throttle);
  // end search
  useEffect(() => getPoItems(setLoading), []);
  return (
    <>
      <br />
      <h2>PURCHASE ORDER ITEM LIST</h2>
      <Filter
        filter={searchRecord}
        setFilter={setSearchRecord}
        refreshContent={refreshContent}
        exportRecordToCsv={exportRecordToCsv}
      />

      <PrFilter
        filter={filter}
        setFilter={setFilter}
        onFilter={onFilter}
        onResetFilter={onResetFilter}
        supplierList={supplierOption}
      />

      <Suspense fallback={<div>Loading table...</div>}>
        <PurhcaseOrderItemsTable
          poItems={filtered}
          openModal={openModal}
          supplierList={supplierOption}
        />
      </Suspense>

      {modalData.view === 'delivery' && (
        <Suspense fallback={<div>Loading modal...</div>}>
          <SupplierDeliveryModal
            data={modalData.data}
            visible={modalData.visible}
            closeModal={closeModal}
            getPoItemDeliveries={getPoItemDeliveries}
            addPoItemDelivery={addPoItemDelivery}
            editPoItemDelivery={editPoItemDelivery}
            deletePoItemDelivery={deletePoItemDelivery}
          />
        </Suspense>
      )}

    </>
  )
}

export default PoItemsView
