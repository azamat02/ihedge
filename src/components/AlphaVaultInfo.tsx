export default function AlphaVaultInfo() {
  return (
    <section className="w-full my-[44px]">
      <div className="flex gap-[30px] items-start">
        {/* Left - Heading */}
        <h2 className="flex-1 font-['Poppins',_sans-serif] font-medium text-[#000a12] text-[80px] leading-[1.15]">
          A flagship fund for retail crypto investors
        </h2>

        {/* Right - Description and Button */}
        <div className="w-[735px] flex gap-[50px] items-center pt-[20px]">
          {/* Description */}
          <p className="flex-1 font-['Poppins',_sans-serif] text-[#5d6172] text-[20px] leading-[1.25]">
            Alpha Vault is our flagship fund designed for retail crypto investors, offering access to professional digital asset management strategies with a minimum entry barrier of just 100 USDT.
          </p>

          {/* Invest Now Button */}
          <button className="bg-[#008bf5] flex items-center justify-center gap-[15px] h-[79px] rounded-[20px] shadow-[0px_10px_54px_0px_rgba(0,139,245,0.5)] pl-[34px] pr-[5px] py-[5px] hover:bg-[#0074cc] transition-colors group shrink-0">
            <span className="font-['Poppins',_sans-serif] font-bold text-white text-[20px] leading-[1.25] whitespace-nowrap">
              Invest Now
            </span>
            <div className="bg-[#0074cc] p-[23px] rounded-[15px] group-hover:bg-[#005fa3] transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.2 10.49L13.23 8.52005L10.02 5.31005C9.33999 4.64005 8.17999 5.12005 8.17999 6.08005V12.31V17.92C8.17999 18.88 9.33999 19.36 10.02 18.68L15.2 13.5C16.03 12.68 16.03 11.32 15.2 10.49Z" fill="white"/>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
