import logo from '../assets/logo.png';

export default function Header() {
  return (
    <header className="relative w-full h-[100px]lf">
      {/* Logo */}
      <div
        className="absolute h-[48px] w-[125px] left-[100px] top-1/2 -translate-y-1/2 overflow-hidden"
        data-name="Logo"
      >
        <img src={logo} alt="iHedge" className="w-full h-full object-contain" />
      </div>

      {/* Navigation */}
      <nav className="absolute flex gap-[70px] items-center left-[325px] top-1/2 -translate-y-1/2">
        <a
          href="#about"
          className="font-['Poppins',_sans-serif] text-[#000a12] text-[20px] leading-[1.25] hover:text-[#008bf5] transition-colors"
        >
          About
        </a>
        <a
          href="#alpha-vault"
          className="font-['Poppins',_sans-serif] text-[#000a12] text-[20px] leading-[1.25] hover:text-[#008bf5] transition-colors"
        >
          Alpha Vault
        </a>
        <a
          href="#how-it-works"
          className="font-['Poppins',_sans-serif] text-[#000a12] text-[20px] leading-[1.25] hover:text-[#008bf5] transition-colors"
        >
          How it works
        </a>
        <a
          href="#faq"
          className="font-['Poppins',_sans-serif] text-[#000a12] text-[20px] leading-[1.25] hover:text-[#008bf5] transition-colors"
        >
          FAQ
        </a>
      </nav>

      {/* Connect Wallet Button */}
      <button className="absolute right-[100px] top-1/2 -translate-y-1/2 bg-black border-[1.5px] border-transparent rounded-[20px] px-[34px] pt-[15px] pb-[20px] hover:border-[#008bf5] transition-all group">
        <span className="font-['Poppins',_sans-serif] font-bold text-[#47afff] text-[20px] leading-[1.25] [text-shadow:rgba(0,139,245,0.4)_0px_0px_34px] group-hover:[text-shadow:rgba(0,139,245,0.8)_0px_0px_34px] transition-all">
          Connect Wallet
        </span>
      </button>
    </header>
  );
}
