import React, {
  useState,
  useEffect,
  useContext,
  Suspense,
} from 'react';
import {
  Input, Select, Tooltip, Button,
} from 'antd';
import Layout from '../layout/Layout';
import { PrContext } from '../context/PurchaseRequestContext/PurchaseRequestContext';
import { Utils } from '../context/UtilsContext';

import searchArray from '../components/searchArray';
import PurchaseRequestPriceTable from '../components/PurchaseRequestWithPrice/PurchaseRequestPriceTable';

const PurchaseRequestModal = React.lazy(() => import('../components/PurchaseRequest/PurchaseRequestModal'));
const PurchaseRequestPriceModal = React.lazy(() => import('../components/PurchaseRequestWithPrice/PurchaseRequestPriceModal'));
const { Option } = Select;
function PrView() {
  const { prValue, getPrListPrice, getPrDetails } = useContext(PrContext);
  const { setLoading } = useContext(Utils);

  useEffect(() => getPrListPrice(setLoading, 1000), []);
  const [search, setSearch] = useState('');
  const [modalData, setModalData] = useState({ data: {}, visible: false });
  const [modalRequest, setModalRequest] = useState({ data: {}, visible: false });
  const [throttle, setThrottle] = useState(500);
  const { prPriceList } = prValue;

  const filteredPrList = searchArray(search, prPriceList, ['prNum', 'joNum', 'poNum']);
  // modal
  const openModal = (data, type) => {
    if (type === 'pr') {
      setModalData({ visible: true, data });
    } else if (type === 'approval') setModalRequest({ visible: true, data });
  }
  const closeModal = () => {
    setModalData({ visible: false, data: {} });
    setModalRequest({ visible: false, data: {} });
  }

  return (
    <>
      <br />
      <h2>PURCHASE REQUEST LIST</h2>
      <Input.Search
        style={{ margin: '10px 5px 10px 0', width: '30%' }}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search PO, PR, JO"
      />
      <Tooltip title="Number of records from database" placement="right">
        <Select
          defaultValue={500}
          onChange={(val) => {
            getPrListPrice(setLoading, val);
            setThrottle(val);
          }}
          style={{ marginRight: '10px', width: '15%' }}
        >
          <Option value={500}>500 records</Option>
          <Option value={1000}>1000 records</Option>
          <Option value={2000}>2000 records</Option>
          <Option value={5000}>5000 records</Option>
          <Option value={10000}>10000 records</Option>
          <Option value={999999}>All records</Option>
        </Select>
      </Tooltip>
      <Tooltip title="Refresh content" placement="right">
        <Button
          onClick={() => getPrListPrice(setLoading, throttle)}
          shape="circle"
          className="bl-cl"
          style={{ marginRight: 5 }}
          icon="sync"
        />
      </Tooltip>

      <PurchaseRequestPriceTable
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

      {modalRequest.visible && (
        <Suspense fallback={<div>Loading Modal...</div>}>
          <PurchaseRequestPriceModal
            visible={modalRequest.visible}
            data={modalRequest.data}
            closeModal={closeModal}
          />
        </Suspense>
      )}
    </>
  );
}

export default Layout(PrView);
