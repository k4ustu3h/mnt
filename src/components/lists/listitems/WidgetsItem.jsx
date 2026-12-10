import { M3eExpandableListItem } from "@m3e/react/list";

import { Widgets } from "@nine-thirty-five/material-symbols-react/rounded";

import useWidget from "@/hooks/context/useWidget";

import WidgetSwitch from "@/components/switches/WidgetSwitch";

export default function WidgetsItem() {
	const { showScallop, setShowScallop, showWeather, setShowWeather } =
		useWidget();

	return (
		<M3eExpandableListItem>
			<Widgets size={24} slot="leading" />
			Widgets
			<div slot="items">
				<WidgetSwitch
					checked={showScallop}
					label="Clock Widget"
					onChange={setShowScallop}
				/>
				<WidgetSwitch
					checked={showWeather}
					label="Weather Widget"
					onChange={setShowWeather}
				/>
			</div>
		</M3eExpandableListItem>
	);
}
