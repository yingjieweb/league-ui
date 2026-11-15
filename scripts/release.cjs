const { spawnSync } = require('child_process')
const { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require('fs')
const { tmpdir } = require('os')
const { join, resolve } = require('path')

const root = resolve(__dirname, '..')
const manifest = require('../package.json')
const [channel, ...flags] = process.argv.slice(2)
const targets = {
  npm: { name: 'league-ui', registry: 'https://registry.npmjs.org' },
  github: { name: manifest.name, registry: 'https://npm.pkg.github.com' },
}

if (!Object.hasOwn(targets, channel) || flags.length > 1 ||
    (flags.length === 1 && flags[0] !== '--dry-run')) {
  console.error('Usage: npm run release -- <npm|github> [--dry-run]')
  process.exit(1)
}

const { name, registry } = targets[channel]
const dryRun = flags[0] === '--dry-run'
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'

function runNpm(args, cwd) {
  const result = spawnSync(npm, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(`npm ${args[0]} failed (${result.signal || result.status})`)
}

let stage
try {
  console.log(`${dryRun ? 'Previewing' : 'Publishing'} ${name}@${manifest.version} to ${registry}`)
  runNpm(['run', 'build:ui'], root)

  for (const file of [manifest.main, 'dist/league-ui.css']) {
    if (!existsSync(join(root, file))) throw new Error(`Build output is missing ${file}`)
  }

  stage = mkdtempSync(join(tmpdir(), 'league-ui-release-'))
  for (const path of ['dist', 'src', 'public', 'README.md', 'LICENSE', 'vue.config.js', '.npmignore']) {
    cpSync(join(root, path), join(stage, path), { recursive: true })
  }

  const releaseManifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  releaseManifest.name = name
  releaseManifest.publishConfig = { registry }
  writeFileSync(join(stage, 'package.json'), JSON.stringify(releaseManifest, null, 2) + '\n')

  const args = ['publish', `--registry=${registry}`]
  if (dryRun) args.push('--dry-run')
  runNpm(args, stage)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  if (stage) rmSync(stage, { recursive: true, force: true })
}
