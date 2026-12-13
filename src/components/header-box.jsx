import React from 'react';

export default function HeaderBox({ title, subtitle }) {
  return (
    <div className='shadow-default w-max md:w-full min-w-0 h-max truncate rounded-independent smooth-radius transition-default flex flex-col p-4 py-3 outline-1 outline-border -outline-offset-2 gap-1 bg-secondary/40 hover:rotate-2 hover:scale-104'>
      <span className='text-text-secondary font-semibold truncate'>{title}</span>
      <span className='text-text-primary font-bold truncate'>{subtitle}</span>
    </div>
  );
}