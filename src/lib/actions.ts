'use server'

import {
  botSignal,
  clientIp,
  isSpamLike,
  isValidPhone,
  normalizePhone
} from '@chrismitsdev/contact-mail'
import {headers} from 'next/headers'
import {
  check,
  email,
  flatten,
  type InferOutput,
  maxLength,
  minLength,
  nonEmpty,
  object,
  pipe,
  safeParse,
  string,
  transform,
  trim
} from 'valibot'
import {EmailFormInternal} from '@/src/components/ui/email-form-internal'
import {contactMailer} from '@/src/lib/contact-mailer'

const stringMessage = 'Πρέπει να είναι γράμματα & αριθμοί'
const nonEmptyMessage = 'Υποχρεωτικό πεδίο'

const ContactFormSchema = object({
  fullName: pipe(
    string(stringMessage),
    trim(),
    nonEmpty(nonEmptyMessage),
    minLength(4, 'Tουλάχιστον 4 χαρακτήρες'),
    maxLength(50, 'Μέγιστο 50 χαρακτήρες')
  ),
  email: pipe(
    string(stringMessage),
    trim(),
    nonEmpty(nonEmptyMessage),
    email('Μη έγκυρη μορφή email')
  ),
  phone: pipe(
    string(stringMessage),
    trim(),
    nonEmpty(nonEmptyMessage),
    transform(normalizePhone),
    check(
      isValidPhone,
      'Μη έγκυρος αριθμός. Για εξωτερικό, βάλτε κωδικό χώρας (π.χ. +359)'
    )
  ),
  message: pipe(
    string(stringMessage),
    trim(),
    nonEmpty(nonEmptyMessage),
    check(
      (input) => !isSpamLike(input),
      'Βρέθηκε ανεπιθύμητο μήνυμα. Δοκιμάστε να αναδιατυπώσετε.'
    )
  )
})

type ContactFormData = InferOutput<typeof ContactFormSchema>
type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>
export type ContactFormActionState = {
  data: ContactFormData
  errors: ContactFormErrors
} & (
  | {ok: null}
  | {ok: true}
  | {ok: false; type: 'validation' | 'api' | 'rateLimited' | 'tooFast'}
)

export async function contactFormAction(
  _prevState: ContactFormActionState,
  formData: FormData
): Promise<ContactFormActionState> {
  // Hidden field filled in: only bots do that. Pretend success.
  const signal = botSignal(formData)
  if (signal === 'honeypot') {
    return {...successState}
  }

  const data = Object.fromEntries(formData) as ContactFormData
  const result = safeParse(ContactFormSchema, data)

  if (!result.success) {
    const issues = flatten<typeof ContactFormSchema>(result.issues)

    return {
      data,
      errors: {
        fullName: issues.nested?.fullName?.[0],
        email: issues.nested?.email?.[0],
        phone: issues.nested?.phone?.[0],
        message: issues.nested?.message?.[0]
      },
      ok: false,
      type: 'validation'
    }
  }

  // Sent within seconds of the form appearing: usually a bot, but autofill
  // can be that quick, so ask to send again rather than drop it
  if (signal === 'too-fast') {
    return {
      data: result.output,
      errors: {},
      ok: false,
      type: 'tooFast'
    }
  }

  // Resend, rate-limited per IP (3 per 10 minutes, 10 per day)
  const {fullName, email, phone, message} = result.output
  const sent = await contactMailer.send({
    ip: clientIp(await headers()),
    replyTo: email,
    fields: result.output,
    content: {
      react: EmailFormInternal(result.output),
      text: [
        'Νέα υποβολή φόρμας από το Magnus BnB:',
        '---------------------------------------',
        `Ονοματεπώνυμο: ${fullName}`,
        `Email: ${email}`,
        `Τηλέφωνο: ${phone}`,
        'Μήνυμα:',
        message
      ].join('\n')
    }
  })

  if (!sent.ok) {
    return {
      data: result.output,
      errors: {},
      ok: false,
      type: sent.reason === 'rate-limited' ? 'rateLimited' : 'api'
    }
  }

  return {...successState}
}

const successState: ContactFormActionState = {
  data: {
    fullName: '',
    email: '',
    phone: '',
    message: ''
  },
  errors: {},
  ok: true
}
