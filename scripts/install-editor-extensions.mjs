import { execSync } from 'node:child_process'

const EXTENSIONS = ['biomejs.biome']
const EDITORS = ['cursor', 'code']

function commandExists(command) {
	try {
		const check =
			process.platform === 'win32' ? `where ${command}` : `command -v ${command}`
		execSync(check, { stdio: 'ignore' })
		return true
	} catch {
		return false
	}
}

function installExtensions(editor) {
	for (const extension of EXTENSIONS) {
		try {
			console.log(`Installing ${extension} for ${editor}...`)
			execSync(`${editor} --install-extension ${extension}`, { stdio: 'inherit' })
		} catch {
			console.warn(`Could not install ${extension} for ${editor}.`)
		}
	}
}

const availableEditor = EDITORS.find(commandExists)

if (!availableEditor) {
	console.log(
		'Cursor/VS Code CLI not found. Install the Biome extension manually from the marketplace.',
	)
	process.exit(0)
}

installExtensions(availableEditor)
