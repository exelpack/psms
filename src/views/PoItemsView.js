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

const PoItemsView = () => {
  const [filter, setFilter] = useState({
    search: '',
    throttle: 500,
  });

  const {
    poValue,
    getPoItems,
  } = useContext(PoContext);
  const { setLoading } = useContext(Utils);
  // useEffect(() => getPoItems(setLoading), []);
  const refreshContent = (val = filter.throttle) => getPoItems(setLoading, val);
  const { poList } = poValue;

  const filtered = searchArray(filter.search, poList, [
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
      table item list
    </>
  )
}

export default PoItemsView
