import { useEffect } from "react";

import { M3eSnackbar } from "@m3e/react/snackbar";

import SearchContext from "@/contexts/SearchContext";
import ThemeContext from "@/contexts/ThemeContext";
import UIContext from "@/contexts/UIContext";
import WallpaperContext from "@/contexts/WallpaperContext";
import WidgetContext from "@/contexts/WidgetContext";

import flushOnConnectDev from "@/utils/flushOnConnectDev";

import AppBar from "@/components/surfaces/AppBar";
import Drawer from "@/components/surfaces/Drawer";
import ThemeWrapper from "@/components/theme/ThemeWrapper";
import Widgets from "@/components/layout/Widgets";

if (import.meta.env.DEV) {
	flushOnConnectDev(["m3e-select", "m3e-input-chip-set", "m3e-date-input"]);
}

export default function App() {
	useEffect(() => {
		const handleError = (e) => {
			M3eSnackbar.open(e.detail);
		};

		window.addEventListener("MNTerror", handleError);
		return () => window.removeEventListener("MNTerror", handleError);
	}, []);

	return (
		<WidgetContext>
			<SearchContext>
				<WallpaperContext>
					<ThemeContext>
						<UIContext>
							<ThemeWrapper>
								<Drawer>
									<div
										style={{
											display: "flex",
											flexDirection: "column",
											height: "100%",
											width: "100%",
										}}
									>
										<AppBar />
										<Widgets />
									</div>
								</Drawer>
							</ThemeWrapper>
						</UIContext>
					</ThemeContext>
				</WallpaperContext>
			</SearchContext>
		</WidgetContext>
	);
}
