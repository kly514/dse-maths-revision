// verify step marks sum == q.marks
const fs=require('fs');global.R=String.raw;global.QUESTION_BANK=[];
for(const f of process.argv.slice(2)) eval(fs.readFileSync(f,'utf8'));
const num=m=>!m?0:String(m).split('+').reduce((a,t)=>a+(parseInt(t)||1),0);
for(const q of QUESTION_BANK){const s=q.steps.reduce((a,st)=>a+num(st.marks),0);if(s!==q.marks)console.log(q.id,'steps',s,'marks',q.marks)}
console.log('checked',QUESTION_BANK.length)
