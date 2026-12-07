"use client";
import { useState } from "react";
import { ArrowUpRight, Bell, Check, ChevronDown, ChevronRight, Compass, FileText, FolderOpen, Grid2X2, Image, Layers3, LayoutTemplate, Palette, Plus, Search, Settings2, Shapes, Sparkles, SwatchBook, Type, WandSparkles, X } from "lucide-react";

const tools = [
  {name:"Brand strategy",desc:"Define your purpose, positioning and voice",icon:Compass,tag:"FOUNDATION"},
  {name:"Color palettes",desc:"Build a palette with meaning and balance",icon:Palette,tag:"VISUAL IDENTITY"},
  {name:"Typography",desc:"Find the voice behind every word",icon:Type,tag:"VISUAL IDENTITY"},
  {name:"Logo concepts",desc:"Explore marks, symbols and wordmarks",icon:Shapes,tag:"VISUAL IDENTITY"}
];
const initialBrands = [
  {name:"Northstar Coffee",industry:"Food & Beverage",colors:["#D9A66F","#263C35","#F2EBDD"]},
  {name:"Forma Objects",industry:"Home & Lifestyle",colors:["#D9D0C4","#282725","#A6A08F"]},
  {name:"Luma Skin",industry:"Beauty & Skincare",colors:["#E7B9B0","#6E4948","#F4EDE7"]}
];
export default function Home(){
 const [brands,setBrands]=useState(initialBrands);
 const [active,setActive]=useState("Overview");
 const [modal,setModal]=useState(false);
 const [name,setName]=useState("");
 const [industry,setIndustry]=useState("Technology");
 const [toast,setToast]=useState(false);
 const [search,setSearch]=useState("");
 const filtered=brands.filter(b=>b.name.toLowerCase().includes(search.toLowerCase()));
 function create(e:React.FormEvent){e.preventDefault();if(!name.trim())return;setBrands([{name:name.trim(),industry,colors:["#8198FF","#222A43","#E9ECF5"]},...brands]);setName("");setModal(false);setActive("My brands");setToast(true);setTimeout(()=>setToast(false),3000);}
 const sections=[{title:"Workspace",items:[["Overview",Grid2X2],["My brands",FolderOpen],["Templates",LayoutTemplate]]},{title:"Brand tools",items:[["Brand strategy",Compass],["Color palettes",SwatchBook],["Typography",Type],["Logo concepts",Shapes],["Brand guidelines",FileText],["Mockup studio",Image]]}];
 return <main className="app-shell">
 <aside className="sidebar"><div className="logo"><div className="logo-mark">e</div><div><b>eizora</b><small>BRAND STUDIO</small></div></div>
 <button className="workspace"><span className="workspace-icon">E</span><span><b>Eizora Workspace</b><small>Free workspace</small></span><ChevronDown size={15}/></button>
 <button className="create-btn" onClick={()=>setModal(true)}><Plus size={17}/> Create a brand</button>
 {sections.map(s=><div className="nav-section" key={s.title}><label>{s.title}</label>{s.items.map(([n,I])=>{const Icon=I as typeof Grid2X2;return <button key={n as string} className={active===n?"nav-link selected":"nav-link"} onClick={()=>setActive(n as string)}><Icon size={17}/><span>{n as string}</span></button>})}</div>)}
 <div className="sidebar-end"><div className="help"><Sparkles size={17}/><b>Need a little direction?</b><p>Explore the essentials of building a memorable brand.</p><button onClick={()=>setActive("Brand strategy")}>Explore brand basics <ArrowUpRight size={13}/></button></div><button className="nav-link"><Settings2 size={17}/><span>Settings</span></button><div className="user"><div>M</div><span><b>Your workspace</b><small>Studio member</small></span></div></div></aside>
 <section className="main"><header className="topbar"><div className="breadcrumb">Workspace <ChevronRight size={14}/><b>{active}</b></div><div className="top-right"><div className="search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search brands..."/></div><button className="bell"><Bell size={17}/></button><div className="user-pic">M</div></div></header>
 <div className="content"><div className="intro-row"><div><div className="eyebrow"><i/> YOUR CREATIVE WORKSPACE</div><h1>{active==="Overview"?"Build a brand that means something.":active}</h1><p>{active==="Overview"?"A thoughtful brand starts with a clear idea. Shape yours into an identity people remember.":"Everything you need to shape your brand identity."}</p></div><button className="primary" onClick={()=>setModal(true)}><Plus size={16}/> New brand</button></div>
 <section className="hero"><div className="hero-copy"><div className="hero-label"><Sparkles size={14}/> YOUR BRAND, YOUR UNIVERSE</div><h2>From first thought<br/>to <em>full identity.</em></h2><p>Bring your ideas together. Build a distinct identity with strategy, color, type, and everything in between.</p><button onClick={()=>setModal(true)}>Start building <ArrowUpRight size={15}/></button></div><div className="hero-visual"><div className="orbit one"/><div className="orbit two"/><div className="sample sample-back"><small>COLOR STUDY / 01</small><div className="swatches"><i/><i/><i/><i/></div><b>Find your feeling.</b></div><div className="sample sample-front"><small>IDENTITY SYSTEM</small><div className="serif">Aa</div><div className="sample-lines"><i/><i/></div><span>Make it unmistakable.</span></div><div className="sparkle">✳</div></div><div className="hero-count">01 <span>/ 04</span></div></section>
 <div className="section-head"><div><h2>Your brands</h2><p>Every great idea deserves its own identity.</p></div><button onClick={()=>setActive("My brands")}>View all <ArrowUpRight size={14}/></button></div>
 <div className="brand-grid">{filtered.slice(0,3).map((b,i)=><article className="brand-card" key={b.name}><div className="brand-art" style={{background:b.colors[2]}}><div className="art-top"><span>BRAND IDENTITY</span><span>0{i+1}</span></div><strong style={{color:b.colors[1]}}>{b.name}</strong><div className="art-bottom"><span>{b.industry.toUpperCase()}</span><div>{b.colors.map(c=><i key={c} style={{background:c}}/>)}</div></div></div><div className="brand-info"><span><b>{b.name}</b><small>{b.industry}</small></span><ArrowUpRight size={16}/></div></article>)}<button className="add-card" onClick={()=>setModal(true)}><span><Plus size={21}/></span><b>Start something new</b><small>Give your next idea an identity.</small></button></div>
 <div className="section-head tools-head"><div><h2>Your creative toolkit</h2><p>Small details. One cohesive brand.</p></div><label>MORE TO EXPLORE</label></div>
 <div className="tool-grid">{tools.map(t=><button className="tool-card" key={t.name} onClick={()=>setActive(t.name)}><div className="tool-icon"><t.icon size={19}/></div><small>{t.tag}</small><b>{t.name}</b><p>{t.desc}</p><ArrowUpRight className="tool-arrow" size={16}/></button>)}</div>
 <footer><span>© 2026 EIZORA LABS</span><span>WE BUILD. WE IMPROVE. WE GROW.</span><span>CRAFTED WITH INTENTION ✳</span></footer></div></section>
 {modal&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><form className="modal" onSubmit={create}><button type="button" className="close" onClick={()=>setModal(false)}><X size={18}/></button><div className="modal-icon"><WandSparkles size={21}/></div><div className="eyebrow">A NEW BEGINNING</div><h2>Let's give your idea<br/>an identity.</h2><p>Start with the basics. You can shape every detail as your brand grows.</p><label>Brand name</label><input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Studio North" required/><label>Industry</label><select value={industry} onChange={e=>setIndustry(e.target.value)}>{["Technology","Fashion & Apparel","Beauty & Skincare","Food & Beverage","Home & Lifestyle","Health & Wellness","Creative & Media","Education","Other"].map(x=><option key={x}>{x}</option>)}</select><button className="primary submit" type="submit">Create brand <ArrowUpRight size={16}/></button><small className="privacy"><Check size={13}/> Your brand identity stays yours.</small></form></div>}
 {toast&&<div className="toast"><Check size={16}/> Brand created in your workspace</div>}</main>;
}
