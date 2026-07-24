import svgPaths from "./svg-zhtwe0wq84";
import imgProphixHandyman from "./12a297a061485bfaaf5b05e36d90f75d74713f62.png";
import imgImage2 from "./847bd2c2ab7b108e74ee7480d8db711ec7022951.png";
import imgImage4 from "./233cc50c9d1b63a8beefbd2ba95feb105f9c84df.png";
import imgImage3 from "./c9b040a65d773fa24f50d9d29d58c35892af9a6b.png";
import imgImage5 from "./0914008f1241df50d5cd235edf64cb951bdf90a0.png";
import imgImage6 from "./f97c34bda6a6a4624db2f8609c839183edd6ac23.png";

function ProphixHandyman() {
  return (
    <div className="h-[36.69px] relative shrink-0 w-[34px]" data-name="Prophix Handyman">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgProphixHandyman} />
      </div>
    </div>
  );
}

function DivLogoText() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2.5px] items-start leading-[0] relative shrink-0 whitespace-nowrap" data-name="div.logo-text">
      <div className="flex flex-col font-['Sora:ExtraBold',sans-serif] font-extrabold justify-center relative shrink-0 text-[#0f1b2d] text-[19px]">
        <p className="leading-[19px]">Prophix</p>
      </div>
      <div className="flex flex-col font-['IBM_Plex_Mono:Medium',sans-serif] justify-center not-italic relative shrink-0 text-[#5c6b7a] text-[10px] tracking-[0.8px] uppercase">
        <p className="leading-[10px]">Handyman</p>
      </div>
    </div>
  );
}

function ALogo() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="a.logo">
      <ProphixHandyman />
      <DivLogoText />
    </div>
  );
}

function DivNavRight() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="div.nav-right">
      <div className="content-stretch flex items-center justify-center px-[17px] py-[10px] relative rounded-[8px] shrink-0" data-name="Component 3">
        <div aria-hidden className="absolute border border-[#0f1b2d] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[13.5px] text-center whitespace-nowrap">
          <p className="leading-[20.93px]">Sign in</p>
        </div>
      </div>
      <div className="bg-[#f12236] content-stretch flex items-center justify-center px-[17px] py-[10px] relative rounded-[8px] shrink-0" data-name="Component 3">
        <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[13.5px] text-center text-white whitespace-nowrap">
          <p className="leading-[20.93px]">Post a job</p>
        </div>
      </div>
    </div>
  );
}

function DivWrap() {
  return (
    <div className="h-[76px] relative shrink-0 w-[1353px]" data-name="div.wrap">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[68px] items-center px-[32px] relative size-full">
        <ALogo />
        <div className="content-stretch flex items-center pb-[9.47px] pt-[8px] px-[20px] relative rounded-[8px] shrink-0" data-name="Component 7">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.5px] whitespace-nowrap">
            <p className="leading-[22.48px]">All trades</p>
          </div>
        </div>
        <div className="bg-[#f1eee6] flex-[1_0_0] min-w-px relative rounded-[999px]" data-name="Component 7">
          <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[999px]" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pl-[29px] pr-[266.74px] py-[11px] relative size-full">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14px] whitespace-nowrap">
                <p className="leading-[21.7px]">Search electricians, plumbers, tilers…</p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[11px] pr-[6px] py-[9px] relative shrink-0" data-name="Component 7">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[13.5px] whitespace-nowrap">
            <p className="leading-[20.93px]">Lekki, Lagos</p>
          </div>
        </div>
        <DivNavRight />
      </div>
    </div>
  );
}

function MainNav() {
  return (
    <div className="bg-white shrink-0 sticky top-0 w-full" data-name="Main nav">
      <div aria-hidden className="absolute border-[#d8dee3] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end pb-px px-[36px] relative size-full">
          <DivWrap />
        </div>
      </div>
    </div>
  );
}

function DivEyebrow() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="div.eyebrow">
      <div className="[word-break:break-word] flex flex-col font-['IBM_Plex_Mono:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f12236] text-[12px] tracking-[0.72px] uppercase w-full">
        <p className="leading-[18.6px]">VERIFIED LICENCED TRUSTED</p>
      </div>
    </div>
  );
}

function H() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h1">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#100f0f] text-[56px] tracking-[-1.12px] w-full">
        <p>
          <span className="leading-[60.48px]">{`Technical repairs `}</span>
          <span className="leading-[60.48px] text-[#f12236]">done right.</span>
        </p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[17px] items-start relative shrink-0 w-full">
      <DivEyebrow />
      <H />
    </div>
  );
}

function PLead() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[460px] pt-[4.5px] relative shrink-0 w-full" data-name="p.lead">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[17.5px] text-[rgba(34,31,31,0.68)] w-[399px]">
        <p className="leading-[27.13px]">Find licensed electricians, plumbers, masons, tilers, and other skilled professionals—all background-checked, verified, and ready to get the job done right.</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[13px] items-start relative shrink-0 w-full">
      <Frame1 />
      <PLead />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <div className="bg-[#f12236] content-stretch flex h-[52px] items-center justify-center pl-[25px] pr-[33px] py-[14px] relative rounded-[8px] shrink-0" data-name="Component 3">
        <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#fffbfb] text-[15px] text-center whitespace-nowrap">
          <p className="leading-[23.25px]">Find a professional</p>
        </div>
      </div>
      <div className="content-stretch flex h-[52px] items-center justify-center px-[25px] py-[14px] relative rounded-[8px] shrink-0" data-name="Component 3">
        <div aria-hidden className="absolute border border-[rgba(88,82,82,0.4)] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#100f0f] text-[15px] text-center whitespace-nowrap">
          <p className="leading-[23.25px]">Become a professional</p>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[25px] items-start left-[82px] top-[35px] w-[507px]">
      <Frame2 />
      <Frame />
    </div>
  );
}

function Small() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="small">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[11px] tracking-[0.33px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">Trade</p>
      </div>
    </div>
  );
}

function Span() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14px] whitespace-nowrap">
        <p className="leading-[21.7px]">Electrician</p>
      </div>
    </div>
  );
}

function DivQmFieldLabel() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[72px]" data-name="div.qm-field-label">
      <Small />
      <Span />
    </div>
  );
}

function UiwDown() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="uiw:down">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="uiw:down">
          <path d={svgPaths.p2ad20b00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex gap-[32px] h-[62.73px] items-center pb-[12px] pl-[26px] pr-[83.75px] pt-[11px] relative shrink-0 w-[206px]" data-name="Component 5">
      <div aria-hidden className="absolute border-[rgba(0,0,0,0.2)] border-r border-solid inset-0 pointer-events-none" />
      <DivQmFieldLabel />
      <UiwDown />
    </div>
  );
}

function Small1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="small">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[11px] tracking-[0.33px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">Location</p>
      </div>
    </div>
  );
}

function Span1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14px] whitespace-nowrap">
        <p className="leading-[21.7px]">Lekki, Lagos</p>
      </div>
    </div>
  );
}

function DivQmFieldLabel1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[85px]" data-name="div.qm-field-label">
      <Small1 />
      <Span1 />
    </div>
  );
}

function UiwDown1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="uiw:down">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="uiw:down">
          <path d={svgPaths.p2ad20b00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex gap-[32px] h-[62.73px] items-center pb-[12px] pl-[26px] pr-[70.56px] pt-[11px] relative shrink-0 w-[206px]" data-name="Component 5">
      <div aria-hidden className="absolute border-[rgba(0,0,0,0.2)] border-r border-solid inset-0 pointer-events-none" />
      <DivQmFieldLabel1 />
      <UiwDown1 />
    </div>
  );
}

function Small2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="small">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[11px] tracking-[0.33px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">When</p>
      </div>
    </div>
  );
}

function Span2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14px] whitespace-nowrap">
        <p className="leading-[21.7px]">As soon as possible</p>
      </div>
    </div>
  );
}

function DivQmFieldLabel2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[135px]" data-name="div.qm-field-label">
      <Small2 />
      <Span2 />
    </div>
  );
}

function UiwDown2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="uiw:down">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="uiw:down">
          <path d={svgPaths.p2ad20b00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex gap-[12px] h-[62.73px] items-center pb-[12px] pl-[26px] pr-[20.62px] pt-[11px] relative rounded-[12px] shrink-0 w-[206px]" data-name="Component 5">
      <DivQmFieldLabel2 />
      <UiwDown2 />
    </div>
  );
}

function IconoirSearch() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="iconoir:search">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="iconoir:search">
          <path d={svgPaths.p2430ab80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[#f12236] content-stretch flex gap-[16px] h-[62.73px] items-center justify-center pl-[50.64px] pr-[58.64px] py-px relative rounded-[12px] shrink-0 w-[206px]" data-name="Component 3">
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[15px] text-center text-white whitespace-nowrap">
        <p className="leading-[23.25px]">Find pros</p>
      </div>
      <IconoirSearch />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_24px_25px_rgba(15,27,45,0.35)] flex gap-[9px] items-center left-[78px] p-[10px] rounded-[24px] top-[442px]">
      <Component1 />
      <Component2 />
      <Component3 />
      <Component />
    </div>
  );
}

function B() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]" data-name="b">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#100f0f] text-[24px] whitespace-nowrap">
        <p className="leading-[37.2px]">12,400+</p>
      </div>
    </div>
  );
}

function DivHeroStat() {
  return (
    <div className="relative self-stretch shrink-0 w-[132.06px]" data-name="div.hero-stat">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <B />
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-0 not-italic text-[13px] text-[rgba(41,38,38,0.55)] top-[50.19px] w-[132.103px]">
          <p className="leading-[20.15px]">verified professionals</p>
        </div>
      </div>
    </div>
  );
}

function DivHeroStat1() {
  return (
    <div className="relative self-stretch shrink-0 w-[106.97px]" data-name="div.hero-stat">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid leading-[0] relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center left-0 text-[#100f0f] text-[24px] top-[18px] w-[107.167px]">
          <p className="leading-[37.2px]">38,000+</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center left-0 not-italic text-[13px] text-[rgba(41,38,38,0.55)] top-[50.19px] w-[95.143px]">
          <p className="leading-[20.15px]">jobs completed</p>
        </div>
      </div>
    </div>
  );
}

function B1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]" data-name="b">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#100f0f] text-[24px] whitespace-nowrap">
        <p className="leading-[37.2px]">22 min</p>
      </div>
    </div>
  );
}

function DivHeroStat2() {
  return (
    <div className="relative self-stretch shrink-0 w-[137.77px]" data-name="div.hero-stat">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <B1 />
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-0 not-italic text-[13px] text-[rgba(41,38,38,0.55)] top-[50.19px] w-[138.107px]">
          <p className="leading-[20.15px]">average first response</p>
        </div>
      </div>
    </div>
  );
}

function DivHeroStats() {
  return (
    <div className="absolute content-stretch flex gap-[36px] h-[88.98px] items-start left-[88px] pt-[26px] right-[764px] top-[571px]" data-name="div.hero-stats">
      <DivHeroStat />
      <DivHeroStat1 />
      <DivHeroStat2 />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="h-[695px] overflow-clip relative shrink-0 w-full" data-name="hero section">
      <div className="absolute h-[525px] left-[653px] top-0 w-[787px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <Frame3 />
      <Frame4 />
      <DivHeroStats />
    </div>
  );
}

function DivWrap1() {
  return (
    <div className="h-[65.92px] relative shrink-0 w-[1443px]" data-name="div.wrap">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-[0px_110.2px] items-start justify-center px-[32px] py-[22px] relative size-full">
        <div className="relative self-stretch shrink-0" data-name="Component 7">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pb-[0.92px] pl-[10px] relative size-full">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[13.5px] whitespace-nowrap">
                <p className="leading-[20.93px]">{`Licensed & certified`}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0" data-name="Component 7">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pb-[0.92px] pl-[10px] relative size-full">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[13.5px] whitespace-nowrap">
                <p className="leading-[20.93px]">Background-checked</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0" data-name="Component 7">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pb-[0.92px] pl-[10px] relative size-full">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[13.5px] whitespace-nowrap">
                <p className="leading-[20.93px]">Secure in-app payment</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0" data-name="Component 7">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pb-[0.92px] pl-[10px] relative size-full">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[13.5px] whitespace-nowrap">
                <p className="leading-[20.93px]">Dispute support</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0" data-name="Component 7">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pb-[0.92px] pl-[10px] relative size-full">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[13.5px] whitespace-nowrap">
                <p className="leading-[20.93px]">Rated by real customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrustStrip() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-px relative shrink-0 w-full" data-name="Trust strip">
      <div aria-hidden className="absolute border-[#d8dee3] border-b border-solid inset-0 pointer-events-none" />
      <DivWrap1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <HeroSection />
      <TrustStrip />
    </div>
  );
}

function H1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[30.774px] whitespace-nowrap">
        <p className="leading-[35.39px]">Browse by trade</p>
      </div>
    </div>
  );
}

function P() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[492.3870849609375px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[15.387px] whitespace-nowrap">
        <p className="leading-[23.85px] mb-0">Every category on Prophix is a licensed technical trade — no</p>
        <p className="leading-[23.85px]">personal-care or general gig work.</p>
      </div>
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex flex-col gap-[8.206px] items-start min-w-[492.3870849609375px] relative shrink-0 w-[492.387px]" data-name="div">
      <H1 />
      <P />
    </div>
  );
}

function DivSectionHead() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="div.section-head">
      <Div />
      <div className="content-stretch flex items-center pr-[6.155px] relative shrink-0" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f12236] text-[14.36px] whitespace-nowrap">
          <p className="leading-[22.26px]">View all trades</p>
        </div>
      </div>
    </div>
  );
}

function DivCatIcon() {
  return <div className="bg-[#f1eee6] relative rounded-[14px] shrink-0 size-[53.342px]" data-name="div.cat-icon" />;
}

function B2() {
  return (
    <div className="relative shrink-0 w-full" data-name="b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.129px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.87px] text-center whitespace-nowrap">
          <p className="leading-[23.06px]">Electrical</p>
        </div>
      </div>
    </div>
  );
}

function DivCatIcon1() {
  return <div className="bg-[#f1eee6] relative rounded-[14px] shrink-0 size-[53.342px]" data-name="div.cat-icon" />;
}

function B3() {
  return (
    <div className="relative shrink-0 w-full" data-name="b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.129px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.87px] text-center whitespace-nowrap">
          <p className="leading-[23.06px]">Plumbing</p>
        </div>
      </div>
    </div>
  );
}

function DivCatIcon2() {
  return <div className="bg-[#f1eee6] relative rounded-[14px] shrink-0 size-[53.342px]" data-name="div.cat-icon" />;
}

function B4() {
  return (
    <div className="relative shrink-0 w-full" data-name="b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.129px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.87px] text-center whitespace-nowrap">
          <p className="leading-[23.06px]">Masonry</p>
        </div>
      </div>
    </div>
  );
}

function DivCatIcon3() {
  return <div className="bg-[#f1eee6] relative rounded-[14px] shrink-0 size-[53.342px]" data-name="div.cat-icon" />;
}

function B5() {
  return (
    <div className="relative shrink-0 w-full" data-name="b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.129px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.87px] text-center whitespace-nowrap">
          <p className="leading-[23.06px]">Tiling</p>
        </div>
      </div>
    </div>
  );
}

function DivCatIcon4() {
  return <div className="bg-[#f1eee6] relative rounded-[14px] shrink-0 size-[53.342px]" data-name="div.cat-icon" />;
}

function B6() {
  return (
    <div className="relative shrink-0 w-full" data-name="b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.129px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.87px] text-center whitespace-nowrap">
          <p className="leading-[23.06px]">Construction</p>
        </div>
      </div>
    </div>
  );
}

function DivCatIcon5() {
  return <div className="bg-[#f1eee6] relative rounded-[14px] shrink-0 size-[53.342px]" data-name="div.cat-icon" />;
}

function B7() {
  return (
    <div className="relative shrink-0 w-full" data-name="b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.129px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.87px] text-center whitespace-nowrap">
          <p className="leading-[23.06px]">General repairs</p>
        </div>
      </div>
    </div>
  );
}

function DivCatGrid() {
  return (
    <div className="content-stretch flex gap-[16.413px] items-start justify-center relative shrink-0 w-full" data-name="div.cat-grid">
      <div className="bg-white content-stretch flex flex-col gap-[8.206px] items-center pb-[27.502px] pt-[25.645px] px-[19.491px] relative rounded-[14px] shrink-0 w-[187.374px]" data-name="Component 2">
        <div aria-hidden className="absolute border-[#d8dee3] border-[1.026px] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <DivCatIcon />
        <B2 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.31px] text-center whitespace-nowrap">
          <p className="leading-[19.08px]">2,340 pros</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[8.206px] items-center pb-[27.502px] pt-[25.645px] px-[19.491px] relative rounded-[14px] shrink-0 w-[187.384px]" data-name="Component 2">
        <div aria-hidden className="absolute border-[#d8dee3] border-[1.026px] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <DivCatIcon1 />
        <B3 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.31px] text-center whitespace-nowrap">
          <p className="leading-[19.08px]">1,980 pros</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[8.206px] items-center pb-[27.502px] pt-[25.645px] px-[19.491px] relative rounded-[14px] shrink-0 w-[187.384px]" data-name="Component 2">
        <div aria-hidden className="absolute border-[#d8dee3] border-[1.026px] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <DivCatIcon2 />
        <B4 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.31px] text-center whitespace-nowrap">
          <p className="leading-[19.08px]">1,110 pros</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[8.206px] items-center pb-[27.502px] pt-[25.645px] px-[19.491px] relative rounded-[14px] shrink-0 w-[187.374px]" data-name="Component 2">
        <div aria-hidden className="absolute border-[#d8dee3] border-[1.026px] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <DivCatIcon3 />
        <B5 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.31px] text-center whitespace-nowrap">
          <p className="leading-[19.08px]">1,460 pros</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[8.206px] items-center pb-[27.502px] pt-[25.645px] px-[19.491px] relative rounded-[14px] shrink-0 w-[187.384px]" data-name="Component 2">
        <div aria-hidden className="absolute border-[#d8dee3] border-[1.026px] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <DivCatIcon4 />
        <B6 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.31px] text-center whitespace-nowrap">
          <p className="leading-[19.08px]">870 pros</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[8.206px] items-center pb-[27.502px] pt-[25.645px] px-[19.491px] relative rounded-[14px] shrink-0 w-[187.384px]" data-name="Component 2">
        <div aria-hidden className="absolute border-[#d8dee3] border-[1.026px] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <DivCatIcon5 />
        <B7 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.31px] text-center whitespace-nowrap">
          <p className="leading-[19.08px]">2,010 pros</p>
        </div>
      </div>
    </div>
  );
}

function BrowseByTrade() {
  return (
    <div className="content-stretch flex flex-col gap-[41.032px] items-start max-w-[1272px] relative shrink-0 w-full" data-name="Browse by trade">
      <DivSectionHead />
      <DivCatGrid />
    </div>
  );
}

function H2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[32.453px] whitespace-nowrap">
        <p className="leading-[37.321px]">Top-rated pros near you</p>
      </div>
    </div>
  );
}

function P1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[519.2546997070312px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[16.227px] whitespace-nowrap">
        <p className="leading-[25.151px] mb-0">Verified professionals with strong track records in Lagos and</p>
        <p className="leading-[25.151px]">nearby areas.</p>
      </div>
    </div>
  );
}

function Div1() {
  return (
    <div className="content-stretch flex flex-col gap-[8.654px] items-start min-w-[519.2546997070312px] relative shrink-0 w-[519.255px]" data-name="div">
      <H2 />
      <P1 />
    </div>
  );
}

function DivSectionHead1() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="div.section-head">
      <Div1 />
      <div className="content-stretch flex items-center pr-[6.491px] relative shrink-0" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f12236] text-[15.14px] whitespace-nowrap">
          <p className="leading-[23.475px]">View all pros</p>
        </div>
      </div>
    </div>
  );
}

function DivProPhoto() {
  return (
    <div className="relative shrink-0 w-full z-[2]" style={{ backgroundImage: "linear-gradient(140.093deg, rgb(220, 227, 234) 0%, rgb(185, 196, 207) 100%)" }} data-name="div.pro-photo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
        <div className="h-[224px] relative shrink-0 w-[300px]" data-name="image 4">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
        </div>
        <div className="absolute bg-white content-stretch flex items-center pl-[11.9px] pr-[10.818px] py-[4.327px] right-[12.07px] rounded-[999px] top-[12.98px]" data-name="Component 7">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1c8a5e] text-[12.44px] whitespace-nowrap">
            <p className="leading-[19.288px]">Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivTrade() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.638px] relative shrink-0 w-full" data-name="div.trade">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f12236] text-[12.981px] tracking-[0.3894px] uppercase w-full">
        <p className="leading-[20.121px]">Electrician</p>
      </div>
    </div>
  );
}

function H3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.049px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[17.849px] w-full">
        <p className="leading-[20.532px]">Chidi Okonkwo</p>
      </div>
    </div>
  );
}

function SpanStars() {
  return (
    <div className="content-stretch flex items-center pl-[3.245px] relative shrink-0" data-name="span.stars">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">4.9</p>
      </div>
    </div>
  );
}

function Span3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">184 jobs</p>
      </div>
    </div>
  );
}

function DivProMeta() {
  return (
    <div className="content-stretch flex gap-[6.491px] items-center pt-[2.694px] relative shrink-0 w-full" data-name="div.pro-meta">
      <SpanStars />
      <div className="bg-[#d8dee3] relative rounded-[1.623px] shrink-0 size-[3.245px]" data-name="span.dot" />
      <Span3 />
    </div>
  );
}

function DivProCta() {
  return (
    <div className="content-stretch flex gap-[8.654px] h-[54.226px] items-start justify-center pt-[11.521px] relative shrink-0 w-full" data-name="div.pro-cta">
      <div className="flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[#0f1b2d] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[14.06px] text-center whitespace-nowrap">
              <p className="leading-[21.798px]">Profile</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f12236] flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[1.082px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14.06px] text-center text-white whitespace-nowrap">
              <p className="leading-[21.798px]">Request</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivProBody() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="div.pro-body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.245px] items-start pb-[21.625px] pt-[16.227px] px-[19.472px] relative size-full">
        <DivTrade />
        <H3 />
        <DivProMeta />
        <DivProCta />
      </div>
    </div>
  );
}

function Component4() {
  return (
    <div className="bg-white relative rounded-[15.145px] shrink-0 w-[301.817px]" data-name="Component 6">
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-[1.082px] relative rounded-[inherit] size-full">
        <DivProPhoto />
        <DivProBody />
      </div>
      <div aria-hidden className="absolute border-[#d8dee3] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[15.145px]" />
    </div>
  );
}

function DivProPhoto1() {
  return (
    <div className="relative shrink-0 w-full z-[2]" style={{ backgroundImage: "linear-gradient(140.093deg, rgb(220, 227, 234) 0%, rgb(185, 196, 207) 100%)" }} data-name="div.pro-photo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
        <div className="h-[224px] relative shrink-0 w-[300px]" data-name="image 3">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
        </div>
        <div className="absolute bg-white content-stretch flex items-center pl-[11.9px] pr-[10.818px] py-[4.327px] right-[12.07px] rounded-[999px] top-[12.98px]" data-name="Component 7">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1c8a5e] text-[12.44px] whitespace-nowrap">
            <p className="leading-[19.288px]">Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivTrade1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.638px] relative shrink-0 w-full" data-name="div.trade">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f12236] text-[12.981px] tracking-[0.3894px] uppercase w-full">
        <p className="leading-[20.121px]">Plumber</p>
      </div>
    </div>
  );
}

function H4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.049px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[17.849px] w-full">
        <p className="leading-[20.532px]">Amaka Eze</p>
      </div>
    </div>
  );
}

function SpanStars1() {
  return (
    <div className="content-stretch flex items-center pl-[3.245px] relative shrink-0" data-name="span.stars">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">4.8</p>
      </div>
    </div>
  );
}

function Span4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">142 jobs</p>
      </div>
    </div>
  );
}

function DivProMeta1() {
  return (
    <div className="content-stretch flex gap-[6.491px] items-center pt-[2.694px] relative shrink-0 w-full" data-name="div.pro-meta">
      <SpanStars1 />
      <div className="bg-[#d8dee3] relative rounded-[1.623px] shrink-0 size-[3.245px]" data-name="span.dot" />
      <Span4 />
    </div>
  );
}

function DivProCta1() {
  return (
    <div className="content-stretch flex gap-[8.654px] h-[54.226px] items-start justify-center pt-[11.521px] relative shrink-0 w-full" data-name="div.pro-cta">
      <div className="flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[#0f1b2d] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[14.06px] text-center whitespace-nowrap">
              <p className="leading-[21.798px]">Profile</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f12236] flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[1.082px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14.06px] text-center text-white whitespace-nowrap">
              <p className="leading-[21.798px]">Request</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivProBody1() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="div.pro-body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.245px] items-start pb-[21.625px] pt-[16.227px] px-[19.472px] relative size-full">
        <DivTrade1 />
        <H4 />
        <DivProMeta1 />
        <DivProCta1 />
      </div>
    </div>
  );
}

function Component5() {
  return (
    <div className="bg-white relative rounded-[15.145px] shrink-0 w-[301.817px]" data-name="Component 6">
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-[1.082px] relative rounded-[inherit] size-full">
        <DivProPhoto1 />
        <DivProBody1 />
      </div>
      <div aria-hidden className="absolute border-[#d8dee3] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[15.145px]" />
    </div>
  );
}

function DivProPhoto2() {
  return (
    <div className="relative shrink-0 w-full z-[2]" style={{ backgroundImage: "linear-gradient(140.093deg, rgb(220, 227, 234) 0%, rgb(185, 196, 207) 100%)" }} data-name="div.pro-photo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
        <div className="h-[224px] relative shrink-0 w-[300px]" data-name="image 5">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
        </div>
        <div className="absolute bg-white content-stretch flex items-center pl-[11.9px] pr-[10.818px] py-[4.327px] right-[12.07px] rounded-[999px] top-[12.98px]" data-name="Component 7">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1c8a5e] text-[12.44px] whitespace-nowrap">
            <p className="leading-[19.288px]">Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivTrade2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.638px] relative shrink-0 w-full" data-name="div.trade">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f12236] text-[12.981px] tracking-[0.3894px] uppercase w-full">
        <p className="leading-[20.121px]">Tiler</p>
      </div>
    </div>
  );
}

function H5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.049px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[17.849px] w-full">
        <p className="leading-[20.532px]">Bashir Musa</p>
      </div>
    </div>
  );
}

function SpanStars2() {
  return (
    <div className="content-stretch flex items-center pl-[3.245px] relative shrink-0" data-name="span.stars">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">4.9</p>
      </div>
    </div>
  );
}

function Span5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">96 jobs</p>
      </div>
    </div>
  );
}

function DivProMeta2() {
  return (
    <div className="content-stretch flex gap-[6.491px] items-center pt-[2.694px] relative shrink-0 w-full" data-name="div.pro-meta">
      <SpanStars2 />
      <div className="bg-[#d8dee3] relative rounded-[1.623px] shrink-0 size-[3.245px]" data-name="span.dot" />
      <Span5 />
    </div>
  );
}

function DivProCta2() {
  return (
    <div className="content-stretch flex gap-[8.654px] h-[54.226px] items-start justify-center pt-[11.521px] relative shrink-0 w-full" data-name="div.pro-cta">
      <div className="flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[#0f1b2d] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[14.06px] text-center whitespace-nowrap">
              <p className="leading-[21.798px]">Profile</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f12236] flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[1.082px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14.06px] text-center text-white whitespace-nowrap">
              <p className="leading-[21.798px]">Request</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivProBody2() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="div.pro-body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.245px] items-start pb-[21.625px] pt-[16.227px] px-[19.472px] relative size-full">
        <DivTrade2 />
        <H5 />
        <DivProMeta2 />
        <DivProCta2 />
      </div>
    </div>
  );
}

function Component6() {
  return (
    <div className="bg-white relative rounded-[15.145px] shrink-0 w-[301.817px]" data-name="Component 6">
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-[1.082px] relative rounded-[inherit] size-full">
        <DivProPhoto2 />
        <DivProBody2 />
      </div>
      <div aria-hidden className="absolute border-[#d8dee3] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[15.145px]" />
    </div>
  );
}

function DivProPhoto3() {
  return (
    <div className="relative shrink-0 w-full z-[2]" style={{ backgroundImage: "linear-gradient(140.093deg, rgb(220, 227, 234) 0%, rgb(185, 196, 207) 100%)" }} data-name="div.pro-photo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
        <div className="h-[224px] relative shrink-0 w-[300px]" data-name="image 6">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[159.36%] left-0 max-w-none top-0 w-full" src={imgImage6} />
          </div>
        </div>
        <div className="absolute bg-white content-stretch flex items-center pl-[11.9px] pr-[10.818px] py-[4.327px] right-[12.07px] rounded-[999px] top-[12.98px]" data-name="Component 7">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1c8a5e] text-[12.44px] whitespace-nowrap">
            <p className="leading-[19.288px]">Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivTrade3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.638px] relative shrink-0 w-full" data-name="div.trade">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f12236] text-[12.981px] tracking-[0.3894px] uppercase w-full">
        <p className="leading-[20.121px]">SOLAR INSTALLER</p>
      </div>
    </div>
  );
}

function H6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.049px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[17.849px] w-full">
        <p className="leading-[20.532px]">Tunde Bakare</p>
      </div>
    </div>
  );
}

function SpanStars3() {
  return (
    <div className="content-stretch flex items-center pl-[3.245px] relative shrink-0" data-name="span.stars">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">4.7</p>
      </div>
    </div>
  );
}

function Span6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14.063px] whitespace-nowrap">
        <p className="leading-[21.798px]">121 jobs</p>
      </div>
    </div>
  );
}

function DivProMeta3() {
  return (
    <div className="content-stretch flex gap-[6.491px] items-center pt-[2.694px] relative shrink-0 w-full" data-name="div.pro-meta">
      <SpanStars3 />
      <div className="bg-[#d8dee3] relative rounded-[1.623px] shrink-0 size-[3.245px]" data-name="span.dot" />
      <Span6 />
    </div>
  );
}

function DivProCta3() {
  return (
    <div className="content-stretch flex gap-[8.654px] h-[54.226px] items-start justify-center pt-[11.521px] relative shrink-0 w-full" data-name="div.pro-cta">
      <div className="flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[#0f1b2d] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[14.06px] text-center whitespace-nowrap">
              <p className="leading-[21.798px]">Profile</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f12236] flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Component 3">
        <div aria-hidden className="absolute border-[1.082px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[10.969px] pt-[9.736px] px-[14.063px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14.06px] text-center text-white whitespace-nowrap">
              <p className="leading-[21.798px]">Request</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivProBody3() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="div.pro-body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.245px] items-start pb-[21.625px] pt-[16.227px] px-[19.472px] relative size-full">
        <DivTrade3 />
        <H6 />
        <DivProMeta3 />
        <DivProCta3 />
      </div>
    </div>
  );
}

function Component7() {
  return (
    <div className="bg-white relative rounded-[15.145px] shrink-0 w-[301.817px]" data-name="Component 6">
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-[1.082px] relative rounded-[inherit] size-full">
        <DivProPhoto3 />
        <DivProBody3 />
      </div>
      <div aria-hidden className="absolute border-[#d8dee3] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[15.145px]" />
    </div>
  );
}

function DivProRow() {
  return (
    <div className="content-stretch flex gap-[21.636px] items-start justify-center relative shrink-0" data-name="div.pro-row">
      <Component4 />
      <Component5 />
      <Component6 />
      <Component7 />
    </div>
  );
}

function TopRatedPros() {
  return (
    <div className="content-stretch flex flex-col gap-[43.271px] items-start relative shrink-0 w-full" data-name="Top rated pros">
      <DivSectionHead1 />
      <DivProRow />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start relative shrink-0 w-[1272.174px]">
      <BrowseByTrade />
      <TopRatedPros />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[106px] items-center relative shrink-0 w-full">
      <Frame8 />
      <Frame9 />
    </div>
  );
}

function H7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[30.605px] whitespace-nowrap">
        <p className="leading-[35.196px]">How Prophix works</p>
      </div>
    </div>
  );
}

function P2() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[489.6773986816406px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[15.302px] whitespace-nowrap">
        <p className="leading-[23.719px]">Three steps from a broken switchboard to a verified pro on site.</p>
      </div>
    </div>
  );
}

function Div2() {
  return (
    <div className="content-stretch flex flex-col gap-[8.161px] items-start relative shrink-0 w-[460px]" data-name="div">
      <H7 />
      <P2 />
    </div>
  );
}

function DivSectionHead2() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full" data-name="div.section-head">
      <Div2 />
    </div>
  );
}

function SpanHowNum() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="span.how-num">
      <div className="[word-break:break-word] flex flex-col font-['Sora:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[42.847px] text-[transparent] w-full">
        <p className="leading-[42.847px]">01</p>
      </div>
    </div>
  );
}

function H8() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.857px] relative shrink-0 w-full" data-name="h3">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[19.383px] w-full">
        <p className="leading-[22.291px]">Post your job or browse pros</p>
      </div>
    </div>
  );
}

function P3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.719px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14.792px] w-full">
        <p className="leading-[22.933px] mb-0">Describe the work and get quotes, or search and hire</p>
        <p className="leading-[22.933px]">a verified pro directly — your choice.</p>
      </div>
    </div>
  );
}

function DivHowCard() {
  return (
    <div className="content-stretch flex flex-col gap-[9.181px] items-start pt-[8.161px] relative shrink-0 w-[380.857px]" data-name="div.how-card">
      <SpanHowNum />
      <H8 />
      <P3 />
    </div>
  );
}

function SpanHowNum1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="span.how-num">
      <div className="[word-break:break-word] flex flex-col font-['Sora:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[42.847px] text-[transparent] w-full">
        <p className="leading-[42.847px]">02</p>
      </div>
    </div>
  );
}

function H9() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.857px] relative shrink-0 w-full" data-name="h3">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[19.383px] w-full">
        <p className="leading-[22.291px]">Compare, chat, confirm</p>
      </div>
    </div>
  );
}

function P4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.719px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14.792px] w-full">
        <p className="leading-[22.933px] mb-0">Review licenses, ratings and past work, message pros</p>
        <p className="leading-[22.933px]">directly, then confirm your preferred hire.</p>
      </div>
    </div>
  );
}

function DivHowCard1() {
  return (
    <div className="content-stretch flex flex-col gap-[9.181px] items-start pt-[8.161px] relative shrink-0 w-[380.857px]" data-name="div.how-card">
      <SpanHowNum1 />
      <H9 />
      <P4 />
    </div>
  );
}

function SpanHowNum2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="span.how-num">
      <div className="[word-break:break-word] flex flex-col font-['Sora:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[42.847px] text-[transparent] w-full">
        <p className="leading-[42.847px]">03</p>
      </div>
    </div>
  );
}

function H10() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.857px] relative shrink-0 w-full" data-name="h3">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[19.383px] w-full">
        <p className="leading-[22.291px]">Job done, payment secured</p>
      </div>
    </div>
  );
}

function P5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.719px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[14.792px] w-full">
        <p className="leading-[22.933px] mb-0">Pay securely in-app once the work is confirmed</p>
        <p className="leading-[22.933px]">complete, and leave a review for other users.</p>
      </div>
    </div>
  );
}

function DivHowCard2() {
  return (
    <div className="content-stretch flex flex-col gap-[9.181px] items-start pt-[8.161px] relative shrink-0 w-[380.867px]" data-name="div.how-card">
      <SpanHowNum2 />
      <H10 />
      <P5 />
    </div>
  );
}

function DivHowGrid() {
  return (
    <div className="content-stretch flex gap-[28.565px] items-start justify-center relative shrink-0 w-full" data-name="div.how-grid">
      <DivHowCard />
      <DivHowCard1 />
      <DivHowCard2 />
    </div>
  );
}

function DivWrap2() {
  return (
    <div className="content-stretch flex flex-col gap-[40.806px] items-start max-w-[1265px] relative shrink-0 w-full" data-name="div.wrap">
      <DivSectionHead2 />
      <DivHowGrid />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#f1eee6] h-[396px] relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[53px] pl-[87px] pr-[92px] pt-[94px] relative size-full">
          <DivWrap2 />
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[160px] items-start relative shrink-0 w-full">
      <Frame10 />
      <Frame6 />
    </div>
  );
}

function DivEyebrow1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="div.eyebrow">
      <div className="[word-break:break-word] flex flex-col font-['IBM_Plex_Mono:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[0.72px] uppercase w-full">
        <p className="leading-[18.6px]">Post a job</p>
      </div>
    </div>
  );
}

function H11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[30px] text-white w-full">
        <p className="leading-[34.5px] mb-0">Not sure who to hire? Let pros</p>
        <p className="leading-[34.5px]">come to you.</p>
      </div>
    </div>
  );
}

function P6() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[420px] pt-[1.015px] relative shrink-0 w-[420px]" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[15.5px] text-[rgba(255,255,255,0.68)] whitespace-nowrap">
        <p className="leading-[24px] mb-0">Describe your job once and receive quotes from multiple</p>
        <p className="leading-[24px] mb-0">verified pros in your trade — compare price, rating and</p>
        <p className="leading-[24px]">availability before you choose.</p>
      </div>
    </div>
  );
}

function Li() {
  return (
    <div className="relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start pl-[10px] pr-[280.14px] relative size-full">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[14px] text-[rgba(255,255,255,0.85)]">
          <p className="leading-[21.7px]">Free to post, no obligation to hire</p>
        </div>
      </div>
    </div>
  );
}

function Li1() {
  return (
    <div className="relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start pl-[10px] pr-[291.27px] relative size-full">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[14px] text-[rgba(255,255,255,0.85)]">
          <p className="leading-[21.7px]">Quotes from licensed pros only</p>
        </div>
      </div>
    </div>
  );
}

function Li2() {
  return (
    <div className="relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start pl-[10px] pr-[255.83px] relative size-full">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[14px] text-[rgba(255,255,255,0.85)]">
          <p className="leading-[21.7px]">Average first response in 22 minutes</p>
        </div>
      </div>
    </div>
  );
}

function UlSpotlightList() {
  return (
    <div className="content-stretch flex flex-col gap-[11.5px] items-start pb-[18px] pt-[14px] relative shrink-0 w-full" data-name="ul.spotlight-list">
      <Li />
      <Li1 />
      <Li2 />
    </div>
  );
}

function DivSpotlightCopy() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="div.spotlight-copy">
      <div className="content-stretch flex flex-col gap-[14px] items-start pb-[64px] pt-[63px] px-[56px] relative size-full">
        <DivEyebrow1 />
        <H11 />
        <P6 />
        <UlSpotlightList />
        <div className="bg-[#f12236] content-stretch flex items-center justify-center pb-[13.75px] pl-[25px] pr-[33px] pt-[13.5px] relative rounded-[8px] shrink-0" data-name="Component 3">
          <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[15px] text-center text-white whitespace-nowrap">
            <p className="leading-[23.25px]">Post your job</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.5px] w-full">
        <p className="leading-[19.38px]">What trade do you need?</p>
      </div>
    </div>
  );
}

function SpanChip() {
  return (
    <div className="bg-[#f12236] relative rounded-[999px] self-stretch shrink-0" data-name="span.chip">
      <div className="content-stretch flex flex-col items-start px-[12px] py-[6px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[12.5px] text-white whitespace-nowrap">
          <p className="leading-[19.38px]">Electrical</p>
        </div>
      </div>
    </div>
  );
}

function SpanChip1() {
  return (
    <div className="bg-[#f1eee6] relative rounded-[999px] self-stretch shrink-0" data-name="span.chip">
      <div className="content-stretch flex flex-col items-start px-[12px] py-[6px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[12.5px] whitespace-nowrap">
          <p className="leading-[19.38px]">Plumbing</p>
        </div>
      </div>
    </div>
  );
}

function SpanChip2() {
  return (
    <div className="bg-[#f1eee6] relative rounded-[999px] self-stretch shrink-0" data-name="span.chip">
      <div className="content-stretch flex flex-col items-start px-[12px] py-[6px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[12.5px] whitespace-nowrap">
          <p className="leading-[19.38px]">Tiling</p>
        </div>
      </div>
    </div>
  );
}

function SpanChip3() {
  return (
    <div className="bg-[#f1eee6] relative rounded-[999px] self-stretch shrink-0" data-name="span.chip">
      <div className="content-stretch flex flex-col items-start px-[12px] py-[6px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[12.5px] whitespace-nowrap">
          <p className="leading-[19.38px]">Masonry</p>
        </div>
      </div>
    </div>
  );
}

function DivChipRow() {
  return (
    <div className="content-stretch flex flex-wrap gap-[0px_8px] h-[32px] items-start relative shrink-0 w-full" data-name="div.chip-row">
      <SpanChip />
      <SpanChip1 />
      <SpanChip2 />
      <SpanChip3 />
    </div>
  );
}

function DivField() {
  return (
    <div className="content-stretch flex flex-col gap-[5.99px] items-start relative shrink-0 w-full" data-name="div.field">
      <Label />
      <DivChipRow />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.5px] w-full">
        <p className="leading-[19.38px]">Describe the job</p>
      </div>
    </div>
  );
}

function DivField1() {
  return (
    <div className="content-stretch flex flex-col gap-[5.99px] items-start relative shrink-0 w-full" data-name="div.field">
      <Label1 />
      <div className="bg-[#faf8f4] min-h-[64px] relative rounded-[8px] shrink-0 w-full" data-name="Component 7">
        <div aria-hidden className="absolute border border-[#d8dee3] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="content-stretch flex items-start min-h-[inherit] pb-[30.5px] pt-[11.5px] px-[15px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14px] whitespace-nowrap">
            <p className="leading-[21.7px]">Rewire two rooms and install new distribution board…</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.5px] w-full">
        <p className="leading-[19.38px]">Location</p>
      </div>
    </div>
  );
}

function DivField2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.field">
      <Label2 />
      <div className="bg-[#faf8f4] min-h-[64px] relative rounded-[8px] shrink-0 w-full" data-name="Component 7">
        <div aria-hidden className="absolute border border-[#d8dee3] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center min-h-[inherit] size-full">
          <div className="content-stretch flex items-center min-h-[inherit] px-[15px] py-[12px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14px] whitespace-nowrap">
              <p className="leading-[21.7px]">Lekki Phase 1, Lagos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivMockForm() {
  return (
    <div className="bg-white relative rounded-[20px] shrink-0 w-full" data-name="div.mock-form">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[32px] relative size-full">
        <DivField />
        <DivField1 />
        <DivField2 />
        <div className="bg-[#f12236] relative rounded-[8px] shrink-0 w-full" data-name="Component 3">
          <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center pb-[13.75px] pt-[13.5px] px-[25px] relative size-full">
              <div className="[word-break:break-word] flex flex-col font-['Sora:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[15px] text-center text-white whitespace-nowrap">
                <p className="leading-[23.25px]">Get quotes from pros</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivMockFormMargin() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="div.mock-form:margin">
      <div className="content-stretch flex flex-col items-start pr-[56px] py-[40px] relative size-full">
        <DivMockForm />
      </div>
    </div>
  );
}

function DivSpotlightInner() {
  return (
    <div className="content-stretch flex items-center justify-center max-w-[1240px] relative shrink-0 w-full" data-name="div.spotlight-inner">
      <DivSpotlightCopy />
      <DivMockFormMargin />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#0f1b2d] h-[539px] relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start px-[100px] relative size-full">
        <DivSpotlightInner />
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start relative shrink-0 w-full">
      <Frame11 />
      <Frame5 />
    </div>
  );
}

function H12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0f1b2d] text-[32.449px] whitespace-nowrap">
        <p className="leading-[37.316px]">What customers are saying</p>
      </div>
    </div>
  );
}

function P7() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[519.1836547851562px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[16.224px] whitespace-nowrap">
        <p className="leading-[25.148px]">Real reviews from completed jobs on Prophix.</p>
      </div>
    </div>
  );
}

function Div3() {
  return (
    <div className="content-stretch flex flex-col gap-[8.653px] items-start relative shrink-0 w-[452px]" data-name="div">
      <H12 />
      <P7 />
    </div>
  );
}

function DivSectionHead3() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full" data-name="div.section-head">
      <Div3 />
    </div>
  );
}

function PQuote() {
  return (
    <div className="relative shrink-0 w-full" data-name="p.quote">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[15.684px] w-full">
          <p className="leading-[24.315px] mb-0">Fixed our office rewiring in a day and</p>
          <p className="leading-[24.315px] mb-0">explained every step. Having the license</p>
          <p className="leading-[24.315px]">verified upfront made the decision easy.</p>
        </div>
      </div>
    </div>
  );
}

function DivReviewAvatar() {
  return (
    <div className="bg-[#f1eee6] content-stretch flex items-center justify-center relative rounded-[20.551px] shrink-0 size-[41.102px]" data-name="div.review-avatar">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.061px] text-center whitespace-nowrap">
        <p className="leading-[21.795px]">FO</p>
      </div>
    </div>
  );
}

function B8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="b">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.602px] whitespace-nowrap">
        <p className="leading-[22.639px]">Funke O.</p>
      </div>
    </div>
  );
}

function Div4() {
  return (
    <div className="content-stretch flex flex-col gap-[4.327px] items-start pb-[1.947px] relative shrink-0" data-name="div">
      <B8 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.98px] whitespace-nowrap">
        <p className="leading-[20.118px]">Electrical · Ikeja</p>
      </div>
    </div>
  );
}

function DivReviewWho() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.review-who">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10.816px] items-center relative size-full">
        <DivReviewAvatar />
        <Div4 />
      </div>
    </div>
  );
}

function DivReviewCard() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[21.633px] items-start pb-[29.204px] pt-[43.233px] px-[29.204px] relative rounded-[15.143px] shrink-0 w-[408.132px]" data-name="div.review-card">
      <div aria-hidden className="absolute border-[#d8dee3] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[15.143px]" />
      <PQuote />
      <DivReviewWho />
    </div>
  );
}

function PQuote1() {
  return (
    <div className="relative shrink-0 w-full" data-name="p.quote">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[15.684px] w-full">
          <p className="leading-[24.315px] mb-0">Posted a job for a leaking pipe and had three</p>
          <p className="leading-[24.315px] mb-0">quotes within the hour. Payment through the</p>
          <p className="leading-[24.315px]">app felt secure the whole way.</p>
        </div>
      </div>
    </div>
  );
}

function DivReviewAvatar1() {
  return (
    <div className="bg-[#f1eee6] content-stretch flex items-center justify-center relative rounded-[20.551px] shrink-0 size-[41.102px]" data-name="div.review-avatar">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.061px] text-center whitespace-nowrap">
        <p className="leading-[21.795px]">DA</p>
      </div>
    </div>
  );
}

function B9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="b">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.602px] whitespace-nowrap">
        <p className="leading-[22.639px]">David A.</p>
      </div>
    </div>
  );
}

function Div5() {
  return (
    <div className="content-stretch flex flex-col gap-[4.327px] items-start pb-[1.947px] relative shrink-0" data-name="div">
      <B9 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.98px] whitespace-nowrap">
        <p className="leading-[20.118px]">Plumbing · Lekki</p>
      </div>
    </div>
  );
}

function DivReviewWho1() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.review-who">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10.816px] items-center relative size-full">
        <DivReviewAvatar1 />
        <Div5 />
      </div>
    </div>
  );
}

function DivReviewCard1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[21.633px] items-start pb-[29.204px] pt-[43.233px] px-[29.204px] relative rounded-[15.143px] shrink-0 w-[408.132px]" data-name="div.review-card">
      <div aria-hidden className="absolute border-[#d8dee3] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[15.143px]" />
      <PQuote1 />
      <DivReviewWho1 />
    </div>
  );
}

function PQuote2() {
  return (
    <div className="relative shrink-0 w-full" data-name="p.quote">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1e2d45] text-[15.684px] w-full">
          <p className="leading-[24.315px] mb-0">{`Good for our site's masonry work — could see`}</p>
          <p className="leading-[24.315px] mb-0">verified past projects before we hired, which</p>
          <p className="leading-[24.315px]">mattered for a commercial job.</p>
        </div>
      </div>
    </div>
  );
}

function DivReviewAvatar2() {
  return (
    <div className="bg-[#f1eee6] content-stretch flex items-center justify-center relative rounded-[20.551px] shrink-0 size-[41.102px]" data-name="div.review-avatar">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.061px] text-center whitespace-nowrap">
        <p className="leading-[21.795px]">CN</p>
      </div>
    </div>
  );
}

function B10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="b">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f1b2d] text-[14.602px] whitespace-nowrap">
        <p className="leading-[22.639px]">Chuka N.</p>
      </div>
    </div>
  );
}

function Div6() {
  return (
    <div className="content-stretch flex flex-col gap-[4.327px] items-start pb-[1.947px] relative shrink-0" data-name="div">
      <B10 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#5c6b7a] text-[12.98px] whitespace-nowrap">
        <p className="leading-[20.118px]">Construction · Ajah</p>
      </div>
    </div>
  );
}

function DivReviewWho2() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.review-who">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10.816px] items-center relative size-full">
        <DivReviewAvatar2 />
        <Div6 />
      </div>
    </div>
  );
}

function DivReviewCard2() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[21.633px] items-start pb-[29.204px] pt-[43.233px] px-[29.204px] relative rounded-[15.143px] shrink-0 w-[408.143px]" data-name="div.review-card">
      <div aria-hidden className="absolute border-[#d8dee3] border-[1.082px] border-solid inset-0 pointer-events-none rounded-[15.143px]" />
      <PQuote2 />
      <DivReviewWho2 />
    </div>
  );
}

function DivReviewRow() {
  return (
    <div className="content-stretch flex gap-[23.796px] items-start justify-center relative shrink-0 w-full" data-name="div.review-row">
      <DivReviewCard />
      <DivReviewCard1 />
      <DivReviewCard2 />
    </div>
  );
}

function Reviews() {
  return (
    <div className="content-stretch flex flex-col gap-[43.265px] items-start relative shrink-0 w-full" data-name="Reviews">
      <DivSectionHead3 />
      <DivReviewRow />
    </div>
  );
}

function DivEyebrow2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]" data-name="div.eyebrow">
      <div className="[word-break:break-word] flex flex-col font-['IBM_Plex_Mono:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.85)] tracking-[0.72px] uppercase whitespace-nowrap">
        <p className="leading-[18.6px]">For technical professionals</p>
      </div>
    </div>
  );
}

function H13() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[17.6px]" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[28px] text-white whitespace-nowrap">
        <p className="leading-[32.2px]">Grow your trade business on Prophix</p>
      </div>
    </div>
  );
}

function P8() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[440px] right-[91.66px] top-[60.79px]" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-[rgba(255,255,255,0.85)] whitespace-nowrap">
        <p className="leading-[23.25px] mb-0">Join as a verified electrician, plumber, tiler or mason and get</p>
        <p className="leading-[23.25px]">matched with real jobs in your area.</p>
      </div>
    </div>
  );
}

function Div7() {
  return (
    <div className="h-[107.28px] relative shrink-0 w-[531.66px]" data-name="div">
      <DivEyebrow2 />
      <H13 />
      <P8 />
    </div>
  );
}

function BecomeAProBanner() {
  return (
    <div className="bg-[#f12236] relative rounded-[24px] shrink-0 w-full" data-name="Become a pro banner">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[450px] items-center px-[64px] py-[56px] relative size-full">
          <Div7 />
          <div className="bg-white content-stretch flex items-center justify-center pb-[12.75px] pl-[24px] pr-[32px] pt-[12.5px] relative rounded-[8px] shrink-0" data-name="Component 3">
            <div className="[word-break:break-word] flex flex-col font-['Sora:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#f12236] text-[15px] text-center whitespace-nowrap">
              <p className="leading-[23.25px]">Become a pro</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[149px] items-start relative shrink-0 w-[1272px]">
      <Reviews />
      <BecomeAProBanner />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[160px] items-center relative shrink-0 w-full">
      <Frame12 />
      <Frame13 />
    </div>
  );
}

function ProphixHandyman1() {
  return (
    <div className="h-[36.69px] max-w-[271.70001220703125px] relative shrink-0 w-[34px]" data-name="Prophix Handyman">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgProphixHandyman} />
      </div>
    </div>
  );
}

function DivLogoText1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2.5px] items-start leading-[0] relative shrink-0 whitespace-nowrap" data-name="div.logo-text">
      <div className="flex flex-col font-['Sora:ExtraBold',sans-serif] font-extrabold justify-center relative shrink-0 text-[19px] text-white">
        <p className="leading-[19px]">Prophix</p>
      </div>
      <div className="flex flex-col font-['IBM_Plex_Mono:Medium',sans-serif] justify-center not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.4)] tracking-[0.8px] uppercase">
        <p className="leading-[10px]">Handyman</p>
      </div>
    </div>
  );
}

function DivLogo() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-name="div.logo">
      <ProphixHandyman1 />
      <DivLogoText1 />
    </div>
  );
}

function P9() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[280px] relative shrink-0 w-full" data-name="p">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[13.5px] text-[rgba(255,255,255,0.55)] w-full">
        <p className="leading-[20.93px] mb-0">{`Nigeria's marketplace for verified`}</p>
        <p className="leading-[20.93px] mb-0">electricians, plumbers, tilers and masons</p>
        <p className="leading-[20.93px]">— technical trades only.</p>
      </div>
    </div>
  );
}

function DivSocials() {
  return (
    <div className="content-stretch flex gap-[10px] items-start pt-[6.6px] relative shrink-0 w-full" data-name="div.socials">
      <div className="bg-[rgba(255,255,255,0.08)] relative rounded-[17px] shrink-0 size-[34px]" data-name="Component 4" />
      <div className="bg-[rgba(255,255,255,0.08)] relative rounded-[17px] shrink-0 size-[34px]" data-name="Component 4" />
      <div className="bg-[rgba(255,255,255,0.08)] relative rounded-[17px] shrink-0 size-[34px]" data-name="Component 4" />
    </div>
  );
}

function DivFooterBrand() {
  return (
    <div className="col-1 justify-self-stretch relative row-1 self-start shrink-0" data-name="div.footer-brand">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[13.4px] items-start pb-[23.3px] relative size-full">
        <DivLogo />
        <P9 />
        <DivSocials />
      </div>
    </div>
  );
}

function H14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h5">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.52px] uppercase w-full">
        <p className="leading-[20.15px]">Trades</p>
      </div>
    </div>
  );
}

function Li3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Electrical</p>
        </div>
      </div>
    </div>
  );
}

function Li4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Plumbing</p>
        </div>
      </div>
    </div>
  );
}

function Li5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Tiling</p>
        </div>
      </div>
    </div>
  );
}

function Li6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Masonry</p>
        </div>
      </div>
    </div>
  );
}

function Li7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Construction</p>
        </div>
      </div>
    </div>
  );
}

function Ul() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="ul">
      <Li3 />
      <Li4 />
      <Li5 />
      <Li6 />
      <Li7 />
    </div>
  );
}

function Div8() {
  return (
    <div className="col-2 justify-self-stretch relative row-1 self-start shrink-0" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[10px] relative size-full">
        <H14 />
        <Ul />
      </div>
    </div>
  );
}

function H15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h5">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.52px] uppercase w-full">
        <p className="leading-[20.15px]">Company</p>
      </div>
    </div>
  );
}

function Li8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">About Prophix</p>
        </div>
      </div>
    </div>
  );
}

function Li9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">How it works</p>
        </div>
      </div>
    </div>
  );
}

function Li10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">{`Trust & safety`}</p>
        </div>
      </div>
    </div>
  );
}

function Li11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Careers</p>
        </div>
      </div>
    </div>
  );
}

function Ul1() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="ul">
      <Li8 />
      <Li9 />
      <Li10 />
      <Li11 />
    </div>
  );
}

function Div9() {
  return (
    <div className="col-3 justify-self-stretch relative row-1 self-start shrink-0" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[40.92px] relative size-full">
        <H15 />
        <Ul1 />
      </div>
    </div>
  );
}

function H16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h5">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.52px] uppercase w-full">
        <p className="leading-[20.15px]">For pros</p>
      </div>
    </div>
  );
}

function Li12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Become a pro</p>
        </div>
      </div>
    </div>
  );
}

function Li13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Vendor accounts</p>
        </div>
      </div>
    </div>
  );
}

function Li14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Pro resources</p>
        </div>
      </div>
    </div>
  );
}

function Ul2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="ul">
      <Li12 />
      <Li13 />
      <Li14 />
    </div>
  );
}

function Div10() {
  return (
    <div className="col-4 justify-self-stretch relative row-1 self-start shrink-0" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[71.84px] relative size-full">
        <H16 />
        <Ul2 />
      </div>
    </div>
  );
}

function H17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h5">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-white tracking-[0.52px] uppercase w-full">
        <p className="leading-[20.15px]">Support</p>
      </div>
    </div>
  );
}

function Li15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Help centre</p>
        </div>
      </div>
    </div>
  );
}

function Li16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Contact us</p>
        </div>
      </div>
    </div>
  );
}

function Li17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[13.5px] text-[rgba(255,255,255,0.65)]">
          <p className="leading-[20.93px]">Dispute resolution</p>
        </div>
      </div>
    </div>
  );
}

function Ul3() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="ul">
      <Li15 />
      <Li16 />
      <Li17 />
    </div>
  );
}

function Div11() {
  return (
    <div className="col-5 justify-self-stretch relative row-1 self-start shrink-0" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[71.84px] relative size-full">
        <H17 />
        <Ul3 />
      </div>
    </div>
  );
}

function DivFooterGrid() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[_____minmax(0,1.40fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] grid-rows-[_190.75px] h-[239.75px] pb-[49px] relative shrink-0 w-full" data-name="div.footer-grid">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <DivFooterBrand />
      <Div8 />
      <Div9 />
      <Div10 />
      <Div11 />
    </div>
  );
}

function Span7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12.5px] text-[rgba(255,255,255,0.65)] whitespace-nowrap">
        <p className="leading-[19.38px]">© 2026 Prophix Handyman. All rights reserved.</p>
      </div>
    </div>
  );
}

function Span8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12.5px] text-[rgba(255,255,255,0.65)] whitespace-nowrap">
        <p className="leading-[19.38px]">Terms · Privacy · Cookies</p>
      </div>
    </div>
  );
}

function DivFooterBottom() {
  return (
    <div className="content-stretch flex items-center justify-between py-[22px] relative shrink-0 w-full" data-name="div.footer-bottom">
      <Span7 />
      <Span8 />
    </div>
  );
}

function DivWrap3() {
  return (
    <div className="max-w-[1240px] relative shrink-0 w-full" data-name="div.wrap">
      <div className="content-stretch flex flex-col items-start max-w-[inherit] px-[32px] relative size-full">
        <DivFooterGrid />
        <DivFooterBottom />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-[#0f1b2d] h-[368px] relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pb-[13px] pt-[51px] px-[100px] relative size-full">
        <DivWrap3 />
      </div>
    </div>
  );
}

function All() {
  return (
    <div className="content-stretch flex flex-col gap-[174px] items-start relative shrink-0 w-full" data-name="ALL">
      <Frame14 />
      <Frame7 />
    </div>
  );
}

function Whole() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[1445px]" data-name="WHOLE">
      <MainNav />
      <All />
    </div>
  );
}

export default function Desktop() {
  return (
    <div className="bg-[#faf8f4] relative size-full" data-name="Desktop - 1">
      <Whole />
    </div>
  );
}