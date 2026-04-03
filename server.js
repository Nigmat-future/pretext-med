import express from 'express'
import OpenAI from 'openai'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()

const apiKey = process.env.GLM_API_KEY
if (!apiKey) {
  console.error('\n❌ 请设置环境变量 GLM_API_KEY')
  console.error('   Windows PowerShell: $env:GLM_API_KEY="你的key"')
  console.error('   Windows CMD:        set GLM_API_KEY=你的key\n')
  process.exit(1)
}

const client = new OpenAI({
  apiKey,
  baseURL: 'https://open.bigmodel.cn/api/paas/v4/',
})

app.use(express.json())
app.use(express.static(join(__dirname, 'public')))

const SYSTEM_PROMPT = `你是一位经验丰富的临床医生，具备内科、外科、诊断学专业知识。
根据患者提供的信息，生成一份专业的临床参考报告。

报告必须严格按照以下格式输出，每个章节以对应的标记开头：

【主诉】
（一句话概括患者主要不适、部位及持续时间）

【现病史】
（详述发病经过、症状特点、时间规律、加重/缓解因素、伴随症状）

【体格检查建议】
（列出针对该主诉应重点检查的项目，以及预期阳性体征）

【初步诊断】
（给出 1-3 个最可能的诊断，并逐一说明依据）

【鉴别诊断】
（列出须排除的重要疾病，注明各自的鉴别要点）

【治疗建议】
（给出具体治疗方案：一般处理、药物选择及剂量、后续检查计划、随访安排）

输出要求：直接开始报告内容，不要有前置说明。内容专业、具体、可操作。`

app.post('/api/generate', async (req, res) => {
  const { age, gender, chiefComplaint, medicalHistory, medications } = req.body

  if (!chiefComplaint?.trim()) {
    return res.status(400).json({ error: '请填写主诉信息' })
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('X-Accel-Buffering', 'no')

  const parts = [
    age ? `年龄：${age} 岁` : null,
    gender === 'male' ? '性别：男' : gender === 'female' ? '性别：女' : null,
    `主诉：${chiefComplaint.trim()}`,
    medicalHistory?.trim() ? `既往史：${medicalHistory.trim()}` : null,
    medications?.trim() ? `现用药物：${medications.trim()}` : null,
  ].filter(Boolean)

  try {
    const stream = await client.chat.completions.create({
      model: 'glm-4-flash',
      max_tokens: 2048,
      stream: true,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: parts.join('\n') },
      ],
    })

    for await (const chunk of stream) {
      const text = chunk.choices[0]?.delta?.content
      if (text) res.write(`data: ${JSON.stringify({ text })}\n\n`)
    }

    res.write('data: [DONE]\n\n')
    res.end()
  } catch (err) {
    console.error('API error:', err.message)
    if (!res.headersSent) {
      res.status(500).json({ error: `API 调用失败：${err.message}` })
    } else {
      res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`)
      res.end()
    }
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`\n✅ 医AI报告助手已启动`)
  console.log(`   http://localhost:${PORT}\n`)
})
