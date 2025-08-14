import { memo } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="border-b border-b-[#ddd] mb-[40px]">
      <nav className="container flex items-center justify-between py-[14px] ">
        <h2 className="text-[26px]">Hello world</h2>
        <ul className="flex items-center gap-[25px]">
          <li>
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/about"}>About</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default memo(Header);