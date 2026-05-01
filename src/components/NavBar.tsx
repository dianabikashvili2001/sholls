import LogoRosreestr from '@assets/LogoRosreestr.svg?url';
import LogoLinux from '@assets/LogoLinux.svg?url';

export const Navbar = () => {
  return (
    <header
      className=""
    >
      <nav
        className=""
        aria-label="Main navigation"
      >

        <div className="flex items-center justify-between w-full">
          <a
            href="/login"
            className="pt-[58px] pl-[158px]"
            aria-label="PERCo.Школа в Едином реестре ПО"
          >
            <img src={LogoLinux} alt="" />
          </a>
          <a
            href="#"
            className="pt-[54px] pr-[100px]"
            aria-label="Совместимость с Windows и Linux"
          >
            <img src={LogoRosreestr} alt="" />
          </a>
        </div>
      </nav>
    </header>
  );
};
