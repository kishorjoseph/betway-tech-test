import React from "react";

type VisibleProps = {
	when: boolean;
	children: React.ReactNode;
};

const Visible: React.FC<VisibleProps> = ({ when, children }) => {
	return <>{when ? children : null}</>;
};

export default Visible;
