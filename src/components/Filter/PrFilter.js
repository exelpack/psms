import React from 'react';
import {
  Collapse, Row, Col, Input, Select,
} from 'antd';
import PropTypes from 'prop-types';

const { Panel } = Collapse;
const { Option } = Select;

const Filter = ({ search, onSearch, onChangeShowRecordCount }) => (
  <Collapse style={{ margin: '10px 0 10px 0' }} defaultActiveKey={[1]}>
    <Panel header="ADVANCE FILTER" key="1">
      <Row gutter={16}>
        <Col lg={{ span: 6 }}>
          Search :
          <br />
          <Input.Search
            placeholder="Input PO, PR, JO"
            onChange={onSearch}
            value={search}
            allowClear
          />
        </Col>
        <Col lg={{ span: 6 }}>
          Number of records :
          <br />
          <Select
            onChange={onChangeShowRecordCount}
            defaultValue={1000}
            style={{ width: '100%' }}
          >
            <Option value={1000}>1000</Option>
            <Option value={2500}>2500</Option>
            <Option value={5000}>5000</Option>
            <Option value={10000}>10000</Option>
            <Option value={999999}>All</Option>
          </Select>
        </Col>
      </Row>
    </Panel>
  </Collapse>
);
Filter.propTypes = {
  search: PropTypes.string.isRequired,
  onSearch: PropTypes.func.isRequired,
  onChangeShowRecordCount: PropTypes.func.isRequired,
}

export default Filter
