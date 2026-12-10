import { M3eExpandableListItem } from "@m3e/react/list";

import { AppRegistration } from "@nine-thirty-five/material-symbols-react/rounded";

import useWidget from "@/hooks/context/useWidget";

import WidgetSwitch from "@/components/switches/WidgetSwitch";

export default function AppBarItem() {
	const { showGoogleApps, setShowGoogleApps } = useWidget();

	return (
		<M3eExpandableListItem>
			<AppRegistration size={24} slot="leading" />
			App Bar
			<div slot="items">
				<WidgetSwitch
					checked={showGoogleApps}
					label="Google Apps Folder"
					onChange={setShowGoogleApps}
				/>
			</div>
		</M3eExpandableListItem>
	);
}
