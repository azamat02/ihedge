import yellowTree from '../assets/yellow_tree.png';
import bgYellow from '../assets/bg_yellow.png';

export default function FinalCTA() {
  return (
    <section className="w-full py-[80px]">
      <div className="relative rounded-[40px] overflow-hidden h-[828px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={bgYellow}
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Tree Image - centered at bottom */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[900px] h-auto">
          <img
            src={yellowTree}
            alt="Yellow tree"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center w-full h-full px-[80px] pt-[80px]">
          {/* Title */}
          <h2
            className="font-['Poppins',_sans-serif] font-medium text-[80px] leading-[1.15] text-center mb-20"
            style={{
              background: 'radial-gradient(ellipse at top left, rgba(255,255,255,1) 0%, rgba(255,255,255,0.7) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Invest. Earn. Withdraw.<br/>
            Fully Transparent Crypto.
          </h2>
          
          <div className="flex justify-between w-[1157px] pb-[60px]">
            {/* Left side - disclaimer text */}
            <p className="font-['Poppins',_sans-serif] text-[24px] leading-[1.25] text-white max-w-[300px]">
              All investments involve risks, including the possible loss of capital
            </p>

            {/* Right side - Button */}
            <button className="bg-[#110b02] border-[1.5px] border-transparent text-[#ed910f] rounded-[20px] h-[84px] pl-[34px] pr-[5px] pt-[5px] pb-[9px] font-['Poppins',_sans-serif] font-bold text-[20px] leading-[1.25] flex items-center gap-[15px] shadow-[0px_-6px_6px_0px_inset_rgba(237,145,15,0.21)] hover:border-[rgba(237,145,15,0.3)] transition-all">
              <span className="[text-shadow:rgba(237,145,15,0.4)_0px_0px_34px]">
                Invest Now
              </span>
              <div className="bg-[rgba(237,145,15,0.01)] rounded-[15px] p-[23px] w-[100px] h-[70px] flex items-center justify-center shadow-[0px_0px_34px_0px_inset_rgba(237,145,15,0.49)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.2 10.49L13.23 8.52005L10.02 5.31005C9.33999 4.64005 8.17999 5.12005 8.17999 6.08005V12.31V17.92C8.17999 18.88 9.33999 19.36 10.02 18.68L15.2 13.5C16.03 12.68 16.03 11.32 15.2 10.49Z" fill="#ed910f"/>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
