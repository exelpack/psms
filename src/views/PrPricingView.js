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
import PurchaseRequestTable from '../components/PurchaseRequest/PurchaseRequestTable';

const PurchaseRequestModal = React.lazy(() => import('../components/PurchaseRequest/PurchaseRequestModal'));
const { Option } = Select;

function PrPricingView() {
  const { prValue, getPrList, getPrDetails } = useContext(PrContext);
  const { setLoading } = useContext(Utils);

  useEffect(() => getPrList(setLoading, 1000), []);
  const [search, setSearch] = useState('');
  const [modalData, setModalData] = useState({ data: {}, visible: false });
  const [throttle, setThrottle] = useState(500);
  const { prList } = prValue;

  const filteredPrList = searchArray(search, prList, ['prNum', 'joNum', 'poNum']);
  // modal
  const openModal = (data) => setModalData({ visible: true, data });
  const closeModal = () => setModalData({ visible: false, data: {} });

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
            getPrList(setLoading, val);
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
          onClick={() => getPrList(setLoading, throttle)}
          shape="circle"
          className="bl-cl"
          style={{ marginRight: 5 }}
          icon="sync"
        />
      </Tooltip>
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
