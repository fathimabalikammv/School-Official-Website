export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(date)
}

export function paragraphs(body) {
  return String(body || '')
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
}

export function contactLines(body) {
  const lines = { address: '', phone: '', email: '', hours: '' }
  for (const line of String(body || '').split('\n')) {
    const match = line.match(/^(Address|Phone|Email|Hours):\s*(.*)$/i)
    if (match) lines[match[1].toLowerCase()] = match[2].trim()
  }
  return lines
}

export function contentBlocks(body) {
  const blocks = []
  let prose = []
  let table = []

  function flushProse() {
    if (!prose.length) return
    blocks.push({ type: 'prose', lines: prose })
    prose = []
  }

  function flushTable() {
    if (!table.length) return
    blocks.push({ type: 'table', rows: table })
    table = []
  }

  for (const raw of String(body || '').split('\n')) {
    const line = raw.trim()
    if (!line) {
      flushProse()
      flushTable()
      continue
    }
    if (line.startsWith('|')) {
      flushProse()
      const cells = line.split('|').slice(1)
      if (line.endsWith('|')) cells.pop()
      table.push(cells.map((cell) => cell.trim()))
      continue
    }
    flushTable()
    prose.push(line)
  }
  flushProse()
  flushTable()
  return blocks
}

export function dashRows(body) {
  return String(body || '')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.includes(' — '))
    .map((line) => {
      const [lead, name, ...rest] = line.split(' — ')
      return { lead: lead.trim(), name: (name || '').trim(), rest: rest.join(' — ').trim() }
    })
    .filter((row) => row.lead && row.name)
}
