## Binance BTC/USD Canlı Fiyat Takipçisi

Bu proje, Binance WebSocket API kullanarak gerçek zamanlı Bitcoin (BTC/USD) fiyat verilerini çeken ve terminal ekranında görüntüleyen bir Node.js uygulamasıdır.
Uygulama, sürekli güncellenen finansal verileri "Fetch (HTTP)" yöntemi ile sürekli sorgu atarak (polling) sunucuyu yormak yerine, **WebSocket** protokolü kullanarak kesintisiz bir veri akışı (stream) sağlar.

## Kullanılan Teknolojiler

- **Node.js:** Çalışma ortamı.
- **ws:** WebSocket bağlantısı için kullanılan kütüphane.
- **Binance API:** Veri kaynağı (`wss://stream.binance.com:9443/ws/btcusdt@trade`).

## Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Gerekli Paketleri Yükleyin:**
    Terminalde proje klasörüne gidip şu komutu çalıştırın:

    ```bash
    npm install
    ```

2.  **Uygulamayı Başlatın:**
    Şu komut ile veri akışını başlatın:

    ```bash
    node index.js
    ```

3.  **Çıkış:**
    Uygulamayı durdurmak için `CTRL + C` tuşlarına basabilirsiniz.

## Teknik Not (Fetch API vs WebSocket)

Canlı borsa verileri için **WebSocket** endüstri standardıdır. WebSocket tek bir bağlantı üzerinden sürekli veri akışı sağlayarak gerçek zamanlı takip için en optimize yöntemdir. Bu nedenle projede `ws` modülü tercih edilmiştir.
