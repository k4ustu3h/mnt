import { M3eShape } from "@m3e/react/shape";
import { M3eHeading } from "@m3e/react/heading";

import useTheme from "@/hooks/context/useTheme";

export default function MonochromeIcon({ children, name, url }) {
	const { iconShape } = useTheme();

	const shapeSize = 52;

	return (
		<div
			style={{
				alignItems: "center",
				display: "flex",
				flexDirection: "column",
				gap: 4,
			}}
		>
			<M3eShape
				className="monochrome-icon-shape"
				name={iconShape || "circle"}
				style={{
					height: shapeSize,
					width: shapeSize,
				}}
			>
				<a
					href={url}
					style={{
						alignItems: "center",
						backgroundColor: "var(--md-sys-color-surface-variant)",
						color: "var(--md-sys-color-on-surface-variant)",
						display: "flex",
						height: "100%",
						justifyContent: "center",
						width: "100%",
					}}
				>
					{children}
				</a>
			</M3eShape>

			<M3eHeading
				size="small"
				variant="label"
				style={{
					color: "var(--md-sys-color-on-surface)",
					maxWidth: shapeSize,
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
				}}
			>
				{name}
			</M3eHeading>
		</div>
	);
}
