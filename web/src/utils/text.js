
export function normalize(text) {
    if (!text) return '';
    return text.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

export function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
}


export const getFirstName = (name) => String(name ?? '').trim().split(/\s+/)[0];
