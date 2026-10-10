import { fileURLToPath } from 'node:url';

const workspaceDirectory: string = fileURLToPath(
	new URL('./workspace/', import.meta.url),
);

export function getWorkspaceDirectory(): string {
	return workspaceDirectory;
}
