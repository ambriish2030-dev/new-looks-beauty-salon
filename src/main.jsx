import {useEffect,useRef} from 'react';import {createRoot} from 'react-dom/client';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {Draggable} from 'gsap/Draggable';import Lenis from 'lenis';import 'lenis/dist/lenis.css';import './index.css';
gsap.registerPlugin(ScrollTrigger,Draggable);
const WA='https://wa.me/919816235888?text='+encodeURIComponent('Hello New Looks Beauty Salon, I would like to book an appointment.');
const TEL='tel:+919816235888', MAP='New Looks Beauty Salon, Daulat Ram Complex, Lakkar Bazar, Shimla 171001';
const NAV=[['about','About'],['services','Services'],['why','Why us'],['gallery','Gallery'],['contact','Contact']];
const Book=({c='solid',children='Book on WhatsApp'})=><a className={'btn '+c} href={WA} target="_blank" rel="noopener">{children}</a>;
const Img=({n,alt,className})=><div className={className}><img src={`img/${n}.webp`} alt={alt} width="1152" height="709" loading={n==='hero'?'eager':'lazy'}/></div>;
const wrap='mx-auto max-w-[1200px] px-5 md:px-8 py-20 md:py-28', h2='text-4xl md:text-6xl mb-5', two='grid gap-10 md:grid-cols-2 items-center';
const SERVICES=[['bridal','Bridal makeup','A look planned around your outfit, jewellery and function timings.','Bride having makeup applied'],['hair','Hair cutting','A trim or a new shape, talked through before the first snip.','Stylist blow-drying a client’s hair'],['waves','Streaks and highlights','Colour placed to suit your hair length and how bold you want to go.','Woman with long wavy hair']];
const WHY=[['Bridal and hair in one place','Makeup, cutting and highlights at the same parlour.'],['Where to find us','First floor, Daulat Ram Complex, Ridge Mall Road.'],['When we are open','9:30 AM to 8:00 PM. Closed on Tuesdays.'],['How to book','Send a WhatsApp message or call the salon.']];
const SHOTS=[['lounge','Reception and lounge'],['bridal','Bridal makeup'],['hair','Hair styling'],['waves','Styled waves'],['about','Styling stations']];

function App(){
  const root=useRef(null);
  useEffect(()=>{
    const mm=gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const lenis=new Lenis({anchors:{offset:-72}}), tick=t=>lenis.raf(t*1000);
      lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);
      const st=(trigger,more)=>({trigger,start:'top 80%',once:true,...more});
      gsap.from('.fold',{rotateX:-92,opacity:0,transformOrigin:'50% 0',stagger:.08,duration:.7,delay:1.3,ease:'power3.out'});
      gsap.to('.pour',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#home',start:'center center',end:'bottom top',scrub:true}});
      gsap.from('.clip',{clipPath:'inset(30% 35% round 200px)',ease:'none',scrollTrigger:{trigger:'#about',start:'top 85%',end:'top 20%',scrub:true}});
      gsap.fromTo('.diag',{clipPath:'polygon(0 0,0 0,-30% 100%,-30% 100%)'},{clipPath:'polygon(0 0,130% 0,100% 100%,0 100%)',duration:1.1,ease:'power2.inOut',clearProps:'clipPath',scrollTrigger:st('#services')});
      gsap.from('.scribble',{strokeDashoffset:320,duration:1.2,scrollTrigger:st('#services',{start:'top 50%'})});
      gsap.fromTo('.elastic',{letterSpacing:'-.04em'},{letterSpacing:'.015em',scrollTrigger:{trigger:'#services',scrub:1}});
      gsap.from('.fade',{opacity:0,y:24,stagger:.12,scrollTrigger:st('#why')});
      const skew=gsap.quickTo('.bend','skewY',{duration:.5});
      ScrollTrigger.create({trigger:'#gallery',onUpdate:s=>skew(gsap.utils.clamp(-4,4,s.getVelocity()/500)),onLeave:()=>skew(0),onLeaveBack:()=>skew(0)});
      const still=()=>skew(0);ScrollTrigger.addEventListener('scrollEnd',still);
      return ()=>{gsap.ticker.remove(tick);lenis.destroy();ScrollTrigger.removeEventListener('scrollEnd',still)};
    });
    mm.add('(hover:hover) and (pointer:fine)',()=>{
      const d=Draggable.create('.drag',{bounds:'#gallery',onPress(){gsap.to(this.target,{scale:1.05,boxShadow:'0 20px 40px #33211655'})},onRelease(){gsap.to(this.target,{scale:1,x:0,y:0,boxShadow:'0 0 0 #0000'})}});
      const m=root.current.querySelector('.magnet');
      const move=e=>{const r=m.getBoundingClientRect();gsap.to(m,{x:(e.clientX-r.x-r.width/2)*.25,y:(e.clientY-r.y-r.height/2)*.35})};
      const out=()=>gsap.to(m,{x:0,y:0,ease:'elastic.out(1,.6)'});
      m.addEventListener('pointermove',move);m.addEventListener('pointerleave',out);
      return ()=>{d.forEach(x=>x.kill());m.removeEventListener('pointermove',move);m.removeEventListener('pointerleave',out)};
    });
    return ()=>mm.revert();
  },[]);
  return <div ref={root}>
    <div className="pre" aria-hidden="true"><div className="mono">NL</div></div>
    <header className="fixed inset-x-3 top-3 z-40 mx-auto max-w-[1200px] flex flex-wrap items-center justify-between gap-x-4 rounded-3xl border border-blush bg-white/60 backdrop-blur-lg px-5 py-2">
      <a href="#home" className="font-display text-lg md:text-xl">New Looks Beauty Salon</a>
      <nav aria-label="Main" className="order-3 lg:order-none w-full lg:w-auto flex justify-between lg:gap-7 text-sm">{NAV.map(([i,t])=><a key={i} href={'#'+i} className="py-2 hover:text-cherry">{t}</a>)}</nav>
      <div className="hidden sm:block"><Book>WhatsApp</Book></div>
    </header>
    <main>
      <section id="home" className="relative">
        <div className={wrap+' '+two+' pt-36 md:pt-40 min-h-svh'}>
          <div><h1 className="text-5xl md:text-7xl lg:text-[88px] mb-6" aria-label="Your day to look new">{'Your day to look new'.split(' ').map((w,i)=><span key={i} aria-hidden="true" className="fold inline-block mr-[.25em]">{w}</span>)}</h1>
            <p className="mb-8 max-w-md">Bridal makeup, hair cuts and highlights for women, on Ridge Mall Road, Lakkar Bazar, Shimla.</p>
            <div className="flex flex-wrap gap-3"><Book/><a className="btn text-cherry" href={TEL}>Call the salon</a></div></div>
          <Img n="hero" alt="Styling station with arched mirrors and a tan salon chair" className="arch h-[420px] md:h-[580px]"/>
        </div>
        <div className="pour absolute bottom-0 left-[8%] h-40 w-2 origin-top scale-y-0 rounded-full bg-cherry" aria-hidden="true"/>
      </section>
      <section id="about" className="clip bg-brown text-latte"><div className={wrap+' '+two}>
        <Img n="about" alt="Salon chairs along a marble counter" className="arch h-[420px] md:h-[520px]"/>
        <div><h2 className={h2}>A neighbourhood parlour in Lakkar Bazar</h2><p className="mb-4">Find us on the first floor of Daulat Ram Complex. Come in for an everyday trim, a fresh set of highlights, or to get ready for your wedding.</p><p>Open Wednesday to Monday, 9:30 AM to 8:00 PM.</p></div>
      </div></section>
      <section id="services" className="diag bg-latte"><div className={wrap}>
        <h2 className={h2+' elastic mb-1!'}>Services</h2>
        <svg width="190" height="24" viewBox="0 0 190 24" fill="none" aria-hidden="true" className="mb-10 text-cherry"><path className="scribble" strokeDasharray="320" d="M3 15C40 2 60 22 95 11S150 4 187 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
        <div className="grid gap-10 md:grid-cols-3">{SERVICES.map(([n,t,x,a])=><article key={n}><Img n={n} alt={a} className="arch h-96 mb-5"/><h3 className="text-3xl mb-2">{t}</h3><p>{x}</p></article>)}</div>
      </div></section>
      <section id="why" className="relative overflow-hidden bg-cherry text-latte"><div className="silk" aria-hidden="true"/><div className={'relative '+wrap+' '+two}>
        <h2 className={h2}>Why choose New Looks</h2>
        <div>{WHY.map(([t,x])=><div key={t} className="fade border-t border-blush/60 py-5"><h3 className="text-2xl mb-1">{t}</h3><p>{x}</p></div>)}</div>
      </div></section>
      <section id="gallery" className="bg-blush overflow-hidden"><div className={wrap}>
        <h2 className={h2}>Gallery</h2><p className="mb-10">Bridal, hair and salon ambience. Images are illustrative.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">{SHOTS.map(([n,t],i)=><figure key={n} className={(i<2?'lg:col-span-3':'lg:col-span-2')+(i===0?' sm:col-span-2 lg:col-span-3':'')}><div className={'drag relative rounded-lg overflow-hidden '+(i%2?'bend':'')}><img src={`img/${n}.webp`} alt={t} loading="lazy" draggable="false" className="w-full h-72 lg:h-96 object-cover"/></div><figcaption className="mt-2 text-sm">{t}</figcaption></figure>)}</div>
      </div></section>
      <section id="contact" className="bg-brown text-latte"><div className={wrap+' grid gap-10 md:grid-cols-2'}>
        <div><h2 className={h2}>Book your visit</h2><address className="not-italic mb-3">Shop 6, 1st Floor, Daulat Ram Complex, Ridge Mall Road, Lakkar Bazar, Shimla, Himachal Pradesh 171001</address><p className="mb-6"><a className="underline" href={TEL}>+91 98162 35888</a></p>
          <div className="flex flex-wrap gap-3 mb-8"><Book/><a className="magnet btn border-latte!" href={TEL}>Call now</a></div>
          <div className="pixels rounded-3xl border border-mocha p-6"><h3 className="text-2xl mb-3">Opening hours</h3><p>Monday: 9:30 AM – 8:00 PM<br/>Tuesday: Closed<br/>Wednesday to Sunday: 9:30 AM – 8:00 PM</p></div></div>
        <div className="flex flex-col gap-3"><iframe title="Map to New Looks Beauty Salon" loading="lazy" className="w-full min-h-80 flex-1 rounded-3xl border-0 bg-latte" src={`https://maps.google.com/maps?q=${encodeURIComponent(MAP)}&z=17&output=embed`}/><a className="underline" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP)}`}>Open directions in Google Maps</a></div>
      </div></section>
    </main>
    <footer className="bg-brown text-latte border-t border-mocha text-center text-sm py-6">New Looks Beauty Salon, Lakkar Bazar, Shimla</footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
