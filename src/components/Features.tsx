import dashboardImage from '../assets/dashboard.png';

const features = [
  {
    title: "Our case is not a",
    description: "Our case is not as straightforward as it might seem: The current structure of the organiza"
  },
  {
    title: "Our case is not a",
    description: "Our case is not as straightforward as it might seem: The current structure of the organiza"
  },
  {
    title: "Our case is not a",
    description: "Our case is not as straightforward as it might seem: The current structure of the organiza"
  }
];

export default function Features() {
  return (
    <section className="w-full bg-white backdrop-blur-md rounded-[40px] overflow-hidden mt-[170px] my-[20px] p-[43px]">
      <div className="grid grid-cols-2 gap-[80px] items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-[70px] pl-[102px]">
          {/* Feature Items */}
          {features.map((feature, index) => (
            <div key={index} className="relative flex items-center gap-[20px]">
              {/* Dotted Line */}
              <div className="absolute left-[-145px] top-1/2 -translate-y-1/2 w-[125px] h-[6px]">
                <svg width="125" height="3" viewBox="0 0 125 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 1.5H125" stroke="url(#paint0_linear_6005_277)" strokeWidth="2" strokeDasharray="4 4"/>
                  <defs>
                    <linearGradient id="paint0_linear_6005_277" x1="0" y1="2" x2="125" y2="2" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#008BF5" stopOpacity="0"/>
                      <stop offset="0.542391" stopColor="#008BF5"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Icon */}
              <div className="bg-[#f3f5fa] p-[23px] rounded-[16px] shadow-[0px_0px_34px_0px_inset_rgba(255,255,255,0.49)] shrink-0">
                <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 5.34999V17.24C22 18.21 21.21 19.1 20.24 19.22L19.93 19.26C18.29 19.48 15.98 20.16 14.12 20.94C13.47 21.21 12.75 20.72 12.75 20.01V6.09999C12.75 5.72999 12.96 5.38999 13.29 5.20999C15.12 4.21999 17.89 3.33999 19.77 3.17999H19.83C21.03 3.17999 22 4.14999 22 5.34999Z" fill="#000A12"/>
                  <path d="M10.71 5.20999C8.87999 4.21999 6.10999 3.33999 4.22999 3.17999H4.15999C2.95999 3.17999 1.98999 4.14999 1.98999 5.34999V17.24C1.98999 18.21 2.77999 19.1 3.74999 19.22L4.05999 19.26C5.69999 19.48 8.00999 20.16 9.86999 20.94C10.52 21.21 11.24 20.72 11.24 20.01V6.09999C11.24 5.71999 11.04 5.38999 10.71 5.20999ZM4.99999 8.23999H7.24999C7.65999 8.23999 7.99999 8.57999 7.99999 8.98999C7.99999 9.40999 7.65999 9.73999 7.24999 9.73999H4.99999C4.58999 9.73999 4.24999 9.40999 4.24999 8.98999C4.24999 8.57999 4.58999 8.23999 4.99999 8.23999ZM7.99999 12.74H4.99999C4.58999 12.74 4.24999 12.41 4.24999 11.99C4.24999 11.58 4.58999 11.24 4.99999 11.24H7.99999C8.40999 11.24 8.74999 11.58 8.74999 11.99C8.74999 12.41 8.40999 12.74 7.99999 12.74Z" fill="#000A12"/>
                </svg>
              </div>

              {/* Text Content */}
              <div className="flex flex-col gap-[12px] flex-1">
                <h3 className="font-['Poppins',_sans-serif] font-medium text-[#000a12] text-[28px] leading-[1.25]">
                  {feature.title}
                </h3>
                <p className="font-['Poppins',_sans-serif] text-[#5d6172] text-[20px] leading-[1.25]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}

          {/* Dashboard Button */}
          <button className="bg-[#008bf5] flex items-center justify-center gap-[15px] h-[79px] rounded-[20px] shadow-[0px_10px_54px_0px_rgba(0,139,245,0.5)] pl-[34px] pr-[5px] py-[5px] hover:bg-[#0074cc] transition-colors group w-[239px]">
            <span className="font-['Poppins',_sans-serif] font-bold text-white text-[20px] leading-[1.25]">
              Dashboard
            </span>
            <div className="bg-[#0074cc] p-[23px] rounded-[15px] group-hover:bg-[#005fa3] transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.2 10.49L13.23 8.52005L10.02 5.31005C9.33999 4.64005 8.17999 5.12005 8.17999 6.08005V12.31V17.92C8.17999 18.88 9.33999 19.36 10.02 18.68L15.2 13.5C16.03 12.68 16.03 11.32 15.2 10.49Z" fill="white"/>
              </svg>
            </div>
          </button>
        </div>

        {/* Right Dashboard Image */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-[982px] rounded-[20px]">
            <img
              src={dashboardImage}
              alt="Dashboard"
              className="w-full h-auto object-cover rounded-[20px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
