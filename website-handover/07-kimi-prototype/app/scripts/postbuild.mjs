import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const dist = resolve('dist')
await mkdir(resolve(dist, 'phoka-misuku'), { recursive: true })
await copyFile(resolve(dist, 'index.html'), resolve(dist, 'phoka-misuku', 'index.html'))
