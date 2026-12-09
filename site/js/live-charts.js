/* Live Charts: TradingView widgets for Gold, Silver, S&P 500, Nifty and trading categories.
   A toggle button shows/hides the chart grid; category tabs filter which cards are visible;
   radio options switch the timeframe (Daily / Weekly / Monthly) across all charts. */
(function () {
  'use strict';

  var toggle = document.querySelector('.chart-toggle');
  var grid = document.getElementById('charts-grid');
  var radios = document.querySelectorAll('input[name="timeframe"]');
  var tabs = document.querySelectorAll('.chart-tab');
  var cards = document.querySelectorAll('.chart-card');
  var showing = false;

  var config = {
    gold:          { symbol: 'OANDA:XAUUSD',   container: 'tv-gold'          },
    silver:        { symbol: 'OANDA:XAGUSD',   container: 'tv-silver'        },
    sp500:         { symbol: 'OANDA:SPX500',   container: 'tv-sp500'         },
    nifty:         { symbol: 'NSE:NIFTY',      container: 'tv-nifty'         },
    arb:           { symbol: 'OANDA:XAUUSD',   container: 'tv-arb'           },
    fx:            { symbol: 'OANDA:EURUSD',   container: 'tv-fx'            },
    com:           { symbol: 'OANDA:WTICOUSD', container: 'tv-com'           },
    goldtrading:   { symbol: 'OANDA:XAUUSD',   container: 'tv-gold-trading'  },
  };

  var cardConfig = {
    'tv-gold':          'all',
    'tv-silver':        'commodities',
    'tv-sp500':         'all',
    'tv-nifty':         'fx',
    'tv-arb':           'arbitrage',
    'tv-fx':            'fx',
    'tv-com':           'commodities',
    'tv-gold-trading':  'gold',
  };

  function createWidget(key, interval) {
    var c = config[key];
    var container = document.getElementById(c.container);
    if (!container || typeof TradingView === 'undefined') return;
    container.innerHTML = '';
    new TradingView.widget({
      container_id: c.container,
      autosize: true,
      symbol: c.symbol,
      interval: interval,
      timezone: 'Etc/UTC',
      theme: 'dark',
      style: '1',
      locale: 'en',
      toolbar_bg: 'transparent',
      enable_publishing: false,
      hide_side_toolbar: true,
      allow_symbol_change: false,
      show_popup_button: true
    });
  }

  function createAll(interval) {
    Object.keys(config).forEach(function (key) {
      createWidget(key, interval);
    });
  }

  function clearAll() {
    Object.keys(config).forEach(function (key) {
      var el = document.getElementById(config[key].container);
      if (el) el.innerHTML = '';
    });
  }

  function filterCards(filter) {
    tabs.forEach(function (tab) {
      tab.classList.toggle('active', tab.dataset.filter === filter);
    });
    cards.forEach(function (card) {
      var cat = card.dataset.category;
      if (filter === 'all' || cat === filter) {
        card.classList.add('visible');
      } else {
        card.classList.remove('visible');
      }
    });
  }

  if (toggle && grid) {
    toggle.addEventListener('click', function () {
      showing = !showing;
      if (showing) {
        grid.hidden = false;
        toggle.textContent = 'Hide Live Charts';
        var interval = document.querySelector('input[name="timeframe"]:checked').value;
        if (typeof TradingView !== 'undefined') createAll(interval);
        filterCards('all');
      } else {
        grid.hidden = true;
        toggle.textContent = 'Show Live Charts';
        clearAll();
      }
    });

    radios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!showing) return;
        var interval = this.value;
        clearAll();
        if (typeof TradingView !== 'undefined') createAll(interval);
      });
    });

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        filterCards(tab.dataset.filter);
      });
    });
  }
})();
