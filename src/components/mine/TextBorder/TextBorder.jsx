

export function ATextBorder({
  text = 'About',
  textColor = "#ffffff",
  shapeColor = "#000000",
  borderColor = "#ffffff",
}) {
  const textProps = {
    x: "50%",
    y: "50%",
    textAnchor: "middle",
    dominantBaseline: "middle",
    fontSize: "18",
    fontWeight: "300",
  };

  return (
    <svg viewBox="0 0 150 50">
      {/* Black shape + white outline */}
      <text
        {...textProps}
        fill={shapeColor}
        stroke={borderColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
        paintOrder="stroke fill"
      >
        {text}
      </text>

      {/* White text */}
      <text {...textProps} fill={textColor}>
        {text}
      </text>
    </svg>
  );
};

export function BextBorder({
  text,
  textColor = "#ffffff",
  shapeColor = "#000000",
  borderColor = "#ffffff",
}) {
  const textProps = {
    x: "50%",
    y: "50%",
    textAnchor: "middle",
    dominantBaseline: "middle",
    fontSize: "24",
    fontWeight: "300",
    strokeLinejoin: "round",
  };

  return (
    <svg viewBox="0 0 150 50" overflow="visible">
      {/* 1. Outer border */}
      <text {...textProps} fill={borderColor} stroke={borderColor} strokeWidth="4">
        {text}
      </text>

      {/* 2. Black area */}
      <text {...textProps} fill={shapeColor} stroke={shapeColor} strokeWidth="2">
        {text}
      </text>

      {/* 3. Text */}
      <text {...textProps} fill={textColor}>
        {text}
      </text>
    </svg>
  );
};


export function TextBorder({
  text,
  textColor = "#ffffff",
  shapeColor = "#000000",
  borderColor = "#ffffff",
}) {
  const textProps = {
    x: "50%",
    y: "50%",
    textAnchor: "middle",
    dominantBaseline: "middle",
    fontSize: "24",
    fontWeight: "400",
    strokeLinejoin: "round",
  };

  return (
    <svg viewBox="0 0 150 50" overflow="visible">
      {/* 1. Outer border */}
      <text {...textProps} fill={borderColor} stroke={borderColor} strokeWidth="6">
        {text}
      </text>

      {/* 2. Black area */}
      <text {...textProps} fill={shapeColor} stroke={shapeColor} strokeWidth="4">
        {text}
      </text>

      {/* 3. Text */}
      <text {...textProps} fill={textColor}>
        {text}
      </text>
    </svg>
  );
}
