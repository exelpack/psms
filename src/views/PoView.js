import React, {
  useContext,
  useEffect,
  useState,
  Suspense,
  lazy,
} from 'react';
import Layout from '../layout/Layout';
import { PoContext } from '../context/PurchaseOrderContext/PurchaseOrderContext';
import { Utils } from '../context/UtilsContext';
import Filter from '../components/Filter/Filter';

const PurchaseOrderTable = lazy(() => import('../components/PurchaseOrder/PurchaseOrderTable'));

const PoView = () => {
  const [filter, setFilter] = useState({
    search: '',
    throttle: 500,
  });

  const {
    poValue,
    getPo,
    cancelPo,
    printPo,
  } = useContext(PoContext);
  const { setLoading } = useContext(Utils);
  useEffect(() => getPo(setLoading), []);
  const refreshContent = (val = filter.throttle) => getPo(setLoading, val);

  return (
    <>
      <br />
      <h2>PURCHASE REQUEST LIST</h2>
      <Filter
        filter={filter}
        setFilter={setFilter}
        refreshContent={refreshContent}
      />

      <Suspense fallback={<div>Loading table...</div>}>
        <PurchaseOrderTable
          poList={poValue.poList}
          setLoading={setLoading}
          printPo={printPo}
          cancelPo={cancelPo}
        />
      </Suspense>
    </>
  )
}

export default Layout(PoView)
