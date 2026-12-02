const express = require('express');
const app = express();
app.use(express.json());
const MEGAS_TOKEN = "fa84f158ee7b59774811a34c87452149";

function ok(res){ return res.json({ ok: true, success: true, status: "ok", bot: "SUKUNA", online: true, mensagem: "transferencia enfileirada" }); }

app.get('/', (req,res)=> ok(res));
app.get('/megas-webhook', (req,res)=> ok(res));
app.get('/webhook', (req,res)=> ok(res));
app.get('/megas-status', (req,res)=> ok(res));

function handlePost(req,res){
  console.log('MEGASAPP POST:', JSON.stringify(req.body), JSON.stringify(req.headers));
  const b = req.body || {};
  // Se for so teste vazio, aceita
  if(!b.numero && !b.megas && !b.phone && !b.amount) return ok(res);
  const numero = b.numero || b.phone || b.telefone || b.to;
  const megas = b.megas || b.amount || b.quantidade || b.value;
  if(global.enfileirarTransferencia && numero && megas) global.enfileirarTransferencia(String(numero), String(megas), String(b.chave || b.ref || ''), String(b.valor || ''));
  return ok(res);
}
app.post('/', handlePost);
app.post('/megas-webhook', handlePost);
app.post('/webhook', handlePost);
app.post('/megas-status', handlePost);

const PORTA = 3001;
app.listen(PORTA, ()=> console.log('MEGAS API A OUVIR NA PORTA '+PORTA));
