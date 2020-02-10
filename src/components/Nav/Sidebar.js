/* eslint-disable react/forbid-prop-types */
import React from 'react';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { Icon } from 'antd';
import PropTypes from 'prop-types';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { routes, brandnameLg, redirectPath } from '../../config/config';


const Sidebar = ({
  location: { pathname }, isMobile, setIsMobile, width,
}) => {
  const getWidthAndStatus = () => {
    if (width < 999) { // mobile
      if (isMobile) return false;
      return true;
    }
    if (isMobile) return false;
    return true;
  };

  return (
    <aside className="sidebar">
      <Icon
        className="hide-sidebar"
        onClick={() => setIsMobile(getWidthAndStatus())}
        type="menu"
      />
      <Link to={redirectPath} className="brand">
        <span className="logo-lg">
          <b>{brandnameLg.name.toString().substr(0, 10)}</b>
          {brandnameLg.suffix.toString().substr(0, 5)}
        </span>
      </Link>
      <div className="nav-date">
        <Icon type="calendar" />
        {moment().format('ddd MMM D, Y')}
      </div>
      <ul>
        {routes.map((data) => {
          if (!data.view) return false;
          return (
            <li key={data.path}>
              <Link
                to={data.path}
                className={data.path === pathname ? 'active' : ''}
              >
                {/* <Icon type={data.icon} /> */}
                <FontAwesomeIcon icon={data.icon} style={{ marginLeft: 5, marginRight: 10 }} />
                <span>{data.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

Sidebar.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  setIsMobile: PropTypes.func.isRequired,
  width: PropTypes.number.isRequired,
  location: PropTypes.object.isRequired,
};

export default Sidebar;
