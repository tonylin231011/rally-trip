import {SwingReader,measure,FrameMotion} from './motion.mjs';
export class Camera{
  constructor(video,onFrame,onError){
    this.video=video;this.onFrame=onFrame;this.onError=onError;
    this.reader=new SwingReader();this.hand=1;this.id=0;this.active=false;
  }
  stop(){
    this.id++;this.reader.reset();this.active=false;this.busy=false;
    this.stream?.getTracks().forEach(t=>t.stop());this.stream=null;
    this.video.srcObject=null;this.worker?.terminate();this.worker=null;
    this.simple=false;this.flow=null;this.surface=null;
    clearTimeout(this.loop);clearTimeout(this.timeout);
  }
  suspend(hold){
    this.reader.reset();
    this.stream?.getVideoTracks().forEach(t=>{t.enabled=!hold});
    if(!hold)this.frameAt=performance.now();
  }
  useSimple(){
    if(!this.stream?.active||this.video.readyState<2)return false;
    this.id++;clearTimeout(this.timeout);clearTimeout(this.loop);
    this.worker?.terminate();this.worker=null;this.busy=false;
    this.flow=new FrameMotion();
    const canvas=document.createElement('canvas');
    canvas.width=this.flow.w;canvas.height=this.flow.h;
    this.surface=canvas.getContext('2d',{willReadFrequently:true});
    this.simple=this.active=true;this.previousFrame=-1;this.latency=0;
    const session=this.id;
    this.stream.getVideoTracks()[0].onended=()=>{if(session===this.id)this.onError('摄像头已断开，请重新连接。')};
    this.capture(this.id);return true;
  }
  async start(simple=false){
    this.stop();const id=this.id;
    const fail=message=>{if(id!==this.id)return;this.stop();this.onError(message)};
    if(!navigator.mediaDevices?.getUserMedia)return fail('请使用游戏启动器，在本机浏览器中打开游戏。');
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}});
      if(id!==this.id){stream.getTracks().forEach(t=>t.stop());return}
      this.stream=stream;this.video.srcObject=stream;
      if(document.hidden)this.suspend(true);
      stream.getVideoTracks()[0].onended=()=>fail('摄像头已断开，请重新连接。');
      await this.video.play();if(id!==this.id)return;
      if(simple&&this.useSimple())return;
      this.timeout=setTimeout(()=>fail('姿态模型加载超时，请重新连接。'),20000);
      const assets=globalThis.rallyVision?.();
      const worker=this.worker=new Worker(assets?.worker||new URL('./pose-worker.js',import.meta.url));
      worker.onerror=()=>fail('动作识别启动失败，请使用较新版本的 Edge 或 Chrome。');
      worker.onmessage=({data})=>{
        if(id!==this.id)return;
        if(data.error){console.error(data.error);fail('姿态识别暂时不可用，请重试。');return}
        if(data.ready){
          clearTimeout(this.timeout);this.active=true;this.latency=0;this.fps=0;
          this.frameAt=performance.now();this.previousFrame=-1;this.capture(id);return;
        }
        this.busy=false;if(document.hidden)return;
        const now=performance.now();
        this.latency=this.latency*.8+(now-data.stamp)*.2;
        this.fps=.85*this.fps+.15*(1000/Math.max(now-this.frameAt,16));this.frameAt=now;
        const aspect=this.video.videoWidth/this.video.videoHeight;
        const a=measure(data.lm,this.hand,aspect),other=measure(data.lm,-this.hand,aspect);
        const swing=this.reader.read(a,data.stamp,this.compact);
        this.onFrame({lm:data.lm,a,other,swing,stamp:data.stamp,now});
      };
      worker.postMessage({init:true,assets});
    }catch(e){
      fail(({NotAllowedError:'未获得摄像头权限。请在地址栏的站点设置中允许访问后重试。',NotFoundError:'没有找到摄像头，请连接设备后重试。',NotReadableError:'无法读取摄像头，请关闭占用它的程序后重试。'})[e.name]||'摄像头初始化失败，请重新连接。');
    }
  }
  async capture(id){
    if(id!==this.id)return;
    this.loop=setTimeout(()=>this.capture(id),16);
    const v=this.video;
    if(document.hidden||this.busy||v.readyState<2||this.previousFrame===v.currentTime)return;
    this.previousFrame=v.currentTime;this.busy=true;
    const stamp=performance.now();
    try{
      if(this.simple){
        const {w,h}=this.flow;
        this.surface.drawImage(v,0,0,w,h);
        const swing=this.flow.read(this.surface.getImageData(0,0,w,h).data,stamp,this.compact);
        this.busy=false;
        this.onFrame({simple:true,swing,activity:this.flow.activity,now:stamp});return;
      }
      const frame=await createImageBitmap(v);
      if(id!==this.id){frame.close();return}
      if(document.hidden){frame.close();this.busy=false;return}
      this.worker.postMessage({frame,stamp},[frame]);
    }catch{if(id===this.id)this.busy=false}
  }
}
