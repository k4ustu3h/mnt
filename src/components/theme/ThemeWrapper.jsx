import { useState } from "react";
import { createPortal } from "react-dom";

import { M3eTheme } from "@m3e/react/theme";

import useTheme from "@/hooks/context/useTheme";
import useWallpaperTheme from "@/hooks/useWallpaperTheme";

import {
	getWallpaperData,
	getWallpaperRefreshRate,
} from "@/utils/wallpaper/storageManager";

import LoadingScreen from "@/components/loading/LoadingScreen";
import Wallpaper from "@/components/layout/Wallpaper";

export default function ThemeWrapper({ children }) {
	const { activeTheme, themeContrast } = useTheme();
	const { bgUrl, isVideo, themeColor, isLoading } = useWallpaperTheme();

	const [animateZoom] = useState(() => {
		const refreshRate = getWallpaperRefreshRate();
		if (refreshRate === "newTab") return true;

		const savedData = getWallpaperData();
		return Boolean(
			savedData?.timestamp && Date.now() - savedData.timestamp < 2000,
		);
	});

	const finalThemeColor = themeColor || "#2962ff";

	return (
		<>
			{createPortal(
				<M3eTheme
					color={finalThemeColor}
					contrast={themeContrast}
					motion="expressive"
					scheme={activeTheme}
				/>,
				document.body,
			)}
			{isLoading ? (
				<LoadingScreen bgUrl={bgUrl} isVideo={isVideo} />
			) : (
				<Wallpaper
					animateZoom={animateZoom}
					bgUrl={bgUrl}
					isVideo={isVideo}
				>
					{children}
				</Wallpaper>
			)}
		</>
	);
}
