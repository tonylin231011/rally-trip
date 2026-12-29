/* Inference stays on this worker. No frames or landmark histories go to disk. */
let detector;
self.onmessage=async ({data})=>{
  try {
    if(data.init){
      const pack=data.assets;
      if(pack){
        pack.bundle=URL.createObjectURL(pack.bundle);
        pack.model=URL.createObjectURL(pack.model);
        for(const set of [pack.fast,pack.basic]){
          set.wasmLoaderPath=URL.createObjectURL(set.wasmLoaderPath);
          set.wasmBinaryPath=URL.createObjectURL(set.wasmBinaryPath);
        }
      }
      const {FilesetResolver,PoseLandmarker}=await import(pack?.bundle||'../vendor/vision_bundle.mjs');
      const files=pack?(await FilesetResolver.isSimdSupported()?pack.fast:pack.basic):await FilesetResolver.forVisionTasks(new URL('../vendor/wasm',self.location).href);
      detector=await PoseLandmarker.createFromOptions(files,{
        baseOptions:{modelAssetPath:pack?.model||new URL('../vendor/pose.task',self.location).href,delegate:'CPU'},
        runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.45,
        minPosePresenceConfidence:.42,minTrackingConfidence:.45
      });
      self.postMessage({ready:true});
    }else{
      const lm=detector.detectForVideo(data.frame,data.stamp).landmarks[0];
      self.postMessage({lm,stamp:data.stamp});
    }
  }catch(e){self.postMessage({error:String(e)})}
  finally{data.frame?.close()}
};
