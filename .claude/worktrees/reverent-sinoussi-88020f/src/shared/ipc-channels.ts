export const IPC_CHANNELS = {
  app: {
    getVersion: 'app:get-version',
  },
  config: {
    get: 'config:get',
    set: 'config:set',
  },
  dialog: {
    selectFolder: 'dialog:select-folder',
  },
} as const

// 逐组取出叶子值再联合，避免 keyof 对联合类型取交集得到 never
type LeafChannels<T> = { [K in keyof T]: T[K][keyof T[K]] }[keyof T]

export type IpcChannel = LeafChannels<typeof IPC_CHANNELS>
