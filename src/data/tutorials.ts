// Sidereal's tutorial videos, listed on /sidereal/tutorials/ in the order to watch them. A video's files are in
// public/sidereal/tutorials: <slug>.mp4, and <slug>.jpg, the frame shown before it plays. They are recorded from the
// app, with a voice saying what the captions say, by marketing/tools/capture/tutorial-videos.mjs in Sidereal's source
// repository, which writes both files; the MCP server's (mcp), captions alone, by mcp-video.mjs beside it.

export interface Tutorial {
	/** Names the video's files, and its place on the page (/sidereal/tutorials/#slug). */
	slug: string;
	title: string;
	description: string;
	/** How long it plays, in seconds. */
	seconds: number;
	/** The video's size, in pixels. */
	width: number;
	height: number;
	/** The day it was added. */
	date: Date;
}

export const tutorials: Tutorial[] = [
	{
		slug: 'getting-around',
		title: 'Getting around the graph',
		description: "Read the commit graph, open a commit's details and diffs, move through the history, and find commits with the filters.",
		seconds: 80,
		width: 1920,
		height: 1200,
		date: new Date('2026-11-15'),
	},
	{
		slug: 'committing',
		title: 'Committing and syncing',
		description: 'Commit with the commit form and its receipt, push with the push card, stash changes you are not ready to commit, pull, and pop the stash.',
		seconds: 78,
		width: 1920,
		height: 1200,
		date: new Date('2026-11-15'),
	},
	{
		slug: 'pulling',
		title: 'Pulling with a plan',
		description: "Pull shows in the graph what it will do before anything changes: the commits it brings in, where your own commit goes, and a forecast of the conflict with your uncommitted edit, which an AI agent resolves. Then a receipt says what happened, with Push and Undo.",
		seconds: 84,
		width: 1920,
		height: 1200,
		date: new Date('2026-12-17'),
	},
	{
		slug: 'hunk-staging',
		title: 'Staging one hunk at a time',
		description: 'In the desktop app, stage one hunk of a file at a time, leaving its other changes for a later commit.',
		seconds: 106,
		width: 1920,
		height: 1200,
		date: new Date('2026-11-15'),
	},
	{
		slug: 'edit-commit-message',
		title: "Editing a commit's message",
		description: "Fix the message of a commit you haven't pushed, even with more commits on top of it, and change its author and committer if you need to: no rebase to step through, and the commits on top keep their changes and authors under new SHA-1s.",
		seconds: 77,
		width: 1920,
		height: 1200,
		date: new Date('2026-11-25'),
	},
	{
		slug: 'branches',
		title: 'Branches, merging and cherry-picking',
		description: 'Create and check out branches, merge and cherry-pick by dragging in the graph, and revert a commit, each with Undo.',
		seconds: 67,
		width: 1920,
		height: 1200,
		date: new Date('2026-11-15'),
	},
	{
		slug: 'rebasing',
		title: 'Rebasing by dragging a branch',
		description: "Drag a branch onto main and rebase it: the plan says what will happen and previews it in the graph, a dry run forecasts conflicts, each commit gets an action (here a typo fix squashed in with Fixup), and the commits fly to their new places. Then Undo puts the branch back.",
		seconds: 84,
		width: 1920,
		height: 1200,
		date: new Date('2026-12-17'),
	},
	{
		slug: 'undoing',
		title: 'Undo for everyday actions',
		description: "Take back a hard reset and a deleted branch, actions Git has no undo for: the toolbar's Undo lists the recent changes, each with an Undo of its own, and Ctrl+Z undoes the latest.",
		seconds: 64,
		width: 1920,
		height: 1200,
		date: new Date('2026-12-17'),
	},
	{
		slug: 'worktrees-submodules',
		title: 'Worktrees and submodules',
		description: "Create a worktree and open it, and follow a submodule's change into its own history.",
		seconds: 88,
		width: 1920,
		height: 1200,
		date: new Date('2026-11-15'),
	},
	{
		slug: 'submodule-state',
		title: 'When a submodule is out of step',
		description: 'What the desktop app shows when a submodule is on another commit than its repository records, or has changes of its own, and how to put it right.',
		seconds: 92,
		width: 1920,
		height: 1200,
		date: new Date('2026-11-23'),
	},
	{
		slug: 'rebasing-submodules',
		title: 'Rebasing over submodules',
		description: 'In the desktop app, rebase a branch whose commits move a submodule that main moved too: rebase the submodule along with it, leave it out, or resolve each stop yourself with Rebase Submodule. Then one click does it all, with an AI agent resolving the conflicts in its files.',
		seconds: 111,
		width: 1920,
		height: 1200,
		date: new Date('2026-12-16'),
	},
	{
		slug: 'mcp',
		title: "The MCP app: the graph in your AI agent's chat",
		description: "Sidereal's MCP app shows your repository in the conversation with an AI agent and plays each git operation as it happens: a commit, a merge, and the bar that steps back and forth through them. Then a commit's details, the smaller view of the latest commands, and how to add it to your agent.",
		seconds: 69,
		width: 1920,
		height: 1200,
		date: new Date('2026-12-08'),
	},
];

/** "1 min 18 s" */
export function formatLength(seconds: number): string {
	const minutes = Math.floor(seconds / 60);
	const rest = seconds % 60;
	return [minutes > 0 ? `${minutes} min` : '', rest > 0 || minutes === 0 ? `${rest} s` : ''].filter((part) => part !== '').join(' ');
}
