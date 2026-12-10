import {
	M3eButtonSegment,
	M3eSegmentedButton,
} from "@m3e/react/segmented-button";

import useTheme from "@/hooks/context/useTheme";

export default function ContrastOptions() {
	const { themeContrast, setThemeContrast } = useTheme();

	return (
		<M3eSegmentedButton
			onChange={(e) => {
				if (e.target.value) {
					setThemeContrast(e.target.value);
				}
			}}
			style={{ paddingBlockEnd: 8 }}
		>
			<M3eButtonSegment
				checked={themeContrast === "standard"}
				value="standard"
			>
				Standard
			</M3eButtonSegment>
			<M3eButtonSegment
				checked={themeContrast === "medium"}
				value="medium"
			>
				Medium
			</M3eButtonSegment>
			<M3eButtonSegment
				checked={themeContrast === "high"}
				value="high"
			>
				High
			</M3eButtonSegment>
		</M3eSegmentedButton>
	);
}
