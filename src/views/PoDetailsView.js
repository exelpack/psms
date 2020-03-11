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

const PurchaseOrderTable = lazy(() => import('../components/PurchaseOrder/PurchaseOrderTable'));
const PurchaseOrderInfoModal = lazy(() => import('../components/PurchaseOrder/PurchaseOrderInfoModal'));

const PoDetailsView = () => {
  const [filter, setFilter] = useState({
    search: '',
    throttle: 500,
  });

  const {
    poValue,
    getPo,
    cancelPo,
    printPo,
    updatePo,
    getPoInfo,
  } = useContext(PoContext);
  const { setLoading } = useContext(Utils);
  useEffect(() => getPo(setLoading), []);
  const refreshContent = (val = filter.throttle) => getPo(setLoading, val);
  const { poList, supplierOption } = poValue;
  const [modalData, setModalData] = useState({ visible: false, data: {}, view: '' });

  const filtered = searchArray(filter.search, poList, [
    'supplier',
    'poNum',
    'prnumbers',
    'currency',
    'status',
  ]);

  const openModal = (data, view) => setModalData({ visible: true, data, view });
  const closeModal = () => setModalData({ visible: false, data: {}, view: '' });

  return (
    <>
      <br />
      <h2>PURCHASE ORDER LIST</h2>
      <Filter
        filter={filter}
        setFilter={setFilter}
        refreshContent={refreshContent}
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
    </>
  )
}

export default PoDetailsView
