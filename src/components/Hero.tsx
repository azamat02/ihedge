import heroImage from '../assets/hero.png';

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-[842px] rounded-[40px] overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center bottom, #008BF5 0%, #036DC0 25%, #074F8B 50%, #0A3156 75%, #0D1321 100%)'
      }}
    >
      <div className="relative w-full min-h-[842px] py-[89px] px-[80px] flex items-center justify-between">
        {/* Left Content */}
        <div className="flex flex-col gap-[50px] max-w-[980px] z-10">
          {/* Heading */}
          <h1
            className="font-['Poppins',_sans-serif] font-medium text-[80px] leading-[1.15]"
            style={{
              background: 'radial-gradient(ellipse at top left, rgba(255,255,255,1) 0%, rgba(255,255,255,0.7) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Invest. Earn. Withdraw.
            <br />
            Fully Transparent Crypto.
          </h1>

          {/* Bottom Section */}
          <div className="flex items-center gap-[33px]">
            {/* Subtext */}
            <p className="font-['Poppins',_sans-serif] text-white text-[32px] leading-[1.25] max-w-[400px]">
              We bring a human way to invest
            </p>

            {/* Get Started Button */}
            <button className="bg-[#000a12] border-[1.5px] border-transparent hover:border-[#008bf5] rounded-[20px] transition-all group flex items-center gap-[15px] pl-[34px] pr-[5px] py-[5px]">
              <span className="font-['Poppins',_sans-serif] font-bold text-[#47afff] text-[20px] leading-[1.25] [text-shadow:rgba(0,139,245,0.4)_0px_0px_34px] group-hover:[text-shadow:rgba(0,139,245,0.8)_0px_0px_34px] transition-all">
                Get Started
              </span>
              <div className="bg-[rgba(71,175,255,0.01)] rounded-[15px] p-[23px] shadow-[0px_0px_34px_0px_inset_rgba(71,175,255,0.49)] hover:shadow-[0px_0px_34px_0px_inset_rgba(71,175,255,0.7)] transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.2 10.49L13.23 8.52005L10.02 5.31005C9.33999 4.64005 8.17999 5.12005 8.17999 6.08005V12.31V17.92C8.17999 18.88 9.33999 19.36 10.02 18.68L15.2 13.5C16.03 12.68 16.03 11.32 15.2 10.49Z" fill="#47AFFF"/>
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="absolute right-0 bottom-0 w-[840px]">
          <img
            src={heroImage}
            alt="Hero"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
