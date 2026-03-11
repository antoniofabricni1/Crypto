//Trenutne cijene
const url = 'https://min-api.cryptocompare.com/data/price';
const parameters = { fsym: 'BTC', tsyms: 'EUR' };

fetch(`${url}?${new URLSearchParams(parameters)}`)
  .then(response => response.json())
  .then(data => {
    const btcPrice = data.EUR;
    document.getElementById('btcCijena').textContent ="Cijena: " +  btcPrice +  "€";
  });

  const ethparameters = { fsym: 'ETH', tsyms: 'EUR' };

fetch(`${url}?${new URLSearchParams(ethparameters)}`)
  .then(response => response.json())
  .then(data => {
    const ethPrice = data.EUR;
    document.getElementById('ethCijena').textContent ="Cijena: " +  ethPrice +  "€";
  });

  const adaparameters = { fsym: 'ADA', tsyms: 'EUR' };

  fetch(`${url}?${new URLSearchParams(adaparameters)}`)
  .then(response => response.json())
  .then(data => {
    const adaPrice = data.EUR;
    document.getElementById('adaCijena').textContent ="Cijena: " +  adaPrice +  "€";
  });

  const usdtparameters = { fsym: 'USDT', tsyms: 'EUR' };

  fetch(`${url}?${new URLSearchParams(usdtparameters)}`)
  .then(response => response.json())
  .then(data => {
    const usdtPrice = data.EUR;
    document.getElementById('USDTCijena').textContent ="Cijena: " +  usdtPrice +  "€";
  });

  const ltcparameters = { fsym: 'LTC', tsyms: 'EUR' };

  fetch(`${url}?${new URLSearchParams(ltcparameters)}`)
  .then(response => response.json())
  .then(data => {
    const ltcPrice = data.EUR;
    document.getElementById('ltcCijena').textContent ="Cijena: " +  ltcPrice +  "€";
  });

  const algoparameters = { fsym: 'ALGO', tsyms: 'EUR' };

  fetch(`${url}?${new URLSearchParams(algoparameters)}`)
  .then(response => response.json())
  .then(data => {
    const algoPrice = data.EUR;
    document.getElementById('algoCijena').textContent ="Cijena: " +  algoPrice +  "€";
  });


const historicalUrl = 'https://min-api.cryptocompare.com/data/v2/histoday';
const historicalParameters = { fsym: 'BTC', tsym: 'EUR', limit: 2, aggregate: 1 };
//promjena u zadnjih 24h
fetch(`${historicalUrl}?${new URLSearchParams(historicalParameters)}`)
  .then(response => response.json())
  .then(data => {
    const btcPriceYesterday = data.Data.Data[0].close;
    const btcPriceToday = data.Data.Data[1].close;
    const btcChange = ((btcPriceToday - btcPriceYesterday) / btcPriceYesterday) * 100;
    const btcChangeRounded = btcChange.toFixed(2);
    document.getElementById('BTCpadRast').textContent = btcChangeRounded + '%';
    if(btcChangeRounded>0) document.getElementById("BTCpadRast").style.color = '#009900';
    else document.getElementById("BTCpadRast").style.color = '#cc0000';
});
    const ethRast = { fsym: 'ETH', tsym: 'EUR', limit: 2, aggregate: 1 };
    fetch(`${historicalUrl}?${new URLSearchParams(ethRast)}`)
  .then(response => response.json())
  .then(data => {
    const ethPriceYesterday = data.Data.Data[0].close;
    const ethPriceToday = data.Data.Data[1].close;
    const ethChange = ((ethPriceToday - ethPriceYesterday) / ethPriceYesterday) * 100;
    const ethChangeRounded = ethChange.toFixed(2);
    document.getElementById('ETHpadRast').textContent = ethChangeRounded + '%';
    if(ethChangeRounded>0) document.getElementById("ETHpadRast").style.color = '#009900';
    else document.getElementById("ETHpadRast").style.color = '#cc0000';
  });

  const adaRast = { fsym: 'ADA', tsym: 'EUR', limit: 2, aggregate: 1 };
  fetch(`${historicalUrl}?${new URLSearchParams(adaRast)}`)
.then(response => response.json())
.then(data => {
  const adaPriceYesterday = data.Data.Data[0].close;
  const adaPriceToday = data.Data.Data[1].close;
  const adaChange = ((adaPriceToday - adaPriceYesterday) / adaPriceYesterday) * 100;
  const adaChangeRounded = adaChange.toFixed(2);
  document.getElementById('ADApadRast').textContent = adaChangeRounded + '%';
  if(adaChangeRounded>0) document.getElementById("ADApadRast").style.color = '#009900';
  else document.getElementById("ADApadRast").style.color = '#cc0000';
});

const usdtRast = { fsym: 'USDT', tsym: 'EUR', limit: 2, aggregate: 1 };
fetch(`${historicalUrl}?${new URLSearchParams(usdtRast)}`)
.then(response => response.json())
.then(data => {
const usdtPriceYesterday = data.Data.Data[0].close;
const usdtPriceToday = data.Data.Data[1].close;
const usdtChange = ((usdtPriceToday - usdtPriceYesterday) / usdtPriceYesterday) * 100;
const usdtChangeRounded = usdtChange.toFixed(2);
document.getElementById('USDTpadRast').textContent = usdtChangeRounded + '%';
if(usdtChangeRounded>0) document.getElementById("USDTpadRast").style.color = '#009900';
else document.getElementById("USDTpadRast").style.color = '#cc0000';
});

const ltcRast = { fsym: 'LTC', tsym: 'EUR', limit: 2, aggregate: 1 };
fetch(`${historicalUrl}?${new URLSearchParams(ltcRast)}`)
.then(response => response.json())
.then(data => {
const ltcPriceYesterday = data.Data.Data[0].close;
const ltcPriceToday = data.Data.Data[1].close;
const ltcChange = ((ltcPriceToday - ltcPriceYesterday) / ltcPriceYesterday) * 100;
const ltcChangeRounded = ltcChange.toFixed(2);
document.getElementById('ltcpadRast').textContent = ltcChangeRounded + '%';
if(ltcChangeRounded>0) document.getElementById("ltcpadRast").style.color = '#009900';
else document.getElementById("ltcpadRast").style.color = '#cc0000';
});

const algoRast = { fsym: 'ALGO', tsym: 'EUR', limit: 2, aggregate: 1 };
fetch(`${historicalUrl}?${new URLSearchParams(algoRast)}`)
.then(response => response.json())
.then(data => {
const algoPriceYesterday = data.Data.Data[0].close;
const algoPriceToday = data.Data.Data[1].close;
const algoChange = ((algoPriceToday - algoPriceYesterday) / algoPriceYesterday) * 100;
const algoChangeRounded = algoChange.toFixed(2);
document.getElementById('algopadRast').textContent = algoChangeRounded + '%';
if(algoChangeRounded>0) document.getElementById("algopadRast").style.color = '#009900';
else document.getElementById("algopadRast").style.color = '#cc0000';
});

function racun(){
  let izbornik=document.getElementById("izborValute").value;
  let kolicina=document.getElementById("kolicinaValute").value;
  let jedinicna;
  
  switch (izbornik) {
    case "Bitcoin":
      jedinicna = document.getElementById("btcCijena").innerHTML;
      break;
    case "Ethereum":
      jedinicna = document.getElementById("ethCijena").innerHTML;
      break;
    case "Cardano":
      jedinicna = document.getElementById("adaCijena").innerHTML;
      break;
    case "Tether":
      jedinicna = document.getElementById("USDTCijena").innerHTML;
      break;
    case "Litecoin":
      jedinicna = document.getElementById("ltcCijena").innerHTML; 
      break;
    case "Algorand":
      jedinicna = document.getElementById("algoCijena").innerHTML;
      break;
  }
  jedinicna = jedinicna.replace("Cijena:", '');
  jedinicna = jedinicna.replace("€", '');
  jedinicna=(jedinicna*kolicina).toFixed(2);
  document.getElementById("ukupnoValute").innerHTML=jedinicna+"€";
}