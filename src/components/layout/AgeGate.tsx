import React,{useState,useLayoutEffect,useRef} from 'react'
import {useGalleryStore} from '../../store/useGalleryStore'
export function AgeGate(){
 const ref=useRef<HTMLDialogElement>(null)
 const [declined,setDeclined]=useState(false)
 const verify=useGalleryStore(s=>s.verifyAge)
 useLayoutEffect(()=>{const el=ref.current!;el.showModal();return()=>el.close()},[])
 return <dialog ref={ref} className="age" onCancel={e=>e.preventDefault()} aria-labelledby="ageTitle">
   <div className="identity"><b>石</b>石小姐名酒荟</div>
   <h1 id="ageTitle">{declined?'感谢光临':'您已满 18 周岁吗？'}</h1>
   <p>{declined?'未满 18 周岁暂不可浏览。':'藏品图鉴仅供成年人浏览，展示实体门店藏品，不提供线上交易。'}</p>
   {declined?<button onClick={()=>setDeclined(false)}>重新确认</button>:<>
    <button onClick={()=>verify()}>已满 18 周岁，进入图鉴</button>
    <button onClick={()=>setDeclined(true)}>未满 18 周岁</button></>}
 </dialog>
}
