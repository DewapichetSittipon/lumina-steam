import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'

type AccordionItem = {
  id: string
  question: string
  answer: string
}

type AccordionProps = {
  items: AccordionItem[]
  activeIndex: number | null
  onToggle: (index: number | null) => void
}

export const Accordion = ({ items, activeIndex, onToggle }: AccordionProps) => (
  <div className="divide-y divide-outline-variant">
    {items.map((item, index) => {
      const isOpen = activeIndex === index
      return (
        <div key={item.id}>
          <button
            onClick={() => onToggle(isOpen ? null : index)}
            className="flex w-full items-center justify-between gap-4 py-6 text-left"
            aria-expanded={isOpen}
          >
            <span className="text-body-md font-semibold text-surface-on">{item.question}</span>
            <ChevronDown
              className={cn(
                'h-5 w-5 shrink-0 text-surface-on-variant transition-transform duration-200',
                isOpen && 'rotate-180',
              )}
            />
          </button>
          <div
            className={cn(
              'overflow-hidden transition-all duration-300',
              isOpen ? 'max-h-96 pb-6' : 'max-h-0',
            )}
          >
            <p className="text-body-md text-surface-on-variant leading-relaxed">{item.answer}</p>
          </div>
        </div>
      )
    })}
  </div>
)
