import * as React from "react"
import Svg, {
  Mask,
  Path,
  G,
  Circle,
  Defs,
  LinearGradient,
  Stop
} from "react-native-svg"

function AmorrIcon({height, width}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 80 78"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Mask id="a" fill="#fff">
              <Path d="M71 39.5C71 56.345 57.345 70 40.5 70S10 56.345 10 39.5 23.655 9 40.5 9 71 22.655 71 39.5zm-59.311 0c0 15.912 12.9 28.811 28.811 28.811 15.912 0 28.811-12.9 28.811-28.811 0-15.912-12.9-28.811-28.811-28.811-15.912 0-28.811 12.9-28.811 28.811z" />
            </Mask>
            <Path
              d="M71 39.5C71 56.345 57.345 70 40.5 70S10 56.345 10 39.5 23.655 9 40.5 9 71 22.655 71 39.5zm-59.311 0c0 15.912 12.9 28.811 28.811 28.811 15.912 0 28.811-12.9 28.811-28.811 0-15.912-12.9-28.811-28.811-28.811-15.912 0-28.811 12.9-28.811 28.811z"
              stroke="url(#paint0_linear_8075_10179)"
              strokeWidth={3.75385}
              mask="url(#a)"
            />
            <G filter="url(#filter0_d_8075_10179)">
              <Circle
                cx={40.3811}
                cy={39.5002}
                r={27.4435}
                fill="url(#paint1_linear_8075_10179)"
              />
            </G>
            <Path
              d="M40.085 35.005v1.708l-.028 11.859v2.048a5.534 5.534 0 01-5.534 5.533c-3.017 0-5.477-2.418-5.5-5.435-.04-5.213-.035-11.234.064-12.644.111-1.583 1.33-4.052 3.718-5.341 2.347-1.268 4.819-1.152 6.242-.312.859.507 1.038 1.587 1.038 2.584zM43.99 24.938c1.824-1.143 4.52-.985 6.652-.83 0 0 .565.162.887.627.322.465.471 1.075.471 1.075v10.805s0 3.226-3.16 6.78c-3.16 3.554-7.63 5.563-7.63 5.563-.01-.652-.005-1.126 0-1.707V45.81c-.05-5.985-.054-13.978-.014-15.682.058-2.473 1.207-4.196 2.794-5.19z"
              fill="#fff"
            />
            <Defs>
              <LinearGradient
                id="paint0_linear_8075_10179"
                x1={9.17568}
                y1={0.866665}
                x2={80.6769}
                y2={3.60519}
                gradientUnits="userSpaceOnUse"
              >
                <Stop stopColor="#994ECC" />
                <Stop offset={1} stopColor="#5108C4" />
              </LinearGradient>
              <LinearGradient
                id="paint1_linear_8075_10179"
                x1={12.1958}
                y1={4.73836}
                x2={76.5318}
                y2={7.20245}
                gradientUnits="userSpaceOnUse"
              >
                <Stop stopColor="#994ECC" />
                <Stop offset={1} stopColor="#5108C4" />
              </LinearGradient>
            </Defs>
          </Svg>
        )
      }

export default AmorrIcon;
