import { Check, Info } from 'lucide-react';

type CheckListProps = {
  items: string[];
  /** Points to weigh up, not things you get. */
  caution?: boolean;
};

export default function CheckList({ items, caution = false }: CheckListProps) {
  const Icon = caution ? Info : Check;

  return (
    <ul className="space-y-2">
      {items.map(item => (
        <li
          key={item}
          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          <Icon
            className={`mt-1 h-4 w-4 shrink-0 ${
              caution
                ? 'text-orange-700 dark:text-orange-300'
                : 'text-teal-800 dark:text-teal-300'
            }`}
            aria-hidden
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
