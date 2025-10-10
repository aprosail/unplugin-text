import match from "@/match"
import { createUnplugin } from "unplugin"

export interface Options {
  include?: string | string[]
  exclude?: string | string[]
}

export const unplugin = createUnplugin((options: Options) => {
  return {
    name: "unplugin-text",
    transform(code, id) {
      if (match(id, options.include, options.exclude)) return undefined
      return `export default \`${code.replaceAll("`", "\\`")}\``
    },
  }
})

export const vite = unplugin.vite
export const rollup = unplugin.rollup
export const rolldown = unplugin.rolldown
export const webpack = unplugin.webpack
export const esbuild = unplugin.esbuild
export const rspack = unplugin.rspack
export const farm = unplugin.farm
