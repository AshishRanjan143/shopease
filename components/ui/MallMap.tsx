"use client"
import React from "react"

type Shop = {
  name: string
  location: [number, number]
}

type MallMapProps = {
  matchedShops: Record<string, [number, number]>
  route: string[]
}

const scale = 10 // scale to zoom the coordinates

const MallMap: React.FC<MallMapProps> = ({ matchedShops, route }) => {
  const entrance: [number, number] = [0, 0]
  console.log("matchedShops:", matchedShops);
console.log("route:", route);


  return (
    <div className="relative w-full h-[500px] bg-gradient-to-b from-black via-black to-violet-950 rounded-2xl p-4">
      <svg className="w-full h-full">
        {/* Entrance point */}
        <circle
          cx={entrance[0] * scale + 50}
          cy={entrance[1] * scale + 400}
          r="8"
          fill="gold"
        />
        <text x={entrance[0] * scale + 40} y={entrance[1] * scale + 390} fill="white">
          Entrance
        </text>

        {/* Shops */}
        {matchedShops &&Object.entries(matchedShops).map(([name, [x, y]]) => (
          <g key={name}>
            <circle cx={x * scale + 50} cy={400 - y * scale} r="6" fill="cyan" />
            <text x={x * scale + 55} y={400 - y * scale} fill="white" fontSize="10">
              {name}
            </text>
          </g>
        ))}

        {/* Route Lines */}
        {Array.isArray(route) &&
        route.map((shop, index) => {
          if (index === 0) {
            const [x, y] = matchedShops[shop]
            return (
              <line
                key={`start-to-${shop}`}
                x1={entrance[0] * scale + 50}
                y1={400 - entrance[1] * scale}
                x2={x * scale + 50}
                y2={400 - y * scale}
                stroke="lime"
                strokeWidth="2"
              />
            )
          }

          const [x1, y1] = matchedShops[route[index - 1]]
          const [x2, y2] = matchedShops[shop]
          return (
            <line
              key={`${route[index - 1]}-to-${shop}`}
              x1={x1 * scale + 50}
              y1={400 - y1 * scale}
              x2={x2 * scale + 50}
              y2={400 - y2 * scale}
              stroke="lime"
              strokeWidth="2"
            />
          )
        })}
      </svg>
    </div>
  )
}

export default MallMap
