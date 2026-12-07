import {Link} from 'react-router-dom';
import {FiSun} from 'react-icons/fi';
import {MdNightlightRound} from 'react-icons/md';
import {
  NavHeader,
  WebsiteLogoImage,
  HeaderActions,
  ToggleSwitch,
} from './StyledComponents';
import ThemeContext from '../../context/ThemeContext';

const Header = () => (
  <ThemeContext.Consumer>
    {({toggleTheme, isDarkTheme}) => {
      const logo = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png';

      return (
        <NavHeader bgColor={isDarkTheme ? '#181818' : '#ffffff'}>
          <Link to="/" aria-label="UTube home">
            <WebsiteLogoImage src={logo} alt="UTube logo" />
          </Link>
          <HeaderActions>
            <ToggleSwitch isDarkTheme={isDarkTheme}>
              <input
                type="checkbox"
                onChange={toggleTheme}
                checked={isDarkTheme}
                aria-label="Toggle dark theme"
              />
              <span>
                <FiSun className="icon sun-icon" aria-hidden="true" />
                <MdNightlightRound className="icon moon-icon" aria-hidden="true" />
              </span>
            </ToggleSwitch>
          </HeaderActions>
        </NavHeader>
      );
    }}
  </ThemeContext.Consumer>
);

export default Header;
