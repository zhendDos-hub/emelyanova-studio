"use client";
import {useState,useRef,useEffect} from "react";
import {navigation,panels} from "../content/site";
import {studio} from "../content/studio";

type Panel = keyof typeof panels;
export function Action({panel,children,className}:{panel:Panel,children:React.ReactNode,className?:string}){
  const dialog = useRef<HTMLDialogElement>(null);
  const info = panels[panel];
  if(panel==="book" && studio.bookingUrl) return <a className={className} href={studio.bookingUrl}>{children}</a>;
  return <>
    <button className={className} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>{children}</button>
    <dialog ref={dialog} aria-label={info.title} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <article>
        <button className="close" aria-label="Закрыть" onClick={()=>dialog.current?.close()}>×</button>
        <h2>{info.title}</h2><p>{info.text}</p>
        <a className="primary" href={studio.maps.url}>Студия на Яндекс Картах ↗</a>
      </article>
    </dialog>
  </>;
}

export function Menu(){
  const [open,setOpen]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!open)return;
    function close(e:Event){
      if(e instanceof KeyboardEvent && e.key!=="Escape")return;
      if(e instanceof PointerEvent && (e.target as Element).closest("header"))return;
      setOpen(false);
      if(e instanceof KeyboardEvent)toggle.current?.focus();
    }
    document.addEventListener("keydown",close);
    document.addEventListener("pointerdown",close);
    return ()=>{document.removeEventListener("keydown",close);document.removeEventListener("pointerdown",close)};
  },[open]);
  return <>
    <button ref={toggle} className="toggle" aria-expanded={open} aria-controls="menu" aria-label="Меню" onClick={()=>setOpen(!open)}><span/><span/></button>
    <nav id="menu" className={open?"open":""} onClick={e=>{if((e.target as Element).closest("a, .close"))setOpen(false)}}>
      {navigation.map(item=>"panel" in item?
        <Action key={item.label} panel={item.panel}>{item.label}</Action>:
        <a key={item.label} href={item.href}>{item.label}</a>)}
    </nav>
  </>;
}
