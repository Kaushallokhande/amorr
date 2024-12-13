import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function TaskIconComp({width = 28,height = 27 }) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 28 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
          d="M23.023 17.54H5.617a3.73 3.73 0 100 7.46h17.406a3.73 3.73 0 000-7.46zm-1.243-4.973a4.973 4.973 0 100-9.946 4.973 4.973 0 000 9.946zM1.887 7.593L7.482 2l5.595 5.594-5.595 5.595-5.595-5.595z"
          stroke="#1D252C"
          strokeWidth={2.35553}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
    </Svg>
  )
}

export default TaskIconComp;
