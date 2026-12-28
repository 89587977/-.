import React from 'react'
import {BookOpen,MessageCircle,ShoppingBag,Volume2,VolumeX} from 'lucide-react'
import {useGalleryStore} from '../../store/useGalleryStore'

export function TopNav({storeName}:{storeName:string}){
  const {inquiryItems,setShowInquiry,setShowContact,setShowGuides,toggleSound,soundEnabled}=useGalleryStore()
  const count=inquiryItems.reduce((n,item)=>n+item.quantity,0)
  return <header className="toolbar"><div className="wrap">
    <div className="identity"><b>石</b><span>{storeName}</span></div>
    <div className="actions">
      <button onClick={()=>setShowGuides(true)} aria-label="品鉴指南"><BookOpen/><span>指南</span></button>
      <button onClick={()=>setShowContact(true)} aria-label="联系石小姐"><MessageCircle/><span>联系</span></button>
      <button onClick={toggleSound} aria-pressed={soundEnabled} aria-label={soundEnabled?'关闭音乐':'开启音乐'}>{soundEnabled?<Volume2/>:<VolumeX/>}</button>
      <button onClick={()=>setShowInquiry(true)} aria-label={'意向清单，'+count+'件'}><ShoppingBag/><span>清单</span>{count>0&&<strong>{count}</strong>}</button>
    </div>
  </div></header>
}
