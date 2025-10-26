const Footer = () => {
  const footerLinks = [
    { title: '会員登録', href: '/register' },
    { title: '運営会社', href: '/company' },
    { title: '利用規約', href: '/terms' },
    { title: '個人情報の取扱について', href: '/privacy' },
    { title: '特定商取引法に基づく表記', href: '/legal' },
    { title: 'お問い合わせ', href: '/contact' },
  ];

  return (
    <footer className="bg-dark flex h-[12.8rem] items-center py-6 text-gray-300">
      <ul className="m-[0_auto] flex w-full max-w-[96rem] flex-wrap justify-center gap-8 text-sm">
        {footerLinks.map((link) => (
          <li key={link.title}>
            <a
              href={link.href}
              className="transition-colors duration-200 hover:text-white"
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
export default Footer;