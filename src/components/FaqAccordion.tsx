'use client'

import * as Accordion from '@radix-ui/react-accordion'
import { aText, aBorderHover, cx, type AccentKey } from '@/blocks/shared/styles'

type Item = { id?: string | null; question: string; answer: string }

/** Radix Accordion — keyboard/ARIA for free, animated via data-state. */
export default function FaqAccordion({
  items,
  accentKey = 'cyan',
}: {
  items: Item[]
  accentKey?: AccentKey
}) {
  if (!items.length) return null
  return (
    <Accordion.Root type="single" collapsible className="mt-7 flex flex-col gap-3">
      {items.map((item, i) => (
        <Accordion.Item
          key={item.id || i}
          value={item.id || String(i)}
          className={cx(
            'rounded-xl border border-white/10 bg-white/[0.02] transition-colors duration-200',
            aBorderHover(accentKey),
          )}
        >
          <Accordion.Header asChild>
            <h3 className="m-0">
              <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left text-lg font-semibold text-ink focus-visible:outline-2 focus-visible:outline-neon-cyan">
                {item.question}
                <span
                  aria-hidden
                  className={cx(
                    'shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180',
                    aText(accentKey),
                  )}
                >
                  ▾
                </span>
              </Accordion.Trigger>
            </h3>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
            <p className="px-5 pb-5 leading-relaxed text-muted-2">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
