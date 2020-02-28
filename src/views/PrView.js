import React, {
  useState,
  useEffect,
  useContext,
  Suspense,
} from 'react';
import {
  Input,
  Select,
  Tooltip,
  Button,
  notification,
} from 'antd';
import Layout from '../layout/Layout';
import { PrContext } from '../context/PurchaseRequestContext/PurchaseRequestContext';
import { Utils } from '../context/UtilsContext';

import searchArray from '../components/searchArray';
import PurchaseRequestPriceTable from '../components/PurchaseRequestWithPrice/PurchaseRequestPriceTable';

const PurchaseRequestModal = React.lazy(() => import('../components/PurchaseRequest/PurchaseRequestModal'));
const PurchaseRequestPriceModal = React.lazy(() => import('../components/PurchaseRequestWithPrice/PurchaseRequestPriceModal'));
const PurchaseOrderModal = React.lazy(() => import('../components/PurchaseOrder/PurchaseOrderModal'));
const { Option } = Select;
function PrView() {
  const {
    prValue,
    getPrListPrice,
    getPrDetails,
    deletePrPrice,
    getPrDetailsForPO,
    addPurchaseOrderToPR,
  } = useContext(PrContext);
  const { setLoading } = useContext(Utils);

  useEffect(() => getPrListPrice(setLoading, 1000), []);
  const [search, setSearch] = useState('');
  const [modalData, setModalData] = useState({ data: {}, visible: false, type: '' });
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [throttle, setThrottle] = useState(500);
  const { prPriceList } = prValue;

  const filteredPrList = searchArray(search, prPriceList, ['prNum', 'joNum', 'poNum']);
  // modal
  const openModal = (data, type) => setModalData({ visible: true, data, type });

  const closeModal = () => {
    setModalData({ visible: false, data: {}, type: '' });
  }

  const checkifSameSupplier = () => {
    const newModalData = selectedRows.map((row) => row.supplier);
    return newModalData.every((row) => row === newModalData[0])
  }

  const onCancelSelectingPO = () => {
    setIsSelecting(false);
    setSelectedRows([])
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
      <br />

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
                    description: 'You can only create purchase order with same supplier',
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
