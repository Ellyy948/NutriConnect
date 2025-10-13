export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return ''
  let output = input.replace(/<script\b[^>]*>([\S\s]*?)<\/script>/gim, '')
    output = output.replace(/\s*on\w+\s*=\s*(['"]).*?\1/gim, '')
    output = output.replace(/</g, '&lt;').replace(/>/g, '&gt;')
    return output
}