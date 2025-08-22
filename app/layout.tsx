import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "مؤسسة عين المعرفة",
	description: "مؤسسة عين المعرفة",
	generator: "مؤسسة عين المعرفة",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
