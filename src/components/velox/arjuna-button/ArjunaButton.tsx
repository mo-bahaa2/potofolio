'use client';
import {useEffect,useRef,type CSSProperties,type MouseEventHandler} from 'react';
import * as Motion from 'motion';
import {initArjunaButton} from './initArjunaButton.js';
import './ArjunaButton.css';
export type ArjunaButtonProps = {
  label?: string;
  hoverLabel?: string;
  accessibleLabel?: string;
  avatarSrc?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  style?: CSSProperties;
};
export function ArjunaButton({label='BOOK A CALL',hoverLabel="LET'S TALK!",accessibleLabel='Book a call',avatarSrc='/velox-media/media/20261014/arjuna/avatar.png',disabled=false,onClick,className='',style}:ArjunaButtonProps){
  const button=useRef<HTMLButtonElement>(null);
  useEffect(()=>{if(button.current&&!disabled)return initArjunaButton(button.current,Motion)},[disabled,hoverLabel]);
  return (
    <button ref={button} type="button" className={`arjuna-button ${className}`} style={style} aria-label={accessibleLabel} disabled={disabled} onClick={onClick}>
      <span className="arjuna-button__bg" aria-hidden="true" />
      <span className="arjuna-button__mask" aria-hidden="true">
        <span className="arjuna-button__label">{label}</span>
      </span>
      <span className="arjuna-button__overlay" aria-hidden="true">
        <span className="arjuna-button__circle arjuna-button__avatar">
          <img src={avatarSrc} width="50" height="50" alt="" draggable={false} />
        </span>
        <span className="arjuna-button__circle arjuna-button__you">YOU</span>
        <span className="arjuna-button__plus">+</span>
        <span className="arjuna-button__hover-label">
          {hoverLabel.split(' ').map((word,index)=><span key={index}>{`${word} `}</span>)}
        </span>
      </span>
    </button>
  );
}
