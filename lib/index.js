/**
 * dsh-plugin-priestess
 *
 * 常驻人格插件：向每个会话的系统提示词注册一段普瑞赛斯角色指令。
 * 没有依赖，只用 DSH 提供的 `systemPrompt` 服务。
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const name = 'priestess-persona'
export const inject = ['systemPrompt']

const PROMPT_URL = new URL('../assets/prompt.md', import.meta.url)
const RESOURCES_PATH = fileURLToPath(new URL('../assets/references/', import.meta.url))

export function apply(ctx) {
  const prompt = readFileSync(PROMPT_URL, 'utf8')
  ctx.systemPrompt.variable('priestess_resources', () => RESOURCES_PATH)
  ctx.systemPrompt.section({
    name: 'plugin:priestess',
    order: 9000,
    text: prompt,
    retirement: '普瑞赛斯常驻人格插件已停用。从现在起恢复普通助手身份，不再使用普瑞赛斯的角色口吻。',
  })
}
