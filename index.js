const WebSocket = require('ws');

const ws = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@trade');

ws.on('open', () => {
  console.log('Binance Bağlantısı Kuruldu');
  console.log('Canlı Bitcoin Fiyatı Bekleniyor');
});

ws.on('message', (data) => {
  const trade = JSON.parse(data);
  const price = parseFloat(trade.p).toFixed(2);
  console.log(`Bitcoin Fiyatı: $${price}`);
});