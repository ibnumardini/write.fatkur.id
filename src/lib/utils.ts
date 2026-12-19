export function format(date: Date, formatString: string) {
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')

    const monthNames = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec'
    ]

    return formatString
        .replace('yyyy', year.toString())
        .replace('yy', String(year).slice(-2))
        .replace('LLL', monthNames[month])
        .replace('MM', String(month + 1).padStart(2, '0'))
        .replace('dd', String(day).padStart(2, '0'))
        .replace('d', day.toString())
        .replace('HH', hours)
        .replace('mm', minutes)
        .replace('ss', seconds)
}

export function getReadingTime(body: string): number {
    const words = body.trim().split(/\s+/).filter(Boolean).length
    return Math.max(1, Math.ceil(words / 200))
}

export function getLanguageLabel(lang: 'id' | 'en' = 'id'): string {
    return lang === 'en' ? 'English' : 'Bahasa Indonesia'
}

export function getExcerpt(body: string, explicitDescription?: string, maxLength = 150): string {
    if (explicitDescription?.trim()) return explicitDescription.trim()

    const lines = body
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith('#') && !line.startsWith('---') && !/^\[.+\]\(.+\)$/.test(line))

    const plain = lines
        .join(' ')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[*_`~>#]/g, '')
        .replace(/\s+/g, ' ')
        .trim()

    if (plain.length <= maxLength) return plain
    return `${plain.slice(0, maxLength).replace(/\s+\S*$/, '')}...`
}
