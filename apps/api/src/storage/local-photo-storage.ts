import { mkdirSync } from 'node:fs'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { PhotoStorage } from './photo-storage'

export class LocalPhotoStorage implements PhotoStorage {
  constructor(private readonly directory: string) {
    mkdirSync(directory, { recursive: true })
  }

  async write(fileName: string, photo: Buffer): Promise<void> {
    await writeFile(join(this.directory, fileName), photo)
  }

  async read(fileName: string): Promise<Buffer | null> {
    try {
      return await readFile(join(this.directory, fileName))
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return null
      throw error
    }
  }

  async remove(fileName: string): Promise<void> {
    await rm(join(this.directory, fileName), { force: true })
  }
}
