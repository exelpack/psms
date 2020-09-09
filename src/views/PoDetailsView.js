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
import PurchaseRequestPriceModal from '../components/PurchaseRequestWithPrice/PurchaseRequestPriceModal';

const PurchaseOrderTable = lazy(() => import('../components/PurchaseOrder/PurchaseOrderTable'));
const PurchaseOrderInfoModal = lazy(() => import('../components/PurchaseOrder/PurchaseOrderInfoModal'));

const PoDetailsView = () => {
  const {
    poValue,
    getPo,
    cancelPo,
    printPo,
    updatePo,
    getPoInfo,
    exportPoSupplierCsv,
  } = useContext(PoContext);
  const { setLoading } = useContext(Utils);
  const { poList, supplierOption } = poValue;
  const [modalData, setModalData] = useState({ visible: false, data: {}, view: '' });

  // search
  const [searchRecord, setSearchRecord] = useState({
    search: '',
    throttle: 500,
  });

  const filtered = searchArray(searchRecord.search, poList, [
    'supplier',
    'poNum',
    'prnumbers',
    'currency',
    'status',
  ]);

  // filter
  const defaultFilter = {
    supplier: null,
    currency: null,
    month: null,
    year: null,
    poStatus: null,
  }
  const [filter, setFilter] = useState(defaultFilter);
  const onFilter = () => getPo(setLoading, filter, searchRecord.throttle);
  const onResetFilter = () => {
    setFilter(defaultFilter);
    getPo(setLoading, defaultFilter, searchRecord.throttle);
  };
  // end filter

  const refreshContent = (val = filter.throttle) => getPo(setLoading, filter, val);
  const exportRecordToCsv = () => exportPoSupplierCsv(setLoading, filter, searchRecord.throttle);
  // end search
  const openModal = (data, view) => setModalData({ visible: true, data, view });
  const closeModal = () => setModalData({ visible: false, data: {}, view: '' });

  useEffect(() => getPo(setLoading, defaultFilter), []);
  return (
    <>
      <br />
      <h2>PURCHASE ORDER LIST</h2>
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
        <PurchaseOrderTable
          poList={filtered}
          setLoading={setLoading}
          printPo={printPo}
          cancelPo={cancelPo}
          updatePo={updatePo}
          supplierOption={supplierOption}
          openModal={openModal}
        />
      </Suspense>

      {modalData.view === 'poinfo'
        && (
          <Suspense fallback={<div>Loading info...</div>}>
            <PurchaseOrderInfoModal
              closeModal={closeModal}
              data={modalData.data}
              visible={modalData.visible}
              getPoInfo={getPoInfo}
            />
          </Suspense>
        )}

      {modalData.view === 'approval'
        && (
          <PurchaseRequestPriceModal
            closeModal={closeModal}
            data={modalData.data}
            visible={modalData.visible}
          />
        )}
    </>
  )
}

export default PoDetailsView
