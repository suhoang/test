import { NavLink, useLocation } from 'react-router-dom';
import Image from '../../atoms/image';

const Links = [
  {
    name: '自分の記録',
    linkTo: '/records',
    icon: '/icons/icon_memo.svg',
  },
  {
    name: 'チャレンジ',
    linkTo: '/my-record',
    icon: '/icons/icon_challenge.svg',
  },
  {
    name: 'お知らせ',
    linkTo: '/',
    icon: '/icons/icon_info.svg',
  },
];

const MainMenu = () => {
  const pathName = useLocation();
  return (
    <nav className='flex items-center space-x-6 text-sm'>
      {Links.map((link) => (
        <NavLink
          key={link.name}
          to={link.linkTo}
          className={({ isActive }) =>
            `gap-base flex items-center text-lg ${
              isActive ? 'text-primary' : 'text-gray-400'
            }`
          }
        >
          <Image src={link.icon} alt={link.name} width={32} height={32} />
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default MainMenu;
