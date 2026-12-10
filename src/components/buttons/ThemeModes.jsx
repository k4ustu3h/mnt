import {
	M3eButtonSegment,
	M3eSegmentedButton,
} from "@m3e/react/segmented-button";

import {
	Computer,
	DarkMode,
	LightMode,
} from "@nine-thirty-five/material-symbols-react/rounded";

import useTheme from "@/hooks/context/useTheme";

export default function ThemeModes() {
	const { themeScheme, setThemeScheme } = useTheme();

	return (
		<M3eSegmentedButton
			onChange={(e) => {
				if (e.target.value) {
					setThemeScheme(e.target.value);
				}
			}}
			style={{ paddingBlockEnd: 8 }}
		>
			<M3eButtonSegment checked={themeScheme === "dark"} value="dark">
				<DarkMode slot="icon" />
				Dark
			</M3eButtonSegment>
			<M3eButtonSegment checked={themeScheme === "light"} value="light">
				<LightMode slot="icon" />
				Light
			</M3eButtonSegment>
			<M3eButtonSegment checked={themeScheme === "auto"} value="auto">
				<Computer slot="icon" />
				System
			</M3eButtonSegment>
		</M3eSegmentedButton>
	);
}
