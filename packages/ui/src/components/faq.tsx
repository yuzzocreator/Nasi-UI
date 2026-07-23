'use client'

import * as React from 'react'
import { cn } from '../lib/cn'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion'

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqProps extends React.HTMLAttributes<HTMLDivElement> {
  items: FaqItem[]
  type?: 'single' | 'multiple'
}

function Faq({ className, items, type = 'single', ...props }: FaqProps) {
  return (
    <div className={cn('w-full', className)} {...props}>
      {type === 'single' ? (
        <Accordion type="single" collapsible className="w-full">
          {items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <Accordion type="multiple" className="w-full">
          {items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  )
}

export { Faq }
