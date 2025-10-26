import { Link } from 'react-router-dom';
import Image from '../../atoms/image';
import DropdownMenu from '../dropdown-menu';
import MainMenu from '../main-menu';

const Header = () => {
  return (
    <header className='bg-dark p-[1.6rem] text-white'>
      <div className='mx-auto my-[0] flex max-w-[96rem] items-center justify-between'>
        <Link to='/' className='cursor-pointer select-none text-lg font-bold'>
          <Image src='/logo.svg' alt='Health' />
        </Link>

        <div className='gap-lg flex'>
          <MainMenu />
          <DropdownMenu />
        </div>
      </div>
    </header>
  );
};

export default Header;
