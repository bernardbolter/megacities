#!/usr/bin/env node
/**
 * Build tiny woff2 subsets of Noto Sans title fonts from megacity titleNative strings.
 * Requires: pip install fonttools brotli (pyftsubset / pyftmerge via python3 -m fontTools.*)
 */
import { spawnSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const MEGACITIES_JSON = join(ROOT, 'src/data/megacities/megacities.json')
const FALLBACK_JSON = '/tmp/allMegacities.json'
const OUT_DIR = join(ROOT, 'public/fonts/title-glyphs')
const OUT_CSS = join(ROOT, 'public/fonts/title-glyphs.css')

/** @type {{ npmPackage: string; cssFamily: string; outFile: string }[]} */
const FAMILIES = [
  {
    npmPackage: '@fontsource/noto-sans-sc',
    cssFamily: 'Noto Sans SC Title',
    outFile: 'noto-sans-sc-title.woff2',
  },
  {
    npmPackage: '@fontsource/noto-sans-jp',
    cssFamily: 'Noto Sans JP Title',
    outFile: 'noto-sans-jp-title.woff2',
  },
  {
    npmPackage: '@fontsource/noto-sans-kr',
    cssFamily: 'Noto Sans KR Title',
    outFile: 'noto-sans-kr-title.woff2',
  },
  {
    npmPackage: '@fontsource/noto-sans-arabic',
    cssFamily: 'Noto Sans Arabic Title',
    outFile: 'noto-sans-arabic-title.woff2',
  },
  {
    npmPackage: '@fontsource/noto-sans-devanagari',
    cssFamily: 'Noto Sans Devanagari Title',
    outFile: 'noto-sans-devanagari-title.woff2',
  },
]

function loadTitleStrings() {
  let artworks
  let source
  if (existsSync(MEGACITIES_JSON)) {
    source = MEGACITIES_JSON
    artworks = JSON.parse(readFileSync(MEGACITIES_JSON, 'utf8'))
  } else if (existsSync(FALLBACK_JSON)) {
    source = FALLBACK_JSON
    artworks = JSON.parse(readFileSync(FALLBACK_JSON, 'utf8'))
  } else {
    throw new Error(
      `No data file found: expected ${MEGACITIES_JSON} or ${FALLBACK_JSON}`,
    )
  }

  const titles = []
  for (const entry of artworks) {
    if (entry.titleNative != null && String(entry.titleNative).length > 0) {
      titles.push(String(entry.titleNative))
    } else if (source === FALLBACK_JSON && entry.name != null) {
      titles.push(String(entry.name))
    } else if (entry.name != null) {
      titles.push(String(entry.name))
    }
  }

  if (titles.length === 0) {
    throw new Error(`No titleNative/name strings found in ${source}`)
  }

  return { titles, source }
}

function uniqueChars(titles) {
  const set = new Set()
  for (const t of titles) {
    for (const ch of t) set.add(ch)
  }
  return [...set].sort((a, b) => a.codePointAt(0) - b.codePointAt(0))
}

function assertFontTools() {
  const r = spawnSync(
    'python3',
    ['-m', 'fontTools.subset', '--help'],
    { encoding: 'utf8' },
  )
  if (r.status !== 0) {
    throw new Error(
      'fonttools not found. Install with: pip3 install fonttools brotli',
    )
  }
}

/** Fontsource splits CJK into numeric chunks; use unicode-block subsets only. */
function listSourceWoff2(npmPackage) {
  const filesDir = join(ROOT, 'node_modules', npmPackage, 'files')
  if (!existsSync(filesDir)) {
    throw new Error(`Missing ${npmPackage}. Run npm install ${npmPackage}`)
  }
  const chunkRe = /-\d+-400-normal\.woff2$/
  return readdirSync(filesDir)
    .filter(
      (f) => f.endsWith('-400-normal.woff2') && !chunkRe.test(f),
    )
    .sort()
    .map((f) => join(filesDir, f))
}

function subsetOne(sourcePath, text, destPath) {
  const args = [
    '-m',
    'fontTools.subset',
    sourcePath,
    `--text=${text}`,
    `--output-file=${destPath}`,
    '--flavor=woff2',
    '--layout-features=*',
    '--glyph-names',
    '--symbol-cmap',
    '--legacy-cmap',
    '--notdef-glyph',
    '--notdef-outline',
    '--recommended-glyphs',
    '--name-IDs=*',
    '--name-legacy',
    '--name-languages=*',
  ]
  const r = spawnSync('python3', args, { encoding: 'utf8' })
  if (r.status !== 0) {
    return { ok: false, stderr: r.stderr || r.stdout }
  }
  if (!existsSync(destPath)) return { ok: false, stderr: 'no output file' }
  const size = statSync(destPath).size
  if (size < 400) {
    rmSync(destPath, { force: true })
    return { ok: false, stderr: 'empty subset' }
  }
  return { ok: true, size }
}

function mergeWoff2(parts, destPath) {
  const args = ['-m', 'fontTools.merge', ...parts, `--output-file=${destPath}`]
  const r = spawnSync('python3', args, { encoding: 'utf8' })
  if (r.status !== 0) {
    throw new Error(`pyftmerge failed: ${r.stderr || r.stdout}`)
  }
}

function buildFamilySubset({ npmPackage, outFile }, text, workDir) {
  const sources = listSourceWoff2(npmPackage)
  const parts = []

  for (const src of sources) {
    const base = src.split('/').pop().replace(/\.woff2$/, '')
    const part = join(workDir, `${base}-part.woff2`)
    const result = subsetOne(src, text, part)
    if (result.ok) parts.push(part)
  }

  const outPath = join(OUT_DIR, outFile)
  if (parts.length === 0) {
    throw new Error(`No glyphs subsetted for ${npmPackage}`)
  }
  if (parts.length === 1) {
    copyFileSync(parts[0], outPath)
  } else {
    mergeWoff2(parts, outPath)
  }
  return statSync(outPath).size
}

function writeCss() {
  const blocks = FAMILIES.map(
    ({ cssFamily, outFile }) => `@font-face {
  font-family: '${cssFamily}';
  font-style: normal;
  font-display: swap;
  font-weight: 400;
  src: url('/fonts/title-glyphs/${outFile}') format('woff2');
}`,
  ).join('\n\n')

  writeFileSync(
    OUT_CSS,
    `/* Auto-generated by scripts/build-title-font-subsets.mjs — do not edit. */\n${blocks}\n`,
  )
}

function main() {
  assertFontTools()
  const { titles, source } = loadTitleStrings()
  const chars = uniqueChars(titles)
  const text = chars.join('')

  console.log(`Data: ${source}`)
  console.log(`Titles: ${titles.length}, unique characters: ${chars.length}`)

  mkdirSync(OUT_DIR, { recursive: true })
  const workDir = join(tmpdir(), `megacities-title-glyphs-${process.pid}`)
  mkdirSync(workDir, { recursive: true })

  const results = []
  try {
    for (const family of FAMILIES) {
      process.stdout.write(`Subsetting ${family.npmPackage}… `)
      const bytes = buildFamilySubset(family, text, workDir)
      console.log(`${bytes} bytes → ${family.outFile}`)
      results.push({ file: join('public/fonts/title-glyphs', family.outFile), bytes })
    }
  } finally {
    rmSync(workDir, { recursive: true, force: true })
  }

  writeCss()
  console.log(`Wrote ${OUT_CSS}`)

  console.log('\n--- Summary ---')
  console.log(`Character count: ${chars.length}`)
  for (const { file, bytes } of results) {
    console.log(`${file}\t${bytes}`)
  }
}

main()