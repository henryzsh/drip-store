export function formatPriceParts(value) {
    const formatted = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value)

    const match = formatted.match(/^(\D+)\s?(\d+)(,\d{2})$/)
    return {
        symbol: match?.[1] || '',
        integer: match?.[2] || '',
        cents: match?.[3] || '',
    }
}
