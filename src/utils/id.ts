export const generateId = (): string =>
    crypto.randomUUID ? crypto.randomUUID() : Date.now().toString();