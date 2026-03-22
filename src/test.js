import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

dns.resolveSrv('_mongodb._tcp.tuto.0pcxsf1.mongodb.net', (err, addresses) => {
  if (err) {
    console.error('DNS Error:', err);
  } else {
    console.log('Success:', addresses);
  }
});