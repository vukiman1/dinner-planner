interface RememberedRequest<Data> {
  readonly load: () => Promise<Data>
  readonly reload: () => Promise<Data>
  readonly forget: () => void
}

interface RememberedResponse<Data> {
  readonly data: Promise<Data>
  readonly expiresAt: number
}

export function rememberRequest<Data>(
  request: () => Promise<Data>,
  maxAgeMs: number,
): RememberedRequest<Data> {
  let remembered: RememberedResponse<Data> | null = null

  function forget(): void {
    remembered = null
  }

  function reload(): Promise<Data> {
    const data = request()
    remembered = { data, expiresAt: Date.now() + maxAgeMs }
    data.catch(() => {
      if (remembered?.data === data) forget()
    })
    return data
  }

  function load(): Promise<Data> {
    return remembered && Date.now() < remembered.expiresAt ? remembered.data : reload()
  }

  return { load, reload, forget }
}
