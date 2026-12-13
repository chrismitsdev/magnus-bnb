'use client'

import {ContactHoneypot} from '@chrismitsdev/contact-mail/react'
import {
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
  SendHorizonal,
  UserIcon
} from 'lucide-react'
import {useActionState} from 'react'
import {Button} from '@/src/components/ui/button'
import {Input} from '@/src/components/ui/input'
import {Textarea} from '@/src/components/ui/textarea'
import {Typography} from '@/src/components/ui/typography'
import {type ContactFormActionState, contactFormAction} from '@/src/lib/actions'

const initialState: ContactFormActionState = {
  data: {
    fullName: '',
    email: '',
    phone: '',
    message: ''
  },
  errors: {},
  ok: null
}

function ContactForm() {
  const [state, action, isPending] = useActionState(
    contactFormAction,
    initialState
  )
  return (
    <div>
      <form
        action={action}
        noValidate
      >
        <ContactHoneypot />
        <Input
          name='fullName'
          autoComplete='name'
          placeholder='Ονοματεπώνυμο'
          defaultValue={state.data.fullName}
          disabled={isPending}
          error={state.errors.fullName}
          type='text'
          icon={UserIcon}
        />
        <Input
          name='email'
          autoComplete='email'
          placeholder='Email'
          defaultValue={state.data.email}
          disabled={isPending}
          error={state.errors.email}
          type='email'
          icon={MailIcon}
        />
        <Input
          name='phone'
          autoComplete='mobile tel'
          placeholder='Αριθμός τηλεφώνου'
          defaultValue={state.data.phone}
          disabled={isPending}
          error={state.errors.phone}
          type='tel'
          icon={PhoneIcon}
        />
        <Textarea
          name='message'
          placeholder='Το μήνυμά σας...'
          defaultValue={state.data.message}
          disabled={isPending}
          error={state.errors.message}
          icon={MessageCircleIcon}
        />
        <Button
          type='submit'
          className='w-full sm:w-auto'
          disabled={isPending}
          isLoading={isPending}
        >
          <span>Υποβολή</span>
          <SendHorizonal className='size-5' />
        </Button>
      </form>
      {state.ok && (
        <div className='mt-10 p-8 bg-green-950/50 border border-green-900 text-center rounded-md'>
          <Typography variant='small'>
            Η φόρμα υποβλήθηκε με επιτυχία.
          </Typography>
          <Typography variant='small'>
            Θα σας απαντήσουμε το συντομότερο δυνατό.
          </Typography>
        </div>
      )}
      {state.ok === false && state.type !== 'validation' && (
        <div
          className='mt-10 p-8 bg-red-950/50 border border-red-900 text-center rounded-md'
          role='alert'
        >
          <Typography variant='small'>
            {state.type === 'tooFast'
              ? 'Η φόρμα στάλθηκε πολύ γρήγορα. Περιμένετε λίγα δευτερόλεπτα και στείλτε την ξανά.'
              : state.type === 'rateLimited'
                ? 'Έχετε στείλει αρκετά μηνύματα σε σύντομο χρονικό διάστημα. Προσπαθήστε ξανά σε λίγα λεπτά.'
                : 'Η αποστολή απέτυχε λόγω τεχνικού προβλήματος. Δοκιμάστε ξανά αργότερα.'}
          </Typography>
        </div>
      )}
    </div>
  )
}

ContactForm.displayName = 'ContactForm'

export {ContactForm}
