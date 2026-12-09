"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";

type Customer = { firstName:string|null; lastName:string|null; emailAddress:{emailAddress:string}|null;
  orders:{nodes:{id:string;name:string;processedAt:string;statusPageUrl:string;totalPrice:{amount:string;currencyCode:string}}[];
  pageInfo:{hasNextPage:boolean;endCursor:string|null}} };
export function CustomerDashboard({orders=false}:{orders?:boolean}) {
  const [customer,setCustomer]=useState<Customer|null>(null);
  const [cursor,setCursor]=useState("");
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(true);
  const [retry,setRetry]=useState(0);
  useEffect(()=>{
    const ctrl=new AbortController();
    async function load(){
      try {
        const res=await fetch("/api/customer"+(cursor?"?after="+encodeURIComponent(cursor):""),{cache:"no-store",signal:ctrl.signal});
        if(res.status===401){window.location.replace(orders?"/login?orders=1":"/login");return;}
        if(!res.ok)throw new Error();
        const data:Customer=await res.json();
        setCustomer(old=>cursor && old ? {...data,orders:{...data.orders,nodes:[...new Map([...old.orders.nodes,...data.orders.nodes].map(o=>[o.id,o])).values()]}} : data);
      } catch {if(!ctrl.signal.aborted)setError("Your account could not be loaded.");}
      finally {if(!ctrl.signal.aborted)setLoading(false);}
    }
    void load();return ()=>ctrl.abort();
  },[orders,cursor,retry]);
  async function logout(){
    try {
      const res=await fetch("/api/customer/logout",{method:"POST"});
      if(!res.ok)throw new Error();
      const {url}=await res.json();
      await signOut({redirect:false});window.location.replace(url);
    } catch {setError("Sign-out could not finish. Please try again.");}
  }
  return <section className="mx-auto w-full max-w-3xl space-y-6 px-6 py-12 text-brand-primary">
    <h1 className="font-serif text-4xl">{orders?"My orders":customer?.firstName?`Hi, ${customer.firstName}`:"My account"}</h1>
    {error && <p role="alert">{error} <button className="underline" onClick={()=>{setError("");setLoading(true);setRetry(v=>v+1)}}>Retry</button></p>}
    {loading && <p role="status">Loading account…</p>}
    {customer && <>{!orders && <p>{customer.emailAddress?.emailAddress}</p>}
      <nav className="flex flex-wrap gap-5 underline"><Link href={orders?"/account":"/account/orders"}>{orders?"My account":"My orders"}</Link>
      <a href="/account/addresses">Manage account in Shopify</a><button onClick={logout}>Sign out</button></nav>
      {orders && <>{customer.orders.nodes.length===0 && <p>You haven’t placed an order yet.</p>}
      <ul className="divide-y divide-brand-sand">{customer.orders.nodes.map(order=><li key={order.id} className="flex flex-wrap justify-between gap-3 py-4">
      <a className="underline" href={order.statusPageUrl}>{order.name}</a><span>{new Date(order.processedAt).toLocaleDateString("en-IN")}</span>
      <strong>{new Intl.NumberFormat("en-IN",{style:"currency",currency:order.totalPrice.currencyCode}).format(Number(order.totalPrice.amount))}</strong></li>)}</ul>
      {customer.orders.pageInfo.hasNextPage && <button disabled={loading} onClick={()=>{setLoading(true);setCursor(customer.orders.pageInfo.endCursor || "");}}>Load more orders</button>}</>}</>}
  </section>;
}
