export const EMAIL = 'salzyff@gmail.com'
export const GITHUB_URL = 'https://github.com/salzyff'
export const GITHUB_HANDLE = 'salzyff'
export const WHATSAPP_NUMBER = '2347042785091'

const DEFAULT_MESSAGE = "Hi Salam, I saw your portfolio and I'd like to talk about a project."

export const whatsappLink = (message = DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const WHATSAPP_URL = whatsappLink()

export const projectEnquiryLink = (title) =>
  whatsappLink(`Hi Salam, I'd like a walkthrough of ${title}.`)
