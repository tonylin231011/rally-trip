/** Contact synthesis. Speed, player position and court alter each transient. */
export class Effects{
  constructor(){this.enabled=true;this.court=0;this.venue=null}
  setVenue(slam){this.venue=slam?slam.id:null;this.court=slam?-1:0}
  unlock(){
    if(!this.enabled||!window.AudioContext)return;
    if(!this.ctx){
      const c=this.ctx=new AudioContext({latencyHint:'interactive'});
      const master=this.master=c.createGain();master.gain.value=.58;
      const comp=c.createDynamicsCompressor();master.connect(comp);comp.connect(c.destination);
      const noise=this.noise=c.createBuffer(1,c.sampleRate*1.5,c.sampleRate);
      let buf=noise.getChannelData(0);
      for(let i=0;i<buf.length;i++)buf[i]=Math.random()*2-1;
    }
    if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
  }
  mute(on){
    this.enabled=!on;if(this.master)this.master.gain.setTargetAtTime(on?0:.58,this.ctx.currentTime,.022);
  }
  tick(f,end,duration,gain,delay=0,x=0,noise=false,attack=.003){
    if(!this.ctx||!this.enabled)return;
    const c=this.ctx,t=c.currentTime+delay,pan=c.createStereoPanner(),g=c.createGain();
    pan.pan.value=Math.max(-.8,Math.min(.8,x*.14));g.connect(pan);pan.connect(this.master);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+attack);
    g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    const src=noise?c.createBufferSource():c.createOscillator();
    let freq=src.frequency;
    if(noise){
      src.buffer=this.noise;const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=.75;
      src.connect(bp);bp.connect(g);freq=bp.frequency;
    }else src.connect(g);
    freq.setValueAtTime(f,t);freq.exponentialRampToValueAtTime(end,t+duration);
    src.start(t);src.stop(t+duration+.01);
  }
  play(k,v={}){
    if(!this.enabled||!this.ctx)return;
    if(k==='swing')this.tick(680,2300,.105,.13,0,v.side,true);
    if(k==='net'){this.tick(950,157,.19,.43,0,0,true);this.tick(126,64,.14,.14)}
    if(k==='feed')this.tick(217,92,.081,.18);
    if(k==='slide')this.tick(1850,290,.22,.12,0,v.x,true);
    if(k==='launch')this.tick(450,1700,.159,.095,0,v.side,true);
    if(k==='land'){this.tick(135,63,.103,.22,0,v.x);this.tick(1680,275,.22,.13,0,v.x,true)}
    if(k==='hit'&&v.rim){
      this.tick(3460,520,.052,.49,0,v.position.x,true);
      this.tick(944,461,.065,.23,0,v.position.x);return;
    }
    if(k==='hit'&&v.slice){
      const x=v.position.x,q=v.q;
      // Long brush across the strings, little ball body: clearly a cut shot.
      this.tick(4250+900*q,1480,.086,.27+.38*q,0,x,true,.0008);
      this.tick(305,132,.118,.2+.22*q,.001,x,false,.0012);
      this.tick(965,285,.052,.1+.14*q,.002,x,true);
      return;
    }
    if(k==='hit'&&v.overhead){
      const x=v.position.x,q=v.q;
      // Higher, harder string snap with a short low thump for the smash.
      this.tick(4700+1300*q,820,.035,.4+.52*q,0,x,true,.0006);
      this.tick(222+92*q,88,.122,.44+.45*q,.001,x);
      this.tick(1650,390,.072,.3+.38*q,.002,x,true);
      this.tick(92,48,.19,.22+.5*q,.006,x);
      if(v.sweet)this.tick(790,520,.062,.24,.002,x);
      return;
    }
    if(k==='hit'){
      if(v.stroke!=null){
        const x=v.position.x,q=v.q;
        // Short string attack, hollow ball body and a quiet frame tail.
        this.tick(3600+1800*q,1050,.028,.28+.65*q,0,x,true,.00065);
        this.tick(265+112*q,119,.099,.31+.48*q,.001,x,false,.0014);
        this.tick(1390,470,.065,.14+.36*q,.003,x,true,.001);
        this.tick(174,83,.132,.6*q*q,.004,x);
        if(q>.68){
          this.tick(1970,290,.082,.42*q,.004,x,true,.001);
          this.tick(3530,650,.12,.085*q,.063,-x,true,.002);
        }
        if(v.sweet){
          this.tick(875,574,.068,.19+.11*q,.001,x,false,.001);
          this.tick(5980,2420,.018,.39,.002,x,true,.0006);
        }
        return;
      }
      const x=v.position.x,p=(v.side===1?1:.6)*(.24+.88*v.q);
      this.tick(195+v.q*212,81,.143,.7*p,0,x);
      this.tick(1220+1050*v.q,343,.085,.73*p,0,x,true);
      this.tick(658,310,.076,.18*p,.005,x);
      if(v.side===1){
        this.tick(246+58*v.q,138,.098,.39*p,0,x);
        this.tick(2900,740,.027,.53*p,0,x,true);
      }
      if(v.sweet){
        // Brief string snap followed by the lower frame resonance.
        this.tick(4620,1670,.034,.42*p,0,x,true);
        this.tick(786,568,.122,.22*p,.004,x);
        this.tick(148,73,.138,.32*p,.011,x);
      }
      if(v.side===1 && v.q>.5){
        const force=(v.q-.5)*2;
        this.tick(172,68,.16,.64*force,0,x);
        this.tick(3380,950,.042,.54*force,.002,x,true);
        this.tick(920,146,.115,.44*force,.008,x,true);
        this.tick(109,58,.19,.37*force,.014,x);
      }
      if(this.court!==1)this.tick(1050,120,.32,.113*p,this.court===0?.127:.071,-x,true);
    }
    if(k==='bounce'){
      const x=v.x;
      if(this.venue==='rg'){this.tick(282,96,.115,.24,0,x);this.tick(850,310,.07,.15,0,x,true);return}
      if(this.venue==='wim'){this.tick(348,132,.105,.23,0,x);this.tick(980,420,.052,.13,0,x,true);return}
      if(this.venue==='uso'){this.tick(454,128,.125,.31,0,x);this.tick(1560,640,.06,.29,0,x,true);return}
      this.tick(412,117,.131,.29,0,x);this.tick(1290,510,.06,.23,0,x,true);
    }
    if(k==='early')this.tick(564,2730,.155,.12,0,0,true);
    if(k==='armed')this.tick(430,1850,.105,.11,0,0,true);
    if(k==='toss')this.tick(218,652,.16,.09);
    if(k==='click')this.tick(920,530,.078,.16);
    if(k==='swap'){this.tick(469,2300,.23,.16,0,0,true);this.tick(681,421,.123,.18,.04)}
    if(k==='fault'||k==='doubleFault'||k==='point'&&v.winner===-1)this.tick(191,71,.36,.25);
    if(k==='let'||k==='click')this.tick(k==='let'?880:920,k==='let'?420:530,.11,.15,0,0,true);
    if(k==='point'&&v.winner===1){
      this.tick(540,1610,.41,.21);this.tick(1700,530,.96,.22,0,0,true);
      if(this.court===1)this.tick(197,414,1.28,.17,.096);
      if(this.court===2)this.tick(1898,1878,.9,.095,.13);
    }
  }
}
