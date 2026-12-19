export function Diagram({ kind, dims }: { kind: string; dims: string[] }) {
  const slab = ["cost", "brick", "concrete", "plaster", "paint"].includes(kind);
  return (
    <svg className="drawing" viewBox="0 0 360 165" aria-hidden="true">
      <defs>
        <pattern id="dots" width="24" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M2 4l4 2 -3 2z M14 12l2 -3 3 3z M9 15h2"
            fill="#b9daff"
            opacity=".5"
          />
        </pattern>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7L7 0" stroke="#98caff" opacity=".5" />
        </pattern>
      </defs>
      <g stroke="#c7e3ff" strokeWidth="1.3" fill="none" strokeLinejoin="round">
        {slab ? (
          <>
            <path
              d="M42 66L191 20 310 61 160 111Z"
              fill="#80b9ff"
              fillOpacity=".36"
            />
            <path d="M42 66L160 111V135L42 90Z" fill="#4278bd" />
            <path d="M160 111L310 61V85L160 135Z" fill="#23528b" />
            <path
              d="M42 66L160 111 310 61V85L160 135 42 90Z"
              fill="url(#dots)"
            />
            <path
              d="M42 90L191 44 310 85M191 20V44"
              strokeDasharray="4 4"
              opacity=".56"
            />
            <path
              d="M31 96L149 142M172 145L322 95M326 60V85M26 100l10 -8M144 146l10 -8M168 140l8 10M318 90l8 10M320 60h12m-12 25h12"
              stroke="#96c1f3"
            />
          </>
        ) : kind === "slope" ? (
          <>
            <path d="M48 30L304 133H48Z" fill="url(#hatch)" />
            <path d="M48 20H304V133" strokeDasharray="5 4" />
          </>
        ) : (
          Array.from({ length: 4 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + i * 9 + " " + i * 9 + ")"}
              d={
                kind === "steel"
                  ? "M45 100L265 30"
                  : "M110 47L80 24H269V105H53V24L87 58"
              }
              strokeWidth="4"
            />
          ))
        )}
      </g>
      {kind === "concrete" && (
        <g fill="#deedff" fontSize="12" textAnchor="middle">
          <text transform="translate(84 135) rotate(21)">{dims[1]}</text>
          <text transform="translate(251 134) rotate(-18)">{dims[0]}</text>
          <text transform="translate(344 73) rotate(-90)">{dims[2]}</text>
        </g>
      )}
    </svg>
  );
}
