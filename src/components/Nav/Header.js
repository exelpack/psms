import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from 'antd';
import PropTypes from 'prop-types';

import { brandnameSm, redirectPath } from '../../config/config';
import { logout } from '../../config/token';

const Header = ({
  isMobile, setIsMobile, width, username,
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
    <header className="header">
      <div className="brand-sm">
        <Link to={redirectPath} className="logo-sm">
          <span>
            <b>{brandnameSm.toString().substr(0, 8)}</b>
          </span>
        </Link>
        <Icon
          style={{ marginLeft: '8px', cursor: 'pointer' }}
          onClick={() => setIsMobile(getWidthAndStatus())}
          type="menu"
        />
      </div>
      <nav className="right-nav">
        <ul>
          <li>
            Hi
            &nbsp;
            {username}
            !
          </li>
          <li>
            <Link
              onClick={() => logout()}
              style={{ color: 'white' }}
              to="#logout"
            >
              Logout
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

Header.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  setIsMobile: PropTypes.func.isRequired,
  width: PropTypes.number.isRequired,
  username: PropTypes.string.isRequired,
};

export default Header;
