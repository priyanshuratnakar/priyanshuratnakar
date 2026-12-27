// Adds one visitor to data/register.json. The name is the GitHub username that opened the issue, nothing they typed.
import {readFile,writeFile} from 'node:fs/promises';
const user=process.env.VISITOR||'';
if(!/^[A-Za-z0-9_-]{1,39}$/.test(user)){ console.log('skipping this name'); process.exit(0); }
const at=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'}).toLowerCase().replace('sept','sep');
const log=JSON.parse(await readFile('data/register.json','utf8')).filter(v=>v.user.toLowerCase()!==user.toLowerCase());
log.push({user,at});
await writeFile('data/register.json','[\n'+log.map(v=>'  '+JSON.stringify(v)).join(',\n')+'\n]\n');
