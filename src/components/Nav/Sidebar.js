import React from 'react';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { Icon } from 'antd';

import { routes } from '../../config/config';
import { brandname_lg, redirect_path } from '../../config/config';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Sidebar = ({ location: { pathname }, isMobile, setIsMobile, width }) => {

  const getWidthAndStatus = () => {

    if (width < 999) { //mobile
      if (isMobile)
        return false;
      else
        return true;
    } else {
      if (isMobile)
        return false;
      else
        return true;
    }

  }

  const date = new Date();
  return (
    <aside className="sidebar">
      <Icon
        className="hide-sidebar"
        onClick={() => setIsMobile(getWidthAndStatus())}
        type="menu"
      />
      <Link to={redirect_path} className="brand">
        <span className="logo-lg">
          <b>{brandname_lg.name.toString().substr(0, 10)}</b>{brandname_lg.suffix.toString().substr(0, 5)}
        </span>
      </Link>
      <div className="nav-date">
        <Icon type="calendar" />
        {moment().format('ddd MMM D, Y')}
      </div>
      <ul>
        {routes.map((data, i) => {
          if (!data.view)
            return false

          return (
            <li key={i}>
              <Link
                to={data.path}
                className={data.path === pathname ? 'active' : ''}>
                {/* <Icon type={data.icon} /> */}
                <FontAwesomeIcon icon={data.icon} style={{ marginLeft : 5, marginRight : 10 }} />
                <span>{data.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default Sidebar;

