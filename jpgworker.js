/* streaming baseline JPEG encoder (4:2:0), worker-friendly */
function JpegStream(W,H,quality){
  const ZZ=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63];
  const YQT=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99];
  const UVQT=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99];
  const q=quality<50?Math.floor(5000/quality):Math.floor(200-quality*2);
  const YT=new Array(64),UVT=new Array(64);
  for(let i=0;i<64;i++){let t=Math.floor((YQT[i]*q+50)/100);YT[ZZ[i]]=Math.min(255,Math.max(1,t));t=Math.floor((UVQT[i]*q+50)/100);UVT[ZZ[i]]=Math.min(255,Math.max(1,t))}
  const aasf=[1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379];
  const fY=new Float64Array(64),fUV=new Float64Array(64);
  for(let r=0,k=0;r<8;r++)for(let c=0;c<8;c++,k++){fY[k]=1/(YT[ZZ[k]]*aasf[r]*aasf[c]*8);fUV[k]=1/(UVT[ZZ[k]]*aasf[r]*aasf[c]*8)}
  const DC_L_N=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],DC_L_V=[0,1,2,3,4,5,6,7,8,9,10,11];
  const AC_L_N=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,0x7d];
  const AC_L_V=[0x01,0x02,0x03,0x00,0x04,0x11,0x05,0x12,0x21,0x31,0x41,0x06,0x13,0x51,0x61,0x07,0x22,0x71,0x14,0x32,0x81,0x91,0xa1,0x08,0x23,0x42,0xb1,0xc1,0x15,0x52,0xd1,0xf0,0x24,0x33,0x62,0x72,0x82,0x09,0x0a,0x16,0x17,0x18,0x19,0x1a,0x25,0x26,0x27,0x28,0x29,0x2a,0x34,0x35,0x36,0x37,0x38,0x39,0x3a,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x73,0x74,0x75,0x76,0x77,0x78,0x79,0x7a,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x92,0x93,0x94,0x95,0x96,0x97,0x98,0x99,0x9a,0xa2,0xa3,0xa4,0xa5,0xa6,0xa7,0xa8,0xa9,0xaa,0xb2,0xb3,0xb4,0xb5,0xb6,0xb7,0xb8,0xb9,0xba,0xc2,0xc3,0xc4,0xc5,0xc6,0xc7,0xc8,0xc9,0xca,0xd2,0xd3,0xd4,0xd5,0xd6,0xd7,0xd8,0xd9,0xda,0xe1,0xe2,0xe3,0xe4,0xe5,0xe6,0xe7,0xe8,0xe9,0xea,0xf1,0xf2,0xf3,0xf4,0xf5,0xf6,0xf7,0xf8,0xf9,0xfa];
  const DC_C_N=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],DC_C_V=[0,1,2,3,4,5,6,7,8,9,10,11];
  const AC_C_N=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,0x77];
  const AC_C_V=[0x00,0x01,0x02,0x03,0x11,0x04,0x05,0x21,0x31,0x06,0x12,0x41,0x51,0x07,0x61,0x71,0x13,0x22,0x32,0x81,0x08,0x14,0x42,0x91,0xa1,0xb1,0xc1,0x09,0x23,0x33,0x52,0xf0,0x15,0x62,0x72,0xd1,0x0a,0x16,0x24,0x34,0xe1,0x25,0xf1,0x17,0x18,0x19,0x1a,0x26,0x27,0x28,0x29,0x2a,0x35,0x36,0x37,0x38,0x39,0x3a,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x73,0x74,0x75,0x76,0x77,0x78,0x79,0x7a,0x82,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x92,0x93,0x94,0x95,0x96,0x97,0x98,0x99,0x9a,0xa2,0xa3,0xa4,0xa5,0xa6,0xa7,0xa8,0xa9,0xaa,0xb2,0xb3,0xb4,0xb5,0xb6,0xb7,0xb8,0xb9,0xba,0xc2,0xc3,0xc4,0xc5,0xc6,0xc7,0xc8,0xc9,0xca,0xd2,0xd3,0xd4,0xd5,0xd6,0xd7,0xd8,0xd9,0xda,0xe2,0xe3,0xe4,0xe5,0xe6,0xe7,0xe8,0xe9,0xea,0xf2,0xf3,0xf4,0xf5,0xf6,0xf7,0xf8,0xf9,0xfa];
  const huff=(N,V)=>{const t={};let code=0,p=0;for(let k=1;k<=16;k++){for(let j=0;j<N[k];j++){t[V[p++]]=[code,k];code++}code<<=1}return t};
  const YDC=huff(DC_L_N,DC_L_V),UVDC=huff(DC_C_N,DC_C_V),YAC=huff(AC_L_N,AC_L_V),UVAC=huff(AC_C_N,AC_C_V);
  // category/bitcode
  const cat=new Int32Array(65535),bc=new Int32Array(65535);
  {let lo=1,hi=2;for(let n=1;n<=15;n++){for(let v=lo;v<hi;v++){cat[32767+v]=n;bc[32767+v]=v}for(let v=-(hi-1);v<=-lo;v++){cat[32767+v]=n;bc[32767+v]=hi-1+v}lo<<=1;hi<<=1}}
  // output
  let buf=new Uint8Array(1<<20),bp=0;
  const ensure=n=>{if(bp+n>buf.length){const nb=new Uint8Array(Math.max(buf.length*2,bp+n));nb.set(buf.subarray(0,bp));buf=nb}};
  const wb=v=>{ensure(1);buf[bp++]=v};const ww=v=>{wb(v>>8&255);wb(v&255)};
  let bitBuf=0,bitCnt=0;
  const wbits=(code,len)=>{bitBuf=(bitBuf<<len)|code;bitCnt+=len;while(bitCnt>=8){const c=(bitBuf>>(bitCnt-8))&255;ensure(2);buf[bp++]=c;if(c===255)buf[bp++]=0;bitCnt-=8}bitBuf&=(1<<bitCnt)-1};
  const take=()=>{const o=buf.slice(0,bp);bp=0;return o};
  // header
  wb(0xFF);wb(0xD8);
  ww(0xFFE0);ww(16);[0x4A,0x46,0x49,0x46,0,1,1,0].forEach(wb);ww(1);ww(1);wb(0);wb(0);
  ww(0xFFDB);ww(132);wb(0);for(let i=0;i<64;i++)wb(YT[i]);wb(1);for(let i=0;i<64;i++)wb(UVT[i]);
  ww(0xFFC0);ww(17);wb(8);ww(H);ww(W);wb(3);wb(1);wb(0x22);wb(0);wb(2);wb(0x11);wb(1);wb(3);wb(0x11);wb(1);
  ww(0xFFC4);ww(0x01A2);
  const dht=(cls,N,V)=>{wb(cls);for(let k=1;k<=16;k++)wb(N[k]);for(const v of V)wb(v)};
  dht(0,DC_L_N,DC_L_V);dht(0x10,AC_L_N,AC_L_V);dht(1,DC_C_N,DC_C_V);dht(0x11,AC_C_N,AC_C_V);
  ww(0xFFDA);ww(12);wb(3);wb(1);wb(0);wb(2);wb(0x11);wb(3);wb(0x11);wb(0);wb(0x3f);wb(0);
  const header=take();
  const DU=new Int32Array(64),D=new Float64Array(64);
  function fdct(data,ft){
    for(let i=0;i<64;i+=8){const d0=data[i],d1=data[i+1],d2=data[i+2],d3=data[i+3],d4=data[i+4],d5=data[i+5],d6=data[i+6],d7=data[i+7];
      const t0=d0+d7,t7=d0-d7,t1=d1+d6,t6=d1-d6,t2=d2+d5,t5=d2-d5,t3=d3+d4,t4=d3-d4;
      let t10=t0+t3,t13=t0-t3,t11=t1+t2,t12=t1-t2;data[i]=t10+t11;data[i+4]=t10-t11;const z1=(t12+t13)*0.707106781;data[i+2]=t13+z1;data[i+6]=t13-z1;
      t10=t4+t5;t11=t5+t6;t12=t6+t7;const z5=(t10-t12)*0.382683433,z2=0.5411961*t10+z5,z4=1.306562965*t12+z5,z3=t11*0.707106781,z11=t7+z3,z13=t7-z3;
      data[i+5]=z13+z2;data[i+3]=z13-z2;data[i+1]=z11+z4;data[i+7]=z11-z4}
    for(let i=0;i<8;i++){const d0=data[i],d1=data[i+8],d2=data[i+16],d3=data[i+24],d4=data[i+32],d5=data[i+40],d6=data[i+48],d7=data[i+56];
      const t0=d0+d7,t7=d0-d7,t1=d1+d6,t6=d1-d6,t2=d2+d5,t5=d2-d5,t3=d3+d4,t4=d3-d4;
      let t10=t0+t3,t13=t0-t3,t11=t1+t2,t12=t1-t2;data[i]=t10+t11;data[i+32]=t10-t11;const z1=(t12+t13)*0.707106781;data[i+16]=t13+z1;data[i+48]=t13-z1;
      t10=t4+t5;t11=t5+t6;t12=t6+t7;const z5=(t10-t12)*0.382683433,z2=0.5411961*t10+z5,z4=1.306562965*t12+z5,z3=t11*0.707106781,z11=t7+z3,z13=t7-z3;
      data[i+40]=z13+z2;data[i+24]=z13-z2;data[i+8]=z11+z4;data[i+56]=z11-z4}
    for(let i=0;i<64;i++){const v=data[i]*ft[i];DU[ZZ[i]]=v>0?(v+0.5)|0:(v-0.5)|0}
  }
  function block(data,ft,DC,HDC,HAC){fdct(data,ft);const diff=DU[0]-DC;
    if(diff===0)wbits(HDC[0][0],HDC[0][1]);else{const p=32767+diff;wbits(HDC[cat[p]][0],HDC[cat[p]][1]);wbits(bc[p],cat[p])}
    let end=63;while(end>0&&DU[end]===0)end--;
    if(end===0){wbits(HAC[0][0],HAC[0][1]);return DU[0]}
    let i=1;while(i<=end){const st=i;while(DU[i]===0&&i<=end)i++;let nz=i-st;if(nz>=16){const m=nz>>4;for(let k=0;k<m;k++)wbits(HAC[0xF0][0],HAC[0xF0][1]);nz&=15}
      const p=32767+DU[i];const s=(nz<<4)+cat[p];wbits(HAC[s][0],HAC[s][1]);wbits(bc[p],cat[p]);i++}
    if(end!==63)wbits(HAC[0][0],HAC[0][1]);return DU[0]}
  let dY=0,dU=0,dV=0;
  const YB=[new Float64Array(64),new Float64Array(64),new Float64Array(64),new Float64Array(64)],UB=new Float64Array(64),VB=new Float64Array(64);
  // rows: RGBA Uint8 array of width W, nrows rows (nrows multiple of 16 unless last); returns encoded bytes
  function band(rgba,nrows,last){
    const mr=Math.ceil(nrows/16);
    for(let my=0;my<mr;my++){
      for(let mx=0;mx<W;mx+=16){
        for(let b=0;b<4;b++)YB[b].fill(0);UB.fill(0);VB.fill(0);
        for(let yy=0;yy<16;yy++){const ry=Math.min(nrows-1,my*16+yy);const row=ry*W;
          for(let xx=0;xx<16;xx++){const rx=Math.min(W-1,mx+xx);const o=(row+rx)*4,R=rgba[o],G=rgba[o+1],B=rgba[o+2];
            const Yv=0.299*R+0.587*G+0.114*B-128,Uv=-0.16874*R-0.33126*G+0.5*B,Vv=0.5*R-0.41869*G-0.08131*B;
            const bi=(yy>>3)*2+(xx>>3);YB[bi][(yy&7)*8+(xx&7)]=Yv;const ci=(yy>>1)*8+(xx>>1);UB[ci]+=Uv/4;VB[ci]+=Vv/4}}
        dY=block(YB[0],fY,dY,YDC,YAC);dY=block(YB[1],fY,dY,YDC,YAC);dY=block(YB[2],fY,dY,YDC,YAC);dY=block(YB[3],fY,dY,YDC,YAC);
        dU=block(UB,fUV,dU,UVDC,UVAC);dV=block(VB,fUV,dV,UVDC,UVAC)}}
    if(last){if(bitCnt>0)wbits((1<<(8-bitCnt))-1,8-bitCnt);wb(0xFF);wb(0xD9)}
    return take()}
  return{header,band}
}
let E=null;self.onmessage=e=>{const m=e.data;try{if(m.cmd==="init"){E=JpegStream(m.W,m.H,m.q||90);const h=E.header;self.postMessage({hdr:h},[h.buffer])}else{const o=E.band(new Uint8Array(m.buf),m.h,m.last);self.postMessage({out:o},[o.buffer])}}catch(err){self.postMessage({err:String(err&&err.message||err)})}};
