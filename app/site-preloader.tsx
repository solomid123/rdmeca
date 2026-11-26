'use client';

import {useEffect,useRef,useState} from 'react';

// The supplied GIF has 146 frames and a complete cycle lasts 4,870 ms.
const ANIMATION_DURATION_MS=4870;
const LOAD_TIMEOUT_MS=15000;

export default function SitePreloader({lang}:{lang:'fr'|'en'}) {
  const [visible,setVisible]=useState(true);
  const image=useRef<HTMLImageElement>(null);

  useEffect(()=>{
    if(!visible)return;
    const content=document.getElementById('site-content');
    const wasInert=content?.inert??false;
    if(content)content.inert=true;

    let cancelled=false;
    let animationStarted=false;
    let animationComplete=false;
    let pageReady=document.readyState==='complete';
    let fontsReady=false;
    let animationTimer:ReturnType<typeof setTimeout>|undefined;

    const finish=()=>{
      if(!cancelled&&animationComplete&&pageReady&&fontsReady)setVisible(false);
    };
    const onImageLoad=()=>{
      if(animationStarted)return;
      animationStarted=true;
      // Start after image load, including when it is already in the browser cache.
      animationTimer=setTimeout(()=>{animationComplete=true;finish();},ANIMATION_DURATION_MS);
    };
    const onImageError=()=>{if(!cancelled)setVisible(false);};
    const onPageLoad=()=>{pageReady=true;finish();};
    const element=image.current;
    element?.addEventListener('load',onImageLoad);
    element?.addEventListener('error',onImageError);
    window.addEventListener('load',onPageLoad);
    if(element?.complete){
      if(element.naturalWidth>0)onImageLoad();
      else onImageError();
    }
    void document.fonts.ready.then(()=>{
      if(cancelled)return;
      fontsReady=true;
      finish();
    });
    // A failed request must never leave the website permanently covered.
    const timeout=setTimeout(()=>{
      if(!animationStarted){onImageError();return;}
      pageReady=true;
      fontsReady=true;
      finish();
    },LOAD_TIMEOUT_MS);

    return ()=>{
      cancelled=true;
      clearTimeout(animationTimer);
      clearTimeout(timeout);
      element?.removeEventListener('load',onImageLoad);
      element?.removeEventListener('error',onImageError);
      window.removeEventListener('load',onPageLoad);
      if(content)content.inert=wasInert;
    };
  },[visible]);

  if(!visible)return null;
  return <div className="site-preloader" role="status" aria-live="polite" aria-label={lang==='fr'?'Chargement du site R&D MECA':'Loading the R&D MECA website'}>
    <img ref={image} src="/assets/rdmeca-loading.gif" alt="" width="800" height="800" loading="eager" fetchPriority="high"/>
  </div>;
}
