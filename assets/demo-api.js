"use strict";
(() => {
 const now = new Date(); const iso=(m)=>new Date(now.getTime()-m*60000).toISOString().slice(0,19).replace('T',' ');
 let admins=[
  {id:1,username:"owner",role:"owner",is_active:true,created_at:iso(90000)},
  {id:2,username:"ansiko",role:"admin",is_active:true,created_at:iso(80000)},
  {id:3,username:"support_anna",role:"deputy",is_active:true,created_at:iso(60000)}
 ];
 let tickets=[
  {id:105,user_id:501,full_name:"Александр",username:"alex_store",title:"Не проходит оплата",status:"in_progress",assigned_admin_id:1,assigned_admin_username:"owner",last_message:"Оплатил заказ, но статус не изменился",last_sender:"user",last_message_at:iso(4),updated_at:iso(4),created_at:iso(65),unread_count:1,rating:null},
  {id:104,user_id:502,full_name:"Мария",username:"maria_k",title:"Вопрос по доставке",status:"open",assigned_admin_id:null,assigned_admin_username:null,last_message:"Подскажите, когда ждать заказ?",last_sender:"user",last_message_at:iso(18),updated_at:iso(18),created_at:iso(120),unread_count:2,rating:null},
  {id:103,user_id:503,full_name:"Дмитрий",username:"dmitry92",title:"Возврат товара",status:"in_progress",assigned_admin_id:2,assigned_admin_username:"ansiko",last_message:"Спасибо, понял!",last_sender:"user",last_message_at:iso(52),updated_at:iso(52),created_at:iso(300),unread_count:0,rating:null},
  {id:102,user_id:504,full_name:"Елена",username:"elena_shop",title:"График работы",status:"closed",assigned_admin_id:1,assigned_admin_username:"owner",last_message:"Спасибо за помощь",last_sender:"user",last_message_at:iso(180),updated_at:iso(180),created_at:iso(500),unread_count:0,rating:5}
 ];
 let messages={
 105:[{id:1,sender:"user",text:"Здравствуйте! Оплатил заказ №4821, но статус до сих пор ожидает оплату.",created_at:iso(14)},{id:2,sender:"admin",text:"Добрый день! Сейчас проверю информацию по платежу.",created_at:iso(10)},{id:3,sender:"user",text:"Оплатил картой около 10 минут назад.",created_at:iso(4)}],
 104:[{id:4,sender:"user",text:"Здравствуйте! Подскажите, когда ждать заказ?",created_at:iso(18)}],
 103:[{id:5,sender:"user",text:"Хочу уточнить условия возврата товара.",created_at:iso(90)},{id:6,sender:"admin",text:"Вы можете оформить возврат в течение 14 дней после получения.",created_at:iso(75)},{id:7,sender:"user",text:"Спасибо, понял!",created_at:iso(52)}],
 102:[{id:8,sender:"user",text:"До скольки вы сегодня работаете?",created_at:iso(220)},{id:9,sender:"admin",text:"Сегодня мы работаем до 20:00.",created_at:iso(200)},{id:10,sender:"user",text:"Спасибо за помощь",created_at:iso(180)}]
 };
 let invites=[]; let quick=[{id:1,title:"Приветствие",text:"Здравствуйте! Спасибо, что обратились в поддержку. Чем можем помочь?"},{id:2,title:"Проверка",text:"Пожалуйста, пришлите номер заказа — проверим информацию."}]; let mid=20, aid=10;
 const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
 const parse=async o=>{try{return o.body?JSON.parse(o.body):{}}catch{return {}}};
 window.fetch=async (input,opts={})=>{
  let u=String(input), path=u.split('?')[0], method=(opts.method||'GET').toUpperCase(), body=await parse(opts);
  if(path==='/api/config') return json({brand:'Support Desk',max_upload_mb:20});
  if(path==='/auth/me') return json({admin:{id:1,username:'Владелец',role:'owner',avatar:null}});
  if(path==='/auth/logout') return json({ok:true});
  if(path==='/tickets'&&method==='GET') return json(tickets.map(t=>({...t})));
  if(path==='/stats') return json({open_count:tickets.filter(t=>t.status==='open').length,in_progress_count:tickets.filter(t=>t.status==='in_progress').length,avg_first_response:42,avg_rating:4.9});
  if(path==='/quick-replies'&&method==='GET') return json(quick);
  if(path==='/quick-replies'&&method==='POST'){quick.push({id:++aid,...body});return json({ok:true});}
  if(path.startsWith('/quick-replies/')&&method==='DELETE'){quick=quick.filter(q=>q.id!==+path.split('/').pop());return json({ok:true});}
  let m=path.match(/^\/tickets\/(\d+)\/messages$/); if(m) return json(messages[+m[1]]||[]);
  m=path.match(/^\/tickets\/(\d+)\/(claim|release|status)$/); if(m){let t=tickets.find(x=>x.id===+m[1]);if(!t)return json({detail:'Обращение не найдено'},404);if(m[2]==='claim'){t.assigned_admin_id=1;t.assigned_admin_username='Владелец';t.status='in_progress'}if(m[2]==='release'){t.assigned_admin_id=null;t.assigned_admin_username=null;t.status='open'}if(m[2]==='status'){t.status=body.status||'closed'}return json({ok:true});}
  if(path==='/reply'&&method==='POST'){let t=tickets.find(x=>x.id===body.ticket_id);if(t){messages[t.id]??=[];messages[t.id].push({id:++mid,sender:'admin',text:body.text,created_at:iso(0)});t.last_message=body.text;t.last_sender='admin';t.last_message_at=iso(0);t.updated_at=iso(0);t.unread_count=0;}return json({ok:true});}
  if(path==='/admins'&&method==='GET')return json(admins);
  m=path.match(/^\/admins\/(\d+)\/role$/);if(m&&method==='PATCH'){let a=admins.find(x=>x.id===+m[1]);if(a)a.role=body.role;return json({ok:true});}
  m=path.match(/^\/admins\/(\d+)\/status$/);if(m&&method==='PATCH'){let a=admins.find(x=>x.id===+m[1]);if(a)a.is_active=!!body.is_active;return json({ok:true});}
  m=path.match(/^\/admins\/(\d+)\/password-reset-link$/);if(m)return json({reset_url:location.href.split('#')[0]+'?demo-reset='+m[1]});
  m=path.match(/^\/admins\/(\d+)$/);if(m&&method==='DELETE'){admins=admins.filter(x=>x.id!==+m[1]);return json({ok:true});}
  if(path==='/admin-invites'&&method==='GET')return json(invites);
  if(path==='/admin-invites'&&method==='POST'){let id=++aid;invites.push({id,state:'active',expires_at:Math.floor(Date.now()/1000)+86400,created_at:Math.floor(Date.now()/1000),created_by_username:'owner'});return json({invite_url:location.href.split('#')[0]+'?demo-invite='+id});}
  m=path.match(/^\/admin-invites\/(\d+)$/);if(m&&method==='DELETE'){let i=invites.find(x=>x.id===+m[1]);if(i)i.state='revoked';return json({ok:true});}
  if(path==='/reply-file')return json({ok:true});
  if(path==='/media/'+path.split('/').pop())return new Response('',{status:404});
  return json({detail:'В демоверсии это действие не подключено'},200);
 };
})();
