import { ArrowRight, LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({icon:Icon,title,text,to}:{icon:LucideIcon,title:string,text:string,to:string}){
 return <article className="card group"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-800"><Icon/></div><h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p><Link to={to} className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-700">Learn more <ArrowRight size={17} className="transition group-hover:translate-x-1"/></Link></article>
}
