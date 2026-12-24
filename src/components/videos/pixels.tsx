const COLUMNS = 72;
const ROWS = 6;

/** The same squares on the server and in the browser, thicker towards the bottom. */
const layers = ["", "", ""];
for (let y = 0; y < ROWS; y++) {
  for (let x = 0; x < COLUMNS; x++) {
    const roll = (x * 7919 + y * 104729 + x * y * 31 + ((x * x * 13) % 97)) % 100;
    if (roll < 8 + y * 13) layers[(x * 5 + y * 3 + roll) % 3] += `M${x} ${y}h1v1h-1z`;
  }
}

export function Pixels() {
  return (
    <svg
      className="v-pixels"
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {layers.map((path, index) => (
        <path d={path} key={index} />
      ))}
    </svg>
  );
}
