// CA140C-0 outline reconstruction. Geometry units: mm. Unspecified details approximated.
function createMotor(T){
 const group=new T.Group();group.name='ChuanQi-CA140-140';group.scale.setScalar(.005);
 const red=new T.MeshStandardMaterial({color:0xe84918,metalness:.06,roughness:.55}),steel=new T.MeshStandardMaterial({color:0xaab2b8,metalness:.7,roughness:.28}),dark=new T.MeshStandardMaterial({color:0x24282d,metalness:.5,roughness:.3});
 function mesh(g,m,x=0,y=0,z=0,name=''){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.name=name;group.add(o);return o}
 function hole(r,x=0,y=0){const p=new T.Path();p.absarc(x,y,r,0,Math.PI*2,true);return p}
 function ring(r,h,d,z,m,holes=[],b=.5){const s=new T.Shape();s.absarc(0,0,r,0,Math.PI*2,false);if(h)s.holes.push(hole(h));holes.forEach(p=>s.holes.push(hole(p.r,p.x,p.y)));return mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSegments:3,bevelSize:b,bevelThickness:b,curveSegments:96}),m,0,0,z)}
 function turn(p,m,name){const g=new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),192);g.rotateX(Math.PI/2);return mesh(g,m,0,0,0,name)}
 function bolt(x,y,z,r=7,back=false){const s=new T.Shape();for(let i=0;i<6;i++){let a=i*Math.PI/3;i?s.lineTo(r*Math.cos(a),r*Math.sin(a)):s.moveTo(r,0)}s.closePath();s.holes.push(hole(r*.4));const g=new T.ExtrudeGeometry(s,{depth:r*.65,bevelEnabled:true,bevelSize:.4,bevelThickness:.4,bevelSegments:2});const o=mesh(g,dark,x,y,z);if(back)o.rotation.y=Math.PI;mesh(new T.TorusGeometry(r+2,1,8,24),steel,x,y,z);const bottom=mesh(new T.CircleGeometry(r*.42,16),dark,x,y,z+(back?-.1:.1));if(back)bottom.rotation.y=Math.PI}
 function bolts(n,r,z,size=7,back=false){for(let i=0;i<n;i++){let a=(i+.5)*Math.PI*2/n;bolt(r*Math.cos(a),r*Math.sin(a),z,size,back)}}
 function box(w,h,d,x,y,z,m=red,b=3){const s=new T.Shape(),a=w/2,c=h/2;s.moveTo(-a+b,-c);s.lineTo(a-b,-c);s.quadraticCurveTo(a,-c,a,-c+b);s.lineTo(a,c-b);s.quadraticCurveTo(a,c,a-b,c);s.lineTo(-a+b,c);s.quadraticCurveTo(-a,c,-a,c-b);s.lineTo(-a,-c+b);s.quadraticCurveTo(-a,-c,-a+b,-c);return mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSegments:3,bevelSize:1,bevelThickness:1,curveSegments:8}),m,x,y,z)}
 const holes=Array.from({length:21},(_,i)=>{let a=Math.PI/2+i*Math.PI*2/21;return{x:280*Math.cos(a),y:280*Math.sin(a),r:11}});
 ring(298,70,34,0,red,holes,0).name='Flange-D596-PCD560-21xD22';
 holes.forEach(p=>{mesh(new T.RingGeometry(11,16,40),steel,p.x,p.y,34.03);mesh(new T.RingGeometry(11,16,40),steel,p.x,p.y,-.03).rotation.y=Math.PI});
 ring(255,70,5,-5,steel,[],0);ring(247,70,60,-66,red);ring(246,70,30,-97,red);ring(247,70,22,-120,red);ring(247,70,1,-98,dark);
 turn([[70,-120],[192,-120],[183,-131],[150,-138],[133,-145],[121,-158],[96,-167],[84,-167],[84,-219],[70,-219],[70,-120]].reverse(),red,'Rear-transition');
 ring(165,82,28,-219,steel);ring(165,82,28,-181,steel);ring(130,82,10,-191,dark);ring(82,70,82,-219,steel,[],0);bolts(16,145,-223,8,true);
 ring(247,70,39,34,red);ring(246,70,2,73,dark);ring(247,70,19,75,red);
 turn([[70,94],[242,94],[234,98],[228,106],[224,119],[213,127],[201,130],[194,134],[190,149],[183,157],[158,161],[146,166],[145,218],[141,224],[70,224],[70,94]],red,'Stepped-front-casting');bolts(24,232,94,8);
 ring(145,0,3,225,dark);ring(145,0,8,228,red);ring(136,0,4,236,steel);ring(134,0,4,240,red);
 turn([[0,244],[125,244],[122,252],[115,262],[108,270],[96,276]],red,'Closed-front-cover');bolts(6,123,245,7);
 for(const sy of [-1,1])for(const x of [-49.5,49.5]){
 box(88,89,58,x,sy*175,139,red,9);box(92,26,63,x,sy*210,139,red,4).name='Main-port-sealing-cover';
 for(const dx of [-33.35,33.35])for(const dz of [142,173.8])mesh(new T.CylinderGeometry(6,6,8,6),dark,x+dx,sy*226,dz);
 bolt(x,sy*175,199,6);
 }
 for(const [x,y] of [[-123,-163],[123,163]]){box(38,46,16,x,y,131,red,4);bolt(x,y,149,11)}
 box(33,72,5,182,0,161,steel,2);box(27,60,1,182,0,168,dark,1);bolt(182,29,170,2);bolt(182,-29,170,2);
 // Cut logo contours into the front face, 2.5 mm deep. Original RGB is not used.
 red.name='Orange-red-enamel';
 const contours=typeof LOGO_SHAPES!=='undefined'?LOGO_SHAPES:require('./logo-shapes.js');
 function path(points,Shape=T.Path){const o=new Shape();points.forEach((p,i)=>i?o.lineTo(...p):o.moveTo(...p));o.closePath();return o}
 const face=new T.Shape();face.absarc(0,0,96,0,Math.PI*2,false);
 for(const part of contours)face.holes.push(path(part.outer));
 const settings={depth:2.5,bevelEnabled:false,curveSegments:96};
 mesh(new T.ExtrudeGeometry(face,settings),red,0,0,273.5,'Logo-recess-face');
 for(const part of contours)for(const island of part.holes)mesh(new T.ExtrudeGeometry(path(island,T.Shape),settings),red,0,0,273.5,'Logo-counter-island');
 mesh(new T.CircleGeometry(96,192),red,0,0,273.48,'Logo-recess-floor');
 // Use shared millimetre-scale UVs for uniform fine paint grain on every casting.
 group.traverse(o=>{if(!o.isMesh||o.material!==red)return;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;const pos=g.attributes.position,n=g.attributes.normal;const uv=[];
 for(let i=0;i<pos.count;i+=3){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));for(let j=i;j<i+3;j++){let u,v;if(nz>=nx&&nz>=ny){u=pos.getX(j);v=pos.getY(j)}else if(ny>=nx){u=pos.getX(j);v=pos.getZ(j)}else{u=pos.getY(j);v=pos.getZ(j)}uv.push(u/18,v/18)}}g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.geometry=g;});
 return {group,red,mesh};
}
if(typeof module!=='undefined')module.exports=createMotor;
