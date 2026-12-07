import styled from 'styled-components';

export const NavHeader = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 20;
  background-color: ${props => props.bgColor};
  scroll-behavior: smooth;

  @media (max-width: 768px) {
    padding: 10px;
    height: 56px;
  }
`;

export const WebsiteLogoImage = styled.img`
  display: block;
  width: 120px;
  max-height: 36px;
  object-fit: contain;

  @media (max-width: 480px) {
    width: 104px;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

export const ToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 60px;
  height: 30px;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  span {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${props => (props.isDarkTheme ? '#4d4d4d' : '#ccc')};
    transition: 0.4s;
    border-radius: 30px;

    &::before {
      position: absolute;
      content: '';
      height: 22px;
      width: 22px;
      left: 4px;
      bottom: 4px;
      background-color: #fff;
      transition: 0.4s;
      border-radius: 50%;
      transform: ${props => (props.isDarkTheme ? 'translateX(30px)' : 'translateX(0)')};
    }

    .icon {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      font-size: 16px;
      color: #000;
    }

    .sun-icon {
      left: 6px;
      opacity: ${props => (props.isDarkTheme ? 0 : 1)};
      transition: opacity 0.4s;
    }

    .moon-icon {
      right: 6px;
      opacity: ${props => (props.isDarkTheme ? 1 : 0)};
      transition: opacity 0.4s;
    }
  }
`;
