import { useRef } from "react";

import {
	M3eExpandableListItem,
	M3eListOption,
	M3eSelectionList,
} from "@m3e/react/list";

import {
	EventRepeat,
	Image,
	Pace,
	TabRecent,
	UploadFile,
	Wallpaper,
	WallpaperSlideshow,
} from "@nine-thirty-five/material-symbols-react/rounded";

import SiNasa from "@icons-pack/react-simple-icons/icons/SiNasa";

import useWallpaper from "@/hooks/context/useWallpaper";

import WidgetSwitch from "@/components/switches/WidgetSwitch";

const EXPANDABLE_LAST_ITEM_STYLE = {
	"--_list-item-bottom-container-shape":
		"var(--_expandable-list-item-bottom-container-shape)",
	"--_list-item-bottom-container-shape-family-end-start":
		"var(--_expandable-list-item-bottom-container-shape-family-end-start)",
	"--_list-item-bottom-container-shape-family-end-end":
		"var(--_expandable-list-item-bottom-container-shape-family-end-end)",
};

export default function WallpaperItem() {
	const {
		apodIncludeVideo,
		wallpaperRefreshRate,
		setWallpaperRefreshRate,
		wallpaperSource,
		setApodIncludeVideo,
		setWallpaperSource,
	} = useWallpaper();

	const fileInputRef = useRef(null);

	const handleFileUpload = async (event) => {
		const file = event.target.files[0];
		if (!file) return;

		try {
			const cache = await caches.open("MNTwallpaperCache");
			await cache.put(
				"https://mnt.local/custom-wallpaper",
				new Response(file),
			);
			setWallpaperSource("custom");
		} catch (error) {
			console.error("Failed to save custom wallpaper", error);
		} finally {
			event.target.value = "";
		}
	};

	return (
		<M3eExpandableListItem>
			<Wallpaper size={24} slot="leading" />
			Wallpaper
			<div slot="items">
				<input
					accept="image/*"
					onChange={handleFileUpload}
					ref={fileInputRef}
					style={{ display: "none" }}
					type="file"
				/>
				<M3eExpandableListItem>
					<Image size={24} slot="leading" />
					Source
					<M3eSelectionList
						onChange={(e) => {
							if (e.target.value && e.target.value !== "custom") {
								setWallpaperSource(e.target.value);
							}
						}}
						slot="items"
					>
						<M3eListOption
							selected={wallpaperSource === "random"}
							value="random"
						>
							<WallpaperSlideshow slot="leading" size={24} />
							Random
						</M3eListOption>

						<M3eListOption
							selected={wallpaperSource === "apod"}
							value="apod"
						>
							<SiNasa slot="leading" size={24} />
							Astronomy Picture of the Day
						</M3eListOption>

						<M3eListOption
							onBeforeInput={(e) => e.preventDefault()}
							onClick={() => fileInputRef.current?.click()}
							selected={wallpaperSource === "custom"}
							style={EXPANDABLE_LAST_ITEM_STYLE}
							value="custom"
						>
							<UploadFile slot="leading" size={24} />
							Upload Custom
						</M3eListOption>
					</M3eSelectionList>
				</M3eExpandableListItem>

				{wallpaperSource === "random" && (
					<M3eExpandableListItem>
						<WallpaperSlideshow size={24} slot="leading" />
						Refresh Rate
						<M3eSelectionList
							onChange={(e) => {
								if (e.target.value) {
									setWallpaperRefreshRate(e.target.value);
								}
							}}
							slot="items"
						>
							<M3eListOption
								selected={wallpaperRefreshRate === "newTab"}
								value="newTab"
							>
								<TabRecent slot="leading" size={24} />
								New Tab
							</M3eListOption>
							<M3eListOption
								selected={wallpaperRefreshRate === "hourly"}
								value="hourly"
							>
								<Pace slot="leading" size={24} />
								Hourly
							</M3eListOption>
							<M3eListOption
								selected={wallpaperRefreshRate === "daily"}
								style={EXPANDABLE_LAST_ITEM_STYLE}
								value="daily"
							>
								<EventRepeat slot="leading" size={24} />
								Daily
							</M3eListOption>
						</M3eSelectionList>
					</M3eExpandableListItem>
				)}
				{wallpaperSource === "apod" && (
					<WidgetSwitch
						checked={apodIncludeVideo}
						label="Include Videos"
						onChange={setApodIncludeVideo}
					/>
				)}
			</div>
		</M3eExpandableListItem>
	);
}
