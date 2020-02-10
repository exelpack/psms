import React, {
  useState,
  useEffect,
  useContext,
  Suspense,
} from 'react';
import Layout from '../layout/Layout';
import { PrContext } from '../context/PurchaseRequestContext/PurchaseRequestContext';
import { Utils } from '../context/UtilsContext';

import searchArray from '../components/searchArray';
import PurchaseRequestTable from '../components/PurchaseRequest/PurchaseRequestTable';

const PrFilter = React.lazy(() => import('../components/Filter/PrFilter'));
const PurchaseRequestModal = React.lazy(() => import('../components/PurchaseRequest/PurchaseRequestModal'));

function PrPricingView() {
  const { prValue, getPrList, getPrDetails } = useContext(PrContext);
  const { setLoading } = useContext(Utils);

  useEffect(() => getPrList(setLoading, 1000), []);
  const [search, setSearch] = useState('');
  const [modalData, setModalData] = useState({ data: {}, visible: false });
  const { prList } = prValue;

  const filteredPrList = searchArray(search, prList, ['prNum', 'joNum', 'poNum']);

  const onSearch = (e) => setSearch(e.target.value);
  const onChangeShowRecordCount = (val) => getPrList(setLoading, val);
  // modal
  const openModal = (data) => setModalData({ visible: true, data });
  const closeModal = () => setModalData({ visible: false, data: {} });

  return (
    <>
      <br />
      <h2>PURCHASE REQUEST LIST</h2>
      <Suspense fallback={<div>Loading filter...</div>}>
        <PrFilter
          search={search}
          onSearch={onSearch}
          onChangeShowRecordCount={onChangeShowRecordCount}
        />
      </Suspense>

      <PurchaseRequestTable
        prList={filteredPrList}
        openModal={openModal}
      />

      {modalData.visible && (
        <Suspense fallback={<div>Loading Modal...</div>}>
          <PurchaseRequestModal
            visible={modalData.visible}
            data={modalData.data}
            getPrDetails={getPrDetails}
            closeModal={closeModal}
          />
        </Suspense>
      )}
    </>
  );
}

export default Layout(PrPricingView);
