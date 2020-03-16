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

const PurhcaseOrderItemsTable = lazy(() => import('../components/PurchaserOrderItems/PurchaseOrderItemsTable'));
const SupplierDeliveryModal = lazy(() => import('../components/Delivery/SupplierDeliveryModal'));
const PoItemsView = () => {
  const [filter, setFilter] = useState({
    search: '',
    throttle: 500,
  });

  const {
    poValue,
    getPoItems,
    getPoItemDeliveries,
    addPoItemDelivery,
    editPoItemDelivery,
    deletePoItemDelivery,
  } = useContext(PoContext);
  const { setLoading } = useContext(Utils);
  useEffect(() => getPoItems(setLoading), []);

  const [modalData, setModalData] = useState({ visible: false, data: {}, view: '' });
  const refreshContent = (val = filter.throttle) => getPoItems(setLoading, val);

  const openModal = (data, view) => setModalData({ visible: true, data, view });
  const closeModal = () => setModalData({ visible: false, data: {}, view: '' });

  const { poItems } = poValue;
  const filtered = searchArray(filter.search, poItems, [
    'supplier',
    'poNum',
    'currency',
    'status',
  ]);
  return (
    <>
      <br />
      <h2>PURCHASE ORDER ITEM LIST</h2>
      <Filter
        filter={filter}
        setFilter={setFilter}
        refreshContent={refreshContent}
      />

      <Suspense fallback={<div>Loading table...</div>}>
        <PurhcaseOrderItemsTable
          poItems={filtered}
          openModal={openModal}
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
