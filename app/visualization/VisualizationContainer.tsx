import React, { useMemo, useCallback } from "react";
import { useNavigate } from "react-router";
import VisualizationSkeleton from "~/components/skeleton/visualization-skeleton";
import useChartDimensions from "~/hooks/useChartDimensions";
import type { CirclePackPadding } from "./circle-pack-types";
import {
  formatAmountWithUnit,
  mapVisualizationProposals,
  type NodeDatum,
} from "./helpers";
import { useVisualizationState } from "./use-visualization-state";
import type { VisualizationViewProps } from "./types";
import { summarizeProposals } from "./summary";

const VisualizationContainer = ({
  children,
}: {
  children: (props: VisualizationViewProps) => React.ReactNode;
}) => {
  const {
    ref: legislatorChartContainerRef,
    width: legislatorChartWidth,
    height: legislatorChartHeight,
  } = useChartDimensions();
  const {
    ref: departmentChartContainerRef,
    width: departmentChartWidth,
    height: departmentChartHeight,
  } = useChartDimensions();
  const navigate = useNavigate();

  const {
    activeTab,
    handleTabChange,
    mode,
    setMode,
    selectedYear,
    handleYearChange,
    yearOptions,
    legislatorOptions,
    selectedLegislatorOption,
    handleLegislatorChange,
    departmentOptions,
    selectedDepartmentOption,
    handleDepartmentChange,
    handleToggleShowAll,
    isShowingAll,
    isDesktop,
    isLoading,
    isError,
    rawData,
    visualizationData,
    legislatorVisualizationData,
    selectedDepartmentCategorizedData,
  } = useVisualizationState();
  const [legislatorSummary, departmentSummary] = useMemo(() => {
    const proposals = mapVisualizationProposals(rawData);
    const toPanel = (summary: ReturnType<typeof summarizeProposals>) => ({
      formattedReductionAmount: formatAmountWithUnit(summary.reductionAmount),
      formattedFreezeAmount: formatAmountWithUnit(summary.freezeAmount),
      reductionCount: summary.reductionCount,
      freezeCount: summary.freezeCount,
      mainResolutionCount: summary.otherCount,
    });
    return [
      toPanel(
        summarizeProposals(
          proposals,
          isShowingAll ? null : selectedLegislatorOption
        )
      ),
      toPanel(summarizeProposals(proposals)),
    ];
  }, [rawData, isShowingAll, selectedLegislatorOption]);

  const legislatorPadding = useMemo<CirclePackPadding | undefined>(() => {
    if (mode !== "amount") return undefined;
    return (node) => {
      if (!node.children?.length) {
        return 10;
      }
      if (node.depth === 0) {
        return 20;
      }
      if (node.depth === 1) {
        return 36;
      }
      return 18;
    };
  }, [mode]);

  const handleNodeClick = useCallback(
    (node: NodeDatum) => {
      if (node.proposalId) {
        navigate(`/budget/${node.proposalId}`);
        return true;
      }
      if (node.proposerId && !node.children?.length) {
        const yearParam = selectedYear.value;
        const query = new URLSearchParams({ year: yearParam }).toString();
        navigate(`/visualization/legislator/${node.proposerId}?${query}`);
        return true;
      }
      return false;
    },
    [navigate, selectedYear.value]
  );

  if (isLoading) {
    return <VisualizationSkeleton isDesktop={isDesktop} />;
  }

  if (isError) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-red-600">資料載入失敗，請稍後再試。</p>
      </div>
    );
  }

  if (!visualizationData) {
    return null;
  }

  return children({
    activeTab: activeTab,
    onTabChange: handleTabChange,
    yearOptions: yearOptions,
    selectedYear: selectedYear,
    onYearChange: handleYearChange,
    mode: mode,
    onModeChange: setMode,
    isShowingAll: isShowingAll,
    onToggleShowAll: handleToggleShowAll,
    legislatorOptions: legislatorOptions,
    selectedLegislatorOption: selectedLegislatorOption,
    onLegislatorChange: handleLegislatorChange,
    departmentOptions: departmentOptions,
    selectedDepartmentOption: selectedDepartmentOption,
    onDepartmentChange: handleDepartmentChange,
    isDesktop: isDesktop,
    isLoading: isLoading,
    legislatorChartContainerRef: legislatorChartContainerRef,
    legislatorChartWidth: legislatorChartWidth,
    legislatorChartHeight: legislatorChartHeight,
    departmentChartContainerRef: departmentChartContainerRef,
    departmentChartWidth: departmentChartWidth,
    departmentChartHeight: departmentChartHeight,
    visualizationData: visualizationData,
    legislatorVisualizationData: legislatorVisualizationData,
    legislatorSummary: legislatorSummary,
    departmentSummary: departmentSummary,
    legislatorPadding: legislatorPadding,
    selectedDepartmentCategorizedData: selectedDepartmentCategorizedData,
    selectedDepartmentTitle: selectedDepartmentOption?.label ?? null,
    showSelectedDepartmentChart: Boolean(selectedDepartmentCategorizedData),
    onNodeClick: handleNodeClick,
  });
};

export default VisualizationContainer;
