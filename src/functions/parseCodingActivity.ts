import type { Activity } from "react-use-lanyard";

export const codingActivities = ["Visual Studio Code", "Code", "IntelliJ IDEA", "Android Studio"];

export function parseCodingActivity(activities?: Activity[]): string | null {
    if (!activities || activities.length === 0) return null;

    const vscodeActivity = activities?.find((activity) =>
        [
            "Visual Studio Code",
            "Code"
        ].includes(activity.name),
    );

    if (vscodeActivity) {
        // const workspaceRegex = /In (?<workspace>.*) - \d+ problems found/gi;
		// const fileRegex = /Working on (?<file>.*):\d+:\d+/gi;

		// const workspace = workspaceRegex.exec(vscodeActivity?.details || "")?.groups?.workspace;
		// const file = fileRegex.exec(vscodeActivity?.state || "")?.groups?.file;

		// const vscodeMessage =
		// 	vscodeActivity && workspace && file
		// 		? `Editing ${file} in ${workspace}`
		// 		: null;

        return vscodeActivity?.details || null;
    }

    const intellijActivity = activities?.find((activity) =>
        [
            "Android Studio",
            "IntelliJ IDEA"
        ].includes(activity.name),
    );

    if (intellijActivity) {
        return intellijActivity.state || null;
    }

    return null;
}