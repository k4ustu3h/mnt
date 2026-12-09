import { useEffect, useState } from "react";

import { ThemeContextObj } from "@/hooks/context/useTheme";

import useLocalStorage from "@/hooks/useLocalStorage";

export default function ThemeContext({ children }) {
	const [iconShape, setIconShape] = useLocalStorage(
		"newTabIconShape",
		"square",
	);
	const [themeContrast, setThemeContrast] = useLocalStorage(
		"themeContrast",
		"standard",
	);
	const [themeScheme, setThemeScheme] = useLocalStorage(
		"themeScheme",
		"auto",
	);
	const [systemTheme, setSystemTheme] = useState(() =>
		window.matchMedia("(prefers-color-scheme: dark)").matches
			? "dark"
			: "light",
	);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = (e) =>
			setSystemTheme(e.matches ? "dark" : "light");

		mediaQuery.addEventListener("change", handleChange);
		return () => mediaQuery.removeEventListener("change", handleChange);
	}, []);

	const activeTheme = themeScheme === "auto" ? systemTheme : themeScheme;

	const value = {
		activeTheme,
		iconShape,
		setIconShape,
		setThemeContrast,
		setThemeScheme,
		themeContrast,
		themeScheme,
	};

	return (
		<ThemeContextObj.Provider value={value}>
			{children}
		</ThemeContextObj.Provider>
	);
}
