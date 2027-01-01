import { Action } from '@/components/Action'
import { Photos } from '@/components/Photos'
import { Tape } from '@/components/Tape'

// The brick everything is made of: a title (on tape or not), a text, a bold note, links and buttons.
// Every field is optional.
export function Entry({ item, as: Title = 'h3', big, stretch, lang, content, className = '' }) {
  return (
    <div className={`flex flex-col gap-md ${className}`}>
      {item.title && (
        <Title className={`font-extrabold ${big ? 'text-display' : 'text-title'}`}>
          {item.tape ? <Tape bg={item.tape}>{item.title[lang]}</Tape> : item.title[lang]}
        </Title>
      )}
      {item.text && <p className={stretch ? 'text-balance' : ''}>{item.text[lang]}</p>}
      {item.note && <p className="font-bold">{item.note[lang]}</p>}
      {item.photos && <Photos photos={item.photos} lang={lang} />}
      {item.actions?.map((action, i) => (
        <Action key={i} action={action} big={big} stretch={stretch} lang={lang} content={content} />
      ))}
    </div>
  )
}
