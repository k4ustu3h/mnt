import { useRef } from "react";

import { M3eHeading } from "@m3e/react/heading";
import { M3eListAction } from "@m3e/react/list";
import { M3eSwitch } from "@m3e/react/switch";

export default function WidgetSwitch({ checked, label, onChange }) {
	const switchRef = useRef(null);

	return (
		<M3eListAction
			onClick={(e) => {
				if (e.target !== switchRef.current) {
					switchRef.current?.click();
				}
			}}
		>
			<M3eHeading size="large" variant="label">
				{label}
			</M3eHeading>
			<M3eSwitch
				aria-label={label}
				checked={checked}
				onChange={(e) => onChange(e.target.checked)}
				onClick={(e) => e.stopPropagation()}
				ref={switchRef}
				slot="trailing"
			/>
		</M3eListAction>
	);
}
