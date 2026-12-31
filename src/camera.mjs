/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import { SwingReader, measure, FrameMotion } from './motion.mjs';
function requestStream(constraints) {
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) return navigator.mediaDevices.getUserMedia(constraints);
  const legacy = navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia;
  if (legacy) return new Promise((resolve, reject) => legacy.call(navigator, constraints, resolve, reject));
  const e = new Error('mediaDevices 不存在');
  e.name = 'NotSupportedError';
  return Promise.reject(e);
}
function hasCameraApi() {
  return !!((navigator.mediaDevices && navigator.mediaDevices.getUserMedia) || navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia);
}
export class Camera {
  constructor(video, onFrame, onError) {
    this.video = video;
    this.onFrame = onFrame;
    this.onError = onError;
    this.reader = new SwingReader();
    this.hand = 1;
    this.id = 0;
    this.active = false;
  }
  stop() {
    var _this$stream, _this$worker;
    this.id++;
    this.opening = false;
    clearTimeout(this.hint);
    clearTimeout(this.playCheck);
    if(this.cancelWait)this.cancelWait();
    this.cancelWait=null;
    this.reader.reset();
    this.active = false;
    this.busy = false;
    (_this$stream = this.stream) === null || _this$stream === void 0 || _this$stream.getTracks().forEach(t => t.stop());
    this.stream = null;
    this.video.srcObject = null;
    (_this$worker = this.worker) === null || _this$worker === void 0 || _this$worker.terminate();
    this.worker = null;
    this.simple = false;
    this.flow = null;
    this.surface = null;
    this.lastPixels=null;
    this.blocked=false;
    clearTimeout(this.loop);
    clearTimeout(this.timeout);
    clearTimeout(this.frameWatch);
  }
  suspend(hold) {
    var _this$stream2;
    this.reader.reset();
    (_this$stream2 = this.stream) === null || _this$stream2 === void 0 || _this$stream2.getVideoTracks().forEach(t => {
      t.enabled = !hold;
    });
    if (!hold) {
      this.lastPixels=null;
      this.blockedAt=null;
      this.frameAt = performance.now();
      if(this.stream && this.video.paused)this.playVideo();
    }
  }
  useSimple() {
    var _this$stream3, _this$worker2;
    if (!((_this$stream3 = this.stream) !== null && _this$stream3 !== void 0 && _this$stream3.active) || this.video.readyState < 2) return false;
    this.id++;
    clearTimeout(this.timeout);
    clearTimeout(this.loop);
    (_this$worker2 = this.worker) === null || _this$worker2 === void 0 || _this$worker2.terminate();
    this.worker = null;
    this.busy = false;
    this.flow = new FrameMotion();
    this.lastPixels=null;
    this.blocked=false;
    this.blockedAt=null;
    this.readFailures=0;
    const canvas = document.createElement('canvas');
    canvas.width = this.flow.w;
    canvas.height = this.flow.h;
    this.surface = canvas.getContext('2d', {
      willReadFrequently: true
    });
    this.opening=false;
    if(this.cancelWait)this.cancelWait();
    this.cancelWait=null;
    clearTimeout(this.playCheck);
    this.requestedSimple = this.simple = this.active = true;
    this.previousFrame = -1;
    this.latency = 0;
    const session = this.id;
    this.stream.getVideoTracks()[0].onended = () => {
      if (session === this.id) this.onError('摄像头已断开，请重新连接。');
    };
    const watchId = this.id;
    clearTimeout(this.frameWatch);
    this.frameWatch = setTimeout(() => {
      if (watchId === this.id && this.simple) {
        this.stop();
        this.onError('摄像头已连接但一直没有画面（首帧超时）。请改用触屏游玩，或换 Chrome 打开。');
      }
    }, 10000);
    this.capture(this.id);
    return true;
  }
  playVideo(){
    const video=this.video;
    video.muted=true;
    video.playsInline=true;
    const playback=video.play();
    if(playback&&playback.catch)playback.catch(()=>{});
  }
  async start(simple = false, basic = false) {
    this.stop();
    this.requestedSimple=simple;
    this.requestedBasic=basic;
    this.opening=true;
    const id = this.id;
    const status = t => {
      if (id === this.id && this.onStatus) this.onStatus(t);
    };
    const fail = message => {
      if (id !== this.id) return;
      this.stop();
      this.onError(message);
    };
    if(window.isSecureContext===false)return fail('请用 Chrome 打开游戏的 HTTPS 网址，当前页面无法申请摄像头。');
    const policy=document.permissionsPolicy||document.featurePolicy;
    if(policy&&policy.allowsFeature&&!policy.allowsFeature('camera'))return fail('当前页面禁止调用摄像头。请在 Chrome 独立标签页打开游戏。');
    if (!hasCameraApi()) return fail('此浏览器没有提供摄像头接口。请用 Chrome 打开游戏网址。');
    try {
      status('正在连接摄像头 · 请在弹窗中允许');
      const ask=async video=>{
        // Request directly from the tap. A permission prompt may remain open
        // across an Android activity switch. Only cancellation ends the wait.
        const pending=requestStream({audio:false,video});
        const stream=await pending;
        if(id!==this.id){stream.getTracks().forEach(t=>t.stop());return null}
        return stream;
      };
      const prompt=()=>{
        if(id!==this.id||this.stream)return;
        status('仍在等待浏览器响应 · 未弹窗可试默认镜头');
        if(this.onPrompt)this.onPrompt('pending');
        if(navigator.permissions&&navigator.permissions.query)
          navigator.permissions.query({name:'camera'}).then(p=>{
            if(id!==this.id||this.stream)return;
            if(p.state==='denied')return fail('未获得摄像头权限。请在安卓应用权限和浏览器的网站设置中允许相机。');
            if(p.state==='granted')status('网站权限已允许 · 等待系统打开镜头');
          }).catch(()=>{});
      };
      this.hint=setTimeout(prompt,4500);
      let stream;
      try {
        const video=basic?true:globalThis.RALLY_TOUCH?{facingMode:{ideal:'user'}}:
          {facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}};
        stream=await ask(video);
      } catch (e) {
        if(id!==this.id)return;
        if(!basic&&['OverconstrainedError','ConstraintNotSatisfiedError','NotFoundError','TypeError','NotReadableError','AbortError'].includes(e.name)){
          status('前置镜头没有就绪 · 正在尝试默认镜头');
          stream=await ask(true);
        }else throw e;
      }
      if(!stream)return;
      if(id===this.id)clearTimeout(this.hint);
      if(id!==this.id){stream.getTracks().forEach(t=>t.stop());return}
      this.stream = stream;
      if(this.onPrompt)this.onPrompt('stream');
      status('已拿到摄像头，正在打开画面…');
      try {
        this.video.srcObject = stream;
      } catch (_) {}
      if (this.video.srcObject !== stream) {
        try {
          this.video.src = URL.createObjectURL(stream);
        } catch (_) {}
      }
      if (document.hidden) this.suspend(true);
      stream.getVideoTracks()[0].onended = () => fail('摄像头已断开，请重新连接。');
      this.playVideo();
      await new Promise((resolve,reject)=>{
        this.cancelWait=resolve;
        let elapsed=0;
        const check=()=>{
          if(id!==this.id)return resolve();
          if(!document.hidden){
            if(this.video.readyState>=2&&this.video.videoWidth>0&&!this.video.paused)return resolve();
            elapsed+=150;
            if(elapsed===3000&&this.onPrompt)this.onPrompt('play');
            if(elapsed>=15000)return reject(new Error('镜头已授权，但没有送来画面。请关闭其他占用相机的应用，再试默认镜头。'));
          }
          this.playCheck=setTimeout(check,150);
        };
        check();
      });
      if(id!==this.id)return;
      this.cancelWait=null;
      this.opening=false;
      if (simple || typeof createImageBitmap !== 'function') {
        if (this.useSimple()) return;
        return fail('摄像头画面未就绪，免校准模式启动失败。请改用触屏游玩。');
      }
      status('正在加载姿态识别模型…');
      this.timeout = setTimeout(() => fail('姿态模型加载超时（worker 未就绪）。请改用免校准开打或触屏游玩。'), 15000);
      const assets = globalThis.rallyVision ? globalThis.rallyVision() : undefined;
      const worker = this.worker = new Worker(assets && assets.worker || 'src/pose-worker.js');
      worker.onerror = e => fail('动作识别启动失败' + (e && e.message ? '（' + e.message + '）' : '') + '。请改用免校准开打或触屏游玩。');
      worker.onmessage = ({ data }) => {
        if (id !== this.id) return;
        if (data.error) {
          console.error(data.error);
          fail('姿态识别暂时不可用（' + String(data.error).slice(0, 120) + '）。请改用免校准开打或触屏游玩。');
          return;
        }
        if (data.ready) {
          clearTimeout(this.timeout);
          this.active = true;
          this.latency = 0;
          this.fps = 0;
          this.frameAt = performance.now();
          this.previousFrame = -1;
          this.capture(id);
          return;
        }
        this.busy = false;
        if (document.hidden) return;
        const now = performance.now();
        this.latency = this.latency * .8 + (now - data.stamp) * .2;
        this.fps = .85 * this.fps + .15 * (1000 / Math.max(now - this.frameAt, 16));
        this.frameAt = now;
        const aspect = this.video.videoWidth / this.video.videoHeight;
        const a = measure(data.lm, this.hand, aspect),
          other = measure(data.lm, -this.hand, aspect);
        const swing = this.reader.read(a, data.stamp, this.compact);
        this.onFrame({ lm: data.lm, a, other, swing, stamp: data.stamp, now });
      };
      worker.postMessage({ init: true, assets });
    } catch (e) {
      const known = {
        NotAllowedError: '未获得摄像头权限。请在浏览器站点设置中允许摄像头后重试，或改用触屏游玩。',
        PermissionDeniedError: '未获得摄像头权限。请在浏览器站点设置中允许摄像头后重试，或改用触屏游玩。',
        NotFoundError: '没有找到摄像头。请改用触屏游玩。',
        DevicesNotFoundError: '没有找到摄像头。请改用触屏游玩。',
        NotReadableError: '无法读取摄像头，可能被其他程序占用。请改用触屏游玩。',
        TrackStartError: '无法读取摄像头，可能被其他程序占用。请改用触屏游玩。',
        NotSupportedError: '此浏览器不支持摄像头接口。请改用触屏游玩，或换 Chrome 打开。'
      }[e.name];
      fail(known || ('摄像头连接失败：' + (e.step ? e.step + '超时' : e.message || '未知错误') + '（' + (e.name || 'Error') + '）。请改用触屏游玩，或换 Chrome 打开。'));
    }
  }
  async capture(id) {
    if (id !== this.id) return;
    this.loop = setTimeout(() => this.capture(id), 16);
    const v = this.video;
    if (document.hidden || this.busy || v.readyState < 2 || this.previousFrame === v.currentTime) return;
    this.previousFrame = v.currentTime;
    this.busy = true;
    const stamp = performance.now();
    try {
      if (this.simple) {
        const {
          w,
          h
        } = this.flow;
        this.surface.drawImage(v, 0, 0, w, h);
        const pixels=this.surface.getImageData(0,0,w,h).data;
        this.readFailures=0;
        const track=this.stream.getVideoTracks()[0];
        // A privacy shutter can leave an active stream with a moving clock.
        let lit=0,changed=!this.lastPixels;
        for(let i=0;i<pixels.length;i+=4){
          if(pixels[i]+pixels[i+1]+pixels[i+2]>54)lit++;
          if(!changed && (pixels[i]!==this.lastPixels[i] || pixels[i+1]!==this.lastPixels[i+1] || pixels[i+2]!==this.lastPixels[i+2]))changed=true;
        }
        if(changed)this.changedAt=stamp;
        this.lastPixels=pixels;
        const dark=lit<w*h*.01;
        const frozen=stamp-this.changedAt>6000;
        if(track.muted || !track.enabled || dark || frozen){
          this.busy=false;
          this.blocked=true;
          if(this.blockedAt==null)this.blockedAt=stamp;
          if(stamp-this.blockedAt>1100){
            this.onError((frozen?'摄像头画面已冻结。':'摄像头关闭或画面过暗。')+'请打开摄像头开关、移开遮挡，再重试连接。');
          }
          return;
        }
        if(this.blocked)this.flow=new FrameMotion(w,h);
        this.blocked=false;
        this.blockedAt=null;
        const swing = this.flow.read(pixels,stamp,this.compact);
        clearTimeout(this.frameWatch);
        this.busy = false;
        this.onFrame({
          simple: true,
          swing,
          activity: this.flow.activity,
          now: stamp
        });
        return;
      }
      const frame = await createImageBitmap(v);
      if (id !== this.id) {
        frame.close();
        return;
      }
      if (document.hidden) {
        frame.close();
        this.busy = false;
        return;
      }
      this.worker.postMessage({
        frame,
        stamp
      }, [frame]);
    } catch (error) {
      if (id === this.id){
        this.busy=false;
        if(this.simple && ++this.readFailures>=5)this.onError('无法读取摄像头画面，请检查摄像头开关后重试。');
      }
    }
  }
}
