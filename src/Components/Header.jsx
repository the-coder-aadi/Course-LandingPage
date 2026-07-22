 // Dummy logo, baad me replace kar dena

const Header = () => {
  return (
<header className="relative z-20 w-full border-b border-[#E8E8E8] bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
      <div className="mx-auto flex h-[92px] max-w-[1440px] items-center px-5 sm:px-8 lg:px-14">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="sm:h-[58px] h-[50px] w-[47px] sm:w-[47px] flex-shrink-0 overflow-hidden rounded-md">
            <img
              src="https://cdn.masaischool.com/masai-website/ezgif_com_resize_db783f0a31.webp"
              alt="IIT Patna"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Text */}
          <div className="flex flex-col">
            <span className="text-[15px] sm:text-[17px] font-medium leading-none text-[#222]">
              Vishlesan i-Hub
            </span>

            <h1 className="mt-2 text-[15.5px] font-bold leading-none  text-[#111827] sm:text-[24px] lg:text-[28px]">
              Indian Institute of Technology, Patna
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;