(() => {
  'use strict';
  const zh = new URLSearchParams(location.search).get('lang') === 'zh';
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  const text = zh ? {interact:'旋转 / 缩放',done:'结束交互',front:'正面',back:'背面',reset:'复位',idle:'点击“旋转 / 缩放”查看细节',active:'拖动旋转 · 双指或滚轮缩放 · Esc 结束',error:'当前浏览器无法显示三维模型，请联系我们了解产品。',contact:'联系我们'} : {interact:'Rotate / zoom',done:'Finish interaction',front:'Front',back:'Rear',reset:'Reset',idle:'Select “Rotate / zoom” to explore',active:'Drag to rotate · Pinch or scroll to zoom · Esc to finish',error:'3D is unavailable in this browser. Contact us for product details.',contact:'Contact us'};
  const status = document.getElementById('status');
  ['interact','front','back','reset'].forEach(id => { document.getElementById(id).textContent=text[id]; });
  try {
    const stage=document.getElementById('stage');
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=THREE.sRGBEncoding;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
    stage.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xe8f4ff,0x57504a,.7));
    [[4,6,7,1.15],[-4,1,3,.45],[2,4,-5,1.1]].forEach(v=>{const light=new THREE.DirectionalLight(0xffffff,v[3]);light.position.set(...v.slice(0,3));scene.add(light);});
    const motor=createMotor(THREE);motor.red.color.convertSRGBToLinear();scene.add(motor.group);
    const controls=new THREE.OrbitControls(camera,renderer.domElement);
    controls.enabled=false;controls.enablePan=false;controls.minDistance=4.1;controls.maxDistance=10;
    let frame=0;
    function render(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;renderer.render(scene,camera);});}
    controls.addEventListener('change',render);
    function view(x,y,z){camera.position.set(x,y,z);controls.target.set(0,0,.1);controls.update();render();}
    function reset(){view(3.6,2.5,6.8);} reset();
    function interaction(enabled){controls.enabled=enabled;document.body.classList.toggle('active',enabled);document.getElementById('interact').textContent=enabled?text.done:text.interact;document.getElementById('interact').setAttribute('aria-pressed',String(enabled));status.textContent=enabled?text.active:text.idle;}
    document.getElementById('interact').onclick=()=>interaction(!controls.enabled);
    document.getElementById('front').onclick=()=>view(0,0,7.4);
    document.getElementById('back').onclick=()=>view(0,0,-7.4);
    document.getElementById('reset').onclick=reset;
    document.addEventListener('keydown',e=>{if(e.key==='Escape')interaction(false);});
    const loader=new THREE.TextureLoader();
    loader.load(PAINT_TEXTURES.normal,t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;motor.red.normalMap=t;motor.red.normalScale.set(.65,.65);motor.red.needsUpdate=true;render();});
    loader.load(PAINT_TEXTURES.roughness,t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;motor.red.roughnessMap=t;motor.red.roughness=1;motor.red.needsUpdate=true;render();});
    function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=w<h?48:38;camera.updateProjectionMatrix();render();}
    new ResizeObserver(resize).observe(stage);resize();interaction(false);
    renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();status.textContent=text.error;});
    renderer.domElement.addEventListener('webglcontextrestored',render);
  } catch (error) {
    status.textContent='';document.querySelector('.toolbar').hidden=true;
    document.getElementById('error').textContent=text.error;
    const contact=document.getElementById('contact');contact.href=zh?'/zh/contact':'/en/contact';contact.textContent=text.contact;
    document.getElementById('fallback').style.display='block';
    console.error('Motor viewer:',error);
  }
})();
