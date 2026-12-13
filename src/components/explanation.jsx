import React from 'react';
import GradualBlur from './gradual-blur'

export default function Explanation({ title, paragraph }) {
  return (
    <div className='w-full h-max min-h-60 flex flex-col gap-0'>
      <header className='w-full sticky top-0'>
        <h2 className='p-6 pb-3.5 w-full h-max z-100 
          md:px-10
          xl:px-40
          2xl:px-110'>{title}
        </h2>
        <GradualBlur
          position="top"
          height="9rem"
          strength={2}
          layers={8}
          curve="linear"
          exponential
          tint="transparent"
          autoHide
          target="parent"
          opacity={1}
          saturation={1}
          hoverIntensity={1}
          className='-z-10! absolute'
        />
      </header>
      <p className=' w-full p-6 h-max relative -z-1 text-lg leading-8
        md:px-10
        xl:px-40
        2xl:px-110'
        dangerouslySetInnerHTML={{ __html: paragraph }}
      />
    </div>
  );
}