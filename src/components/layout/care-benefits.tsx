'use client';

import Image from 'next/image';
import { useId, useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';

type Benefit = { title: string; description: string; icon: ReactNode; photo: string };

export function CareBenefits({
  items,
  heading,
  label,
}: {
  items: Benefit[];
  heading: ReactNode;
  label: string;
}) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  return (
    <section className="care-benefits">
      <div className="benefit-photo">
        <Image
          key={items[selected].photo}
          src={'/' + items[selected].photo + '.webp'}
          fill
          alt=""
        />
        <span aria-hidden="true">
          0{selected + 1} <i /> 0{items.length}
        </span>
      </div>
      <div className="benefit-copy">
        <p className="care-label">{label}</p>
        <h2>{heading}</h2>
        {items.map(({ title, description, icon }, index) => {
          const active = selected === index;
          return (
            <div key={title} className="benefit-row">
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-disabled={active}
                  aria-controls={id + index}
                  onClick={() => setSelected(index)}
                >
                  {icon}
                  {title}
                  <Plus size={20} aria-hidden />
                </button>
              </h3>
              <p id={id + index} hidden={!active}>
                {description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
