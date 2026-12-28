import React,{useState,useMemo,useRef,useEffect,useLayoutEffect} from 'react'
import {Check,LayoutGrid,List,Plus,Search,SearchX,SlidersHorizontal,X} from 'lucide-react'
import {useGalleryStore} from '../../store/useGalleryStore'
import {CATEGORY_LABELS,type Product} from '../../types'
import {ProductArtwork} from '../common/ProductArtwork'

function Segment({items,value,change,label}:{items:string[],value:string,change:(s:string)=>void,label:string}){
  const index=Math.max(0,items.indexOf(value))
  return <div className="segment" role="group" aria-label={label} style={{gridTemplateColumns:'repeat('+items.length+',1fr)'}}>
    <i aria-hidden style={{width:'calc((100% - 6px) / '+items.length+')',transform:'translateX('+index*100+'%)'}}/>
    {items.map(s=><button key={s} aria-pressed={s===value} onClick={()=>change(s)}>{s}</button>)}
  </div>
}

export function CatalogView({products}:{products:Product[]}){
  const {setSelectedProduct,addInquiryItem,inquiryItems,setShowInquiry}=useGalleryStore()
  const [query,setQuery]=useState('')
  const [series,setSeries]=useState('全部')
  const [filter,setFilter]=useState('')
  const [list,setList]=useState(()=>{try{return localStorage.getItem('gallery-layout')==='list'}catch{return false}})
  const search=useRef<HTMLInputElement>(null)
  const main=useRef<HTMLElement>(null)
  const choices=useMemo(()=>['全部',...new Set(products.map(p=>p.series||CATEGORY_LABELS[p.category]))],[products])
  const categories=useMemo(()=>Array.from(new Set(products.map(p=>p.category))),[products])
  const results=useMemo(()=>{
    const q=query.trim().toLowerCase()
    return products.filter(p=>{
      if(series!=='全部'&&(p.series||CATEGORY_LABELS[p.category])!==series)return false
      if(filter==='gift'?!p.giftBox:filter!==''&&filter!==p.category&&filter!==p.priceDisplayMode)return false
      return !q||[p.name,p.brand,p.id,p.series,p.origin,...Object.values(p.specs),...p.flavorTags,...p.giftTags].join(' ').toLowerCase().includes(q)
    })
  },[products,query,filter,series])
  useLayoutEffect(()=>{if(main.current)main.current.scrollTop=0},[query,series,filter])
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{
      if(document.querySelector('dialog[open]'))return
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){
        e.preventDefault();search.current?.focus();search.current?.select()
      }
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[])
  const layout=(next:boolean)=>{
    setList(next)
    try{localStorage.setItem('gallery-layout',next?'list':'grid')}catch{}
    if(main.current)main.current.scrollTop=0
  }
  const reset=()=>{setFilter('');setSeries('全部');setQuery('');search.current?.focus()}
  return <main className="catalog" ref={main}>
    <div className="wrap title">
      <h1>藏品图鉴</h1>
      <div className="searchbox">
        <Search size={17}/><input ref={search} value={query} onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>{if(e.key==='Escape')setQuery('')}} aria-label="搜索藏品" placeholder="搜索名称、型号或编号"/>
        {query?<button onClick={()=>{setQuery('');search.current?.focus()}} aria-label="清除搜索"><X size={15}/></button>:<kbd>{typeof navigator!=='undefined'&&/Mac/.test(navigator.platform)?'⌘ F':'Ctrl F'}</kbd>}
      </div>
    </div>
    <div className="bar"><div className="wrap controls">
      <Segment label="藏品系列" items={choices} value={series} change={setSeries}/>
      <div className="options">
        <span role="status" className="count">{results.length} 件藏品</span>
        <label className="refine"><SlidersHorizontal size={15}/>
          <select value={filter} aria-label="筛选藏品" onChange={e=>setFilter(e.target.value)}>
            <option value="">全部类型</option>
            {categories.length>1&&categories.map(c=><option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
            {products.some(p=>p.giftBox)&&<option value="gift">礼盒装</option>}
            {products.some(p=>p.priceDisplayMode==='reference')&&<><option value="reference">参考价</option><option value="inquiry">私信询价</option></>}
          </select>
        </label>
        <div className="layouts" role="group" aria-label="排列方式">
          <button aria-label="网格视图" aria-pressed={!list} onClick={()=>layout(false)}><LayoutGrid/></button>
          <button aria-label="列表视图" aria-pressed={list} onClick={()=>layout(true)}><List/></button>
        </div>
      </div>
    </div></div>
    {results.length===0?<div className="nothing"><SearchX size={38}/><h2>没有找到符合条件的藏品</h2><button onClick={reset}>清除搜索和筛选</button></div>:
    <div className={'wrap results '+(list?'rows':'tiles')} key={series+filter+String(list)}>
      {results.map(p=>{
        const added=inquiryItems.find(item=>item.product.id===p.id)
        return <article key={p.id}>
          <button className="open" aria-label={'查看'+p.name} onClick={()=>setSelectedProduct(p)}>
            <div className="picture">{p.image?<img src={p.image} loading="lazy" decoding="async" alt=""/>:<ProductArtwork product={p}/>}</div>
            <div className="info"><small>{p.series||CATEGORY_LABELS[p.category]} · {p.id}</small><h2>{p.name}</h2>
              <p>{[p.specs['型号'],p.specs['长度']].filter(Boolean).join(' · ')||p.origin}</p>
            </div>
            {list&&<span className="pack">{p.specs['包装']}</span>}
          </button>
          <button className="add" aria-label={added?'查看清单中的'+p.name:'将'+p.name+'加入清单'} data-added={!!added}
            title={added?'查看清单':'加入清单'} onClick={()=>added?setShowInquiry(true):addInquiryItem(p)}>
            {added?<Check/>:<Plus/>}
          </button>
        </article>
      })}
    </div>}
  </main>
}
