export interface PhotoStorage {
  write(fileName: string, photo: Buffer): Promise<void>
  read(fileName: string): Promise<Buffer | null>
  remove(fileName: string): Promise<void>
}
