import { NavLink } from "react-router";
import { formatAmountWithUnit } from "./helpers";
import { CirclePackControls } from "./components/CirclePackControls";
import { CirclePackCanvas } from "./components/CirclePackCanvas";
import { GESTURE_HINT_MESSAGE } from "./circle-pack-config";
import type { CirclePackChartProps } from "./circle-pack-types";
import { useCirclePackChart } from "./useCirclePackChart";

export type { CirclePackPadding } from "./circle-pack-types";

const CirclePackChart = (props: CirclePackChartProps) => {
  const { containerRef, gestureHintVisible, dismissGestureHint, commands } =
    useCirclePackChart(props);

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      {!!props.data.totalReductions?.length && (
        <div className="mb-4 max-w-full rounded-xl border-2 border-amber-600 bg-amber-50 px-4 py-3 text-center text-amber-950">
          {props.data.totalReductions.map((total) => (
            <NavLink
              key={total.id}
              to={`/budget/${total.id}`}
              className="block font-bold underline"
            >
              總刪減案｜
              {total.amount == null
                ? "金額待確認"
                : formatAmountWithUnit(total.amount)}{" "}
              ↗
            </NavLink>
          ))}
          <p className="mt-1 text-sm font-normal">
            外框標示年度總刪減額，不與內部各案重複加總；外框大小不代表金額比例。
          </p>
        </div>
      )}
      <CirclePackCanvas containerRef={containerRef} />
      <CirclePackControls
        gestureHintVisible={gestureHintVisible}
        gestureHintMessage={GESTURE_HINT_MESSAGE}
        onDismissGestureHint={dismissGestureHint}
        onZoomIn={commands.zoomIn}
        onZoomOut={commands.zoomOut}
      />
    </div>
  );
};

export default CirclePackChart;
