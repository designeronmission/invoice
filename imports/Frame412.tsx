import svgPaths from "./svg-fhvdynpa41";

function MdiTickCircle() {
  return (
    <div
      className="absolute left-[103px] size-[134px] top-[98px]"
      data-name="mdi:tick-circle"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 134 134"
      >
        <g id="mdi:tick-circle">
          <path
            d={svgPaths.p1e52c100}
            fill="var(--fill-0, #091D60)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Group585() {
  return (
    <div className="absolute contents left-20 top-[81px]">
      <div className="absolute bg-[#e1e6f6] h-[168px] left-20 rounded-[810px] top-[81px] w-[816px]" />
      <div className="absolute left-[100px] size-[139px] top-[95px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 139 139"
        >
          <circle
            cx="69.5"
            cy="69.5"
            fill="var(--fill-0, white)"
            id="Ellipse 80"
            r="69.5"
          />
        </svg>
      </div>
      <MdiTickCircle />
      <div className="absolute flex flex-col font-['Lato:SemiBold',_sans-serif] justify-center leading-[0] left-[524.5px] not-italic text-[#000000] text-[81px] text-center text-nowrap top-[162.5px] translate-x-[-50%] translate-y-[-50%]">
        <p className="block leading-[normal] whitespace-pre">Selected Field</p>
      </div>
    </div>
  );
}

function MdiTickCircle1() {
  return (
    <div
      className="absolute left-[976px] size-[134px] top-[98px]"
      data-name="mdi:tick-circle"
    />
  );
}

function Group586() {
  return (
    <div className="absolute contents left-[953px] top-[81px]">
      <div className="absolute bg-[#e1e6f6] h-[168px] left-[953px] rounded-[810px] top-[81px] w-[816px]" />
      <div className="absolute left-[973px] size-[139px] top-[95px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 139 139"
        >
          <circle
            cx="69.5"
            cy="69.5"
            fill="var(--fill-0, white)"
            id="Ellipse 80"
            r="69.5"
          />
        </svg>
      </div>
      <MdiTickCircle1 />
      <div className="absolute flex flex-col font-['Lato:SemiBold',_sans-serif] justify-center leading-[0] left-[1397px] not-italic text-[#000000] text-[81px] text-center text-nowrap top-[162.5px] translate-x-[-50%] translate-y-[-50%]">
        <p className="block leading-[normal] whitespace-pre">Unselect Field</p>
      </div>
    </div>
  );
}

function Group587() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-[#ffffff] h-[330px] left-0 top-0 w-[1876px]" />
      <Group585 />
      <Group586 />
    </div>
  );
}

export default function Frame412() {
  return (
    <div className="relative size-full">
      <Group587 />
    </div>
  );
}