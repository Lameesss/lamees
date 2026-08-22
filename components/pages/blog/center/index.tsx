import React from "react";
export default function Center({ children }: { children: React.ReactNode }) {
	return <p style={{ textAlign: "center" }}>{children}</p>;
}
