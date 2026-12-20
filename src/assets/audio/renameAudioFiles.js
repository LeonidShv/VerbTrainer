import fs from 'node:fs'
import path from 'node:path'

const audioDir = path.resolve('./result2')

function renameAudioFiles() {
  const files = fs.readdirSync(audioDir)

  for (const file of files) {
    const newFile = file.replace(/^audio_\d+_/, '')

    if (newFile === file) continue

    const oldPath = path.join(audioDir, file)
    const newPath = path.join(audioDir, newFile)

    fs.renameSync(oldPath, newPath)

    console.log(`${file} -> ${newFile}`)
  }
}

renameAudioFiles()