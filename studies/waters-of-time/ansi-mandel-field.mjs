// Shared interior test and smooth escape count used by terminal surveys and GPU cave relief.
export function mandelEscape(x,y,limit){
 const q=(x-.25)**2+y*y;
 if(q*(q+x-.25)<.25*y*y||(x+1)**2+y*y<.0625)return -1;
 // Periodicity check (Brent): an orbit that returns to a saved point is a
 // cycle and never escapes, so inside points stop early. Same picture.
 let a=0,b=0,sa=0,sb=0,check=8,n=0;
 for(let i=0;i<limit;i++){
  const aa=a*a,bb=b*b;
  if(aa+bb>256)return i+1-Math.log2(Math.log2(aa+bb)/2);
  b=2*a*b+y;a=aa-bb+x;
  if(Math.abs(a-sa)<1e-13&&Math.abs(b-sb)<1e-13)return -1;
  if(++n===check){sa=a;sb=b;n=0;check*=2;}
 }
 return -1;
}

// The fractal families (ids are escapeFamily's), each family's portrait
// framing [centre x, centre y, span scale] and the plate span: the one
// definition the surface flight, the descent and the planet ground share.
export const fractalFamilies=[
 'mandelbrot','julia','burning ship','tricorn','multibrot-3','celtic',
 'perpendicular ship','phoenix','buffalo','perpendicular celtic','multibrot-4','cubic armada',
];
export const fieldPortraits={
 'burning ship':[-1.755,-.035,.17], 'tricorn':[-.58,.05,1],
 'multibrot-3':[0,0,1], 'celtic':[-.33,.45,.78],
 'perpendicular ship':[-1.50,-.02,.27], 'phoenix':[.25,0,.72],
 'buffalo':[-.35,.1,.88], 'perpendicular celtic':[-.48,.28,.78],
 'multibrot-4':[0,0,1], 'cubic armada':[-.45,.25,.85],
};
export const fieldOrigin=kind=>fieldPortraits[kind]?[fieldPortraits[kind][0],fieldPortraits[kind][1]]:[kind==='julia'?0:-.65,0];
export function fieldSpan(kind,aspect){
 return Math.max(kind==='julia'?3.4:3.6,aspect*(kind==='julia'?2.4:2.8))*(fieldPortraits[kind]?.[2]??1);
}

// Every fractal family's escape loop (ids follow fractalFamilies above).
// Pure, no DOM: shared by the renderers and the escape-grid workers.
// c: a Julia constant [cr, ci] for any family (the BBS landing's Julia nights,
// bbs-fractal.mjs): (x, y) is then the orbit's start. trap: {r, d} keeps the
// orbit's nearest approach to the ring |z| = r in d (the Unity menu's orbit trap).
export function escapeFamily(x,y,family,limit,c=null,trap=null){
 if(family===0&&!c&&!trap)return mandelEscape(x,y,limit);
 const julia=family===1||!!c;
 let a=julia?x:0,b=julia?y:0,previousA=0,previousB=0,sa=a,sb=b,pcheck=8,pn=0;
 const cr=c?c[0]:julia?-.7:x,ci=c?c[1]:julia?.27015:y;
 for(let i=0;i<limit;i++){
  const aa=a*a,bb=b*b;
  if(trap){const d=Math.abs(Math.sqrt(aa+bb)-trap.r);if(d<trap.d)trap.d=d;}
  if(aa+bb>256)return i+1-Math.log2(Math.log2(aa+bb)/2);
  let real=aa-bb, imag=2*a*b;
  switch(family){
   case 2: imag=Math.abs(imag); break;
   case 3: imag=-imag; break;
   case 4: real=a*(aa-3*bb);imag=b*(3*aa-bb);break;
   case 5: real=Math.abs(real);break;
   case 6: imag=-2*Math.abs(a)*b;break;
   case 7: real-=.48*previousA;imag-=.48*previousB;break;
   case 8: real=Math.abs(real);imag=-Math.abs(imag);break;
   case 9: real=Math.abs(real);imag=-2*Math.abs(a)*b;break;
   case 10: {const fourth=real*real-imag*imag;imag=2*real*imag;real=fourth;break;}
   case 11: real=Math.abs(a)*(aa-3*bb);imag=Math.abs(b)*(3*aa-bb);break;
  }
  previousA=a;previousB=b;
  a=real+cr;b=imag+ci;
  // Periodicity check (Brent): a revisited point is a cycle, never escapes.
  if(family!==7){if(Math.abs(a-sa)<1e-13&&Math.abs(b-sb)<1e-13)return -1;if(++pn===pcheck){sa=a;sb=b;pn=0;pcheck*=2;}}
 }
 return -1;
}
