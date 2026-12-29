/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import { SwingReader, measure, FrameMotion } from './motion.mjs';
function stepTimeout(promise, ms, step) {
  return Promise.race([promise, new Promise((_, reject) => setTimeout(() => {
    const e = new Error(step + '超时');
    e.name = 'TimeoutError';
    e.step = step;
    reject(e);
  }, ms))]);
}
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
    if (!hold) this.frameAt = performance.now();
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
    const canvas = document.createElement('canvas');
    canvas.width = this.flow.w;
    canvas.height = this.flow.h;
    this.surface = canvas.getContext('2d', {
      willReadFrequently: true
    });
    this.simple = this.active = true;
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
  async start(simple = false) {
    this.stop();
    const id = this.id;
    const status = t => {
      if (id === this.id && this.onStatus) this.onStatus(t);
    };
    const fail = message => {
      if (id !== this.id) return;
      this.stop();
      this.onError(message);
    };
    if (!hasCameraApi()) return fail('此浏览器不支持摄像头接口（mediaDevices 不存在）。请改用触屏游玩，或换 Chrome 打开。');
    try {
      status('正在申请摄像头权限…请在弹窗中允许');
      let stream;
      try {
        stream = await stepTimeout(requestStream({
          audio: false,
          video: {
            facingMode: 'user',
            width: { ideal: 640 },
            height: { ideal: 480 },
            frameRate: { ideal: 30 }
          }
        }), 15000, '申请摄像头权限');
      } catch (e) {
        if (e.name === 'OverconstrainedError' || e.name === 'ConstraintNotSatisfiedError' || e.name === 'TypeError') {
          stream = await stepTimeout(requestStream({ audio: false, video: true }), 15000, '申请摄像头权限');
        } else throw e;
      }
      if (id !== this.id) {
        stream.getTracks().forEach(t => t.stop());
        return;
      }
      this.stream = stream;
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
      const playPromise = this.video.play();
      if (playPromise && playPromise.catch) playPromise.catch(() => {});
      await stepTimeout(new Promise(resolve => {
        const check = () => {
          if (this.video.readyState >= 2 && this.video.videoWidth > 0) resolve();
          else if (id === this.id) setTimeout(check, 150);
        };
        check();
      }), 10000, '打开摄像头画面');
      if (id !== this.id) return;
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
        const swing = this.flow.read(this.surface.getImageData(0, 0, w, h).data, stamp, this.compact);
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
    } catch (_unused) {
      if (id === this.id) this.busy = false;
    }
  }
}
