
import { useEffect, useRef, useState } from 'react';
import Image from '../../atoms/image';

export default function DropdownMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Explicitly type the ref
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const menuItem = [
    {title: "自分の記録", link: "/"},
    {title: "体重グラフ", link: "/"},
    {title: "目標", link: "/"},
    {title: "選択中のコース", link: "/"},
    {title: "コラム一覧", link: "/"},
    {title: "設定", link: "/"}
  ]

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={handleToggle}
        className="hover:text-primary text-primary text-lg focus:outline-none"
      >
        {isOpen && <Image src="/icons/icon_close.svg" alt="Menu" width={32} height={32} />}
        {!isOpen && <Image src="/icons/icon_menu.svg" alt="Menu" width={32} height={32} />}
      </button>

      {isOpen && (
        <div className="bg-gray absolute right-0 z-50 mt-2 w-48 w-[28rem] shadow-lg">
          <ul className="">
            {menuItem.map((item) => <li key={item.title} className="border-white-opacity px-lg hover:text-orange1 cursor-pointer border-b border-solid py-[2.2rem] text-[1.8rem]">{item.title}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
